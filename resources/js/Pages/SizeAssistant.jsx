import Container from "@/Components/container";
import AppLayout from "@/Layouts/AppLayout";
import { Head, usePage } from "@inertiajs/react";
import React, { useState } from "react";
import * as poseDetection from "@tensorflow-models/pose-detection";
import * as tf from "@tensorflow/tfjs"; // Import TensorFlow.js core
import "@tensorflow/tfjs-backend-webgl"; // Import the WebGL backend

export default function SizeAsistant() {
    const { event } = usePage().props;

    const [recommended, setRecommended] = useState(null);
    const [loading, setLoading] = useState(false);

    const sizeChart = [
        { size: "S", chest: 48, shoulder: 40 }, // Shoulder in cm (adjust as needed)
        { size: "M", chest: 52, shoulder: 42 },
        { size: "L", chest: 56, shoulder: 44 },
        { size: "XL", chest: 60, shoulder: 46 },
    ];

    const estimateSize = async (e) => {
        e.preventDefault();
        setLoading(true);
        setRecommended(null);

        const form = new FormData(e.target);
        const height = parseFloat(form.get("height"));
        const weight = parseFloat(form.get("weight"));
        const age = parseInt(form.get("age")); // Add age field to your form
        const imgFile = form.get("image");

        // Validate inputs
        if (!imgFile) {
            setRecommended({ error: "Please upload an image." });
            setLoading(false);
            return;
        }

        if (height < 40 || height > 220) {
            setRecommended({
                error: "Please enter a valid height (40-220 cm).",
            });
            setLoading(false);
            return;
        }

        if (weight < 2 || weight > 200) {
            setRecommended({
                error: "Please enter a valid weight (2-200 kg).",
            });
            setLoading(false);
            return;
        }

        if (age < 0 || age > 120 || !age) {
            setRecommended({
                error: "Please enter a valid age (0-120 years).",
            });
            setLoading(false);
            return;
        }

        const img = new Image();
        img.src = URL.createObjectURL(imgFile);

        await new Promise((resolve) => (img.onload = resolve));

        try {
            await tf.ready();
            const detector = await poseDetection.createDetector(
                poseDetection.SupportedModels.MoveNet,
                { modelType: "SinglePose.Lightning" }
            );

            const tfImage = tf.browser.fromPixels(img);
            const poses = await detector.estimatePoses(tfImage);
            tfImage.dispose();

            if (!poses || poses.length === 0 || !poses[0].keypoints) {
                setRecommended({
                    error: "Could not detect body keypoints in the image.",
                });
                setLoading(false);
                detector.dispose();
                return;
            }

            const keypoints = poses[0].keypoints;
            const leftShoulder = keypoints.find(
                (k) => k.name === "left_shoulder"
            );
            const rightShoulder = keypoints.find(
                (k) => k.name === "right_shoulder"
            );

            if (
                !leftShoulder ||
                !rightShoulder ||
                leftShoulder.score < 0.5 ||
                rightShoulder.score < 0.5
            ) {
                setRecommended({
                    error: "Could not reliably detect shoulders.",
                });
                setLoading(false);
                detector.dispose();
                return;
            }

            const shoulderWidthPx = Math.abs(leftShoulder.x - rightShoulder.x);
            const pxToCmRatio = height / img.height;
            const shoulderWidthCm = shoulderWidthPx * pxToCmRatio;

            // Define size charts
            const childSizeChart = [
                { size: "3T", shoulder: 20, chest: 50, maxHeight: 95 },
                { size: "4T", shoulder: 22, chest: 53, maxHeight: 105 },
                { size: "5T", shoulder: 24, chest: 56, maxHeight: 115 },
                { size: "XS", shoulder: 26, chest: 60, maxHeight: 130 },
                { size: "S", shoulder: 28, chest: 65, maxHeight: 145 },
            ];

            const adultSizeChart = [
                { size: "S", shoulder: 36, chest: 87 },
                { size: "M", shoulder: 38, chest: 92 },
                { size: "L", shoulder: 40, chest: 97 },
                { size: "XL", shoulder: 42, chest: 102 },
                { size: "XXL", shoulder: 44, chest: 107 },
            ];

            let result;
            if (age < 13) {
                // Child sizing logic
                const estimatedChest = height * 0.5 + weight * 0.3 - 5;

                // Find closest size based on height first, then measurements
                let matched = childSizeChart.find(
                    (size) => height <= size.maxHeight
                );

                if (!matched) {
                    matched =
                        childSizeChart.find(
                            (size) =>
                                shoulderWidthCm <= size.shoulder + 1.5 &&
                                shoulderWidthCm >= size.shoulder - 1.5 &&
                                estimatedChest <= size.chest + 3
                        ) || childSizeChart[childSizeChart.length - 1];
                }

                result = {
                    size: matched.size,
                    shoulderWidth: shoulderWidthCm.toFixed(1),
                    estimatedChest: estimatedChest.toFixed(1),
                };
            } else {
                // Adult sizing logic
                const estimatedChest = height * 0.45 + weight * 0.3 - 10;

                const matched =
                    adultSizeChart.find(
                        (size) =>
                            estimatedChest <= size.chest + 3 &&
                            estimatedChest >= size.chest - 3 &&
                            shoulderWidthCm <= size.shoulder + 2 &&
                            shoulderWidthCm >= size.shoulder - 2
                    ) ||
                    adultSizeChart.find(
                        (size) => estimatedChest <= size.chest
                    ) ||
                    adultSizeChart[adultSizeChart.length - 1];

                result = {
                    size: matched.size,
                    shoulderWidth: shoulderWidthCm.toFixed(1),
                    estimatedChest: estimatedChest.toFixed(1),
                };
            }

            setRecommended(result);
            detector.dispose();
        } catch (error) {
            console.error("Error during pose estimation:", error);
            setRecommended({
                error: "An error occurred while analyzing the image.",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <AppLayout>
            <Container>
                <Head>
                    <title>{`${event.title} - Custom Football Jerseys`}</title>
                    <meta name="description" content={event.description} />
                    <meta
                        property="og:title"
                        content={`${event.title} - Custom Football Jerseys`}
                    />
                    <meta
                        property="og:description"
                        content={`${event.description} - Custom Football Jerseys`}
                    />
                    <meta property="og:url" content={event.image} />
                    <meta property="og:image" content={event.image} />
                </Head>

                <div className="max-w-md mx-auto p-4 bg-white rounded shadow">
                    <h2 className="text-xl font-semibold mb-4">
                        T-Shirt Size Finder
                    </h2>
                    <form onSubmit={estimateSize} className="space-y-3">
                        <input
                            type="number"
                            name="age"
                            placeholder="Age (years)"
                            required
                            className="w-full border p-2 rounded"
                        />

                        <input
                            type="number"
                            name="height"
                            placeholder="Height (cm)"
                            required
                            className="w-full border p-2 rounded"
                        />
                        <input
                            type="number"
                            name="weight"
                            placeholder="Weight (kg)"
                            required
                            className="w-full border p-2 rounded"
                        />
                        <input
                            type="file"
                            name="image"
                            accept="image/*"
                            required
                            className="w-full border p-2 rounded"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-600 text-white p-2 rounded w-full"
                        >
                            {loading ? "Analyzing..." : "Get My Size"}
                        </button>
                    </form>

                    {recommended && (
                        <div className="mt-4 bg-green-50 p-3 rounded text-sm">
                            {recommended.error ? (
                                <p className="text-red-600">
                                    {recommended.error}
                                </p>
                            ) : (
                                <>
                                    <p>
                                        <strong>Recommended Size:</strong>{" "}
                                        {recommended.size}
                                    </p>
                                    <p>
                                        <strong>
                                            Detected Shoulder Width:
                                        </strong>{" "}
                                        {recommended.shoulderWidth} cm
                                    </p>
                                    <p>
                                        <strong>Estimated Chest:</strong>{" "}
                                        {recommended.estimatedChest} cm
                                    </p>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </Container>
        </AppLayout>
    );
}
