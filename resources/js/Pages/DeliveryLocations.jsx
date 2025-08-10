import React, { useContext, useEffect } from "react";
import { Head, router, usePage } from "@inertiajs/react";
import AppLayout from "@/Layouts/AppLayout";
import Container from "@/Components/container";
import Title from "@/Components/title";
import PrimaryInput from "@/Components/primary-input";
import { AppContext } from "@/Context/app-context";
import PrimaryButton from "@/Components/PrimaryButton";

export default function DeliverLocation({}) {
    const { locations } = usePage().props;
    const {
        cart,
        cartLength,
        total,
        setTotal,
        selectedLocation,
        setSelectedLocation,
        selectedAgent,
        setSelectedAgent,
        activePath,
        setActivePath,
        quantity,
    } = useContext(AppContext);

    useEffect(() => {
        getCart();
        setActivePath(window.location.href);
    }, [cart, selectedLocation]);

    async function getCart() {
        try {
            let tot = 0;
            const cart_total = cart.reduce((acc, b) => {
                return acc + b.total;
            }, 0);
            tot = cart_total;
            if (selectedLocation) {
                let delivery_cost = selectedLocation.delivery_cost;
                tot = delivery_cost + tot;
            }

            const qua = cart.reduce((acc, b) => {
                return acc + b.quantity;
            }, 0);

            setTotal(tot);
        } catch (error) {
            // window.location.reload();
        }
    }

    function handleChange(agent, location) {
        if (!selectedAgent) {
            setTotal((prev) => prev + JSON.parse(location.delivery_cost));
        }
        setSelectedAgent(agent);
        setSelectedLocation(location);
    }

    function removeLocation(location) {
        setTotal((prev) => prev - JSON.parse(location.delivery_cost));
        setSelectedAgent(null);
        setSelectedLocation(null);
    }

    return (
        <AppLayout>
            <Head>
                <title>Delivery Locations - Cyclish</title>
                <meta
                    name="description"
                    content="Securely view and update your selections in the shopping cart at Custom Jerseys. Ready to checkout? We ensure a smooth, safe transaction process. Get closer to sporting your custom style!"
                />

                <meta
                    property="og:title"
                    content={`Delivery Locations - Custom Football Jerseys`}
                />
                <meta
                    property="og:description"
                    content={`Securely view and update your selections in the shopping cart at Custom Jerseys. Ready to checkout? We ensure a smooth, safe transaction process. Get closer to sporting your custom style!`}
                />
                <meta property="og:url" content={activePath} />
                <meta
                    property="og:image"
                    content="/new-custom-kenya-jersey-material.png"
                />
            </Head>

            <Container>
                {cartLength > 0 ? (
                    <div className="relative flex justify-between">
                        <div className="lg:w-1/2">
                            <h1
                                className={
                                    "text-gray-700 mb-4 text-[20px] font-bold"
                                }
                            >
                                Select Delivery Location
                            </h1>

                            <div
                                className="flex items-center p-4 mb-4 text-sm text-blue-800 border border-blue-300 rounded-lg bg-blue-50 dark:bg-gray-800 dark:text-blue-400 dark:border-blue-800"
                                role="alert"
                            >
                                <svg
                                    className="flex-shrink-0 inline w-4 h-4 me-3"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                                </svg>
                                <span className="sr-only">Info</span>
                                <div>
                                    <p className="mt-4">
                                        We use
                                        <a
                                            className="text-blue-500 font-bold"
                                            href="https://new.pickupmtaani.com/"
                                            target="_blank"
                                        >
                                            {" "}
                                            Pickup Mtaani{" "}
                                        </a>
                                        for delivery. Kindly select a location
                                        suitable to you. If you can't find any,
                                        <strong> skip this step</strong>. Our
                                        agent will reach out to you after you
                                        make payment
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 mb-6 flex overflow-y-auto flex-col gap-4">
                                {locations.map((location) => (
                                    <details key={location.id}>
                                        <summary className="cursor-pointer">
                                            {location.location_name}
                                        </summary>

                                        <div className="mt-2 flex flex-col gap-2">
                                            {location.agents.map((agent) => (
                                                <label
                                                    key={agent.id}
                                                    className="ml-4 flex gap-2 items-center"
                                                >
                                                    <input
                                                        type="radio"
                                                        value={agent}
                                                        checked={
                                                            selectedAgent?.agent_name ===
                                                            agent.agent_name
                                                        }
                                                        onChange={() =>
                                                            handleChange(
                                                                agent,
                                                                location
                                                            )
                                                        }
                                                    />
                                                    {agent.agent_name}
                                                </label>
                                            ))}
                                        </div>
                                    </details>
                                ))}
                            </div>
                        </div>

                        <div className="hidden lg:block w-full lg:w-[30%] bg-gray-50 rounded-[20px] shadow-lg p-6 h-full sticky top-[160px]">
                            <h4 className="text-[20px] font-bold mb-4">
                                Order Summary
                            </h4>

                            <p className="text-gray-400 text-sm">
                                Quantity:{" "}
                                <span className="font-bold ">
                                    {quantity} Items
                                </span>
                            </p>
                            {/* <p className="text-gray-400 text-sm">
                                VAT: <span className="font-bold ">KSH. 0</span>
                            </p> */}
                            <p className="text-gray-400 text-sm">
                                Delivery Fee:{" "}
                                <span className="font-bold ">
                                    KSH. {selectedLocation?.delivery_cost || 0}
                                </span>
                            </p>
                            {/* <p className="text-gray-400 text-sm">
                                Discount: <span className="font-bold ">KSH. {discount}</span>
                            </p> */}
                            <p className="text-gray-400 text-sm mb-10">
                                Total Amount:{" "}
                                <span className="font-black ">
                                    KSH. {total}
                                </span>
                            </p>

                            {selectedAgent && (
                                <div
                                    id="alert-border-1"
                                    className="flex items-center p-4 mb-4 text-blue-800 border-t-4 border-blue-300 bg-blue-50 dark:text-blue-400 dark:bg-gray-800 dark:border-blue-800"
                                    role="alert"
                                >
                                    <svg
                                        className="flex-shrink-0 w-4 h-4"
                                        aria-hidden="true"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                                    </svg>
                                    <div className="ms-3 text-sm font-medium">
                                        {selectedLocation?.location_name},{" "}
                                        {selectedAgent?.agent_name}
                                    </div>

                                    <button
                                        onClick={() =>
                                            removeLocation(selectedLocation)
                                        }
                                        type="button"
                                        className="ms-auto -mx-1.5 -my-1.5 bg-blue-50 text-blue-500 rounded-lg focus:ring-2 focus:ring-blue-400 p-1.5 hover:bg-blue-200 inline-flex items-center justify-center h-8 w-8 dark:bg-gray-800 dark:text-blue-400 dark:hover:bg-gray-700"
                                        data-dismiss-target="#alert-border-1"
                                        aria-label="Close"
                                    >
                                        <span className="sr-only">Dismiss</span>
                                        <svg
                                            className="w-3 h-3"
                                            aria-hidden="true"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 14 14"
                                        >
                                            <path
                                                stroke="currentColor"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            )}

                            <PrimaryButton
                                onClick={() => router.visit("/cart")}
                                className="bg-green-700 flex items-center justify-center gap-4 w-full min-h-[50px] "
                            >
                                Proceed to checkout (KSH. {total}) <br />
                            </PrimaryButton>
                        </div>

                        <div className="bg-white fixed bottom-0 left-0 w-full lg:w-1/2 py-4 px-6 lg:hidden">
                            {selectedAgent && (
                                <div
                                    id="alert-border-1"
                                    className="flex items-center p-4 mb-4 text-blue-800 border-t-4 border-blue-300 bg-blue-50 dark:text-blue-400 dark:bg-gray-800 dark:border-blue-800"
                                    role="alert"
                                >
                                    <svg
                                        className="flex-shrink-0 w-4 h-4"
                                        aria-hidden="true"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                                    </svg>
                                    <div className="ms-3 text-sm font-medium">
                                        {selectedLocation?.location_name},{" "}
                                        {selectedAgent?.agent_name}
                                    </div>

                                    <button
                                        onClick={() =>
                                            removeLocation(selectedLocation)
                                        }
                                        type="button"
                                        className="ms-auto -mx-1.5 -my-1.5 bg-blue-50 text-blue-500 rounded-lg focus:ring-2 focus:ring-blue-400 p-1.5 hover:bg-blue-200 inline-flex items-center justify-center h-8 w-8 dark:bg-gray-800 dark:text-blue-400 dark:hover:bg-gray-700"
                                        data-dismiss-target="#alert-border-1"
                                        aria-label="Close"
                                    >
                                        <span className="sr-only">Dismiss</span>
                                        <svg
                                            className="w-3 h-3"
                                            aria-hidden="true"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 14 14"
                                        >
                                            <path
                                                stroke="currentColor"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            )}

                            <PrimaryButton
                                onClick={() => router.visit("/cart")}
                                className="bg-green-700 flex items-center justify-center gap-4 w-full min-h-[50px] "
                            >
                                Proceed to checkout (KSH. {total}) <br />
                            </PrimaryButton>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full w-full">
                        <img
                            className="w-[50%] sm:w-[20%] mt-4"
                            src="/cart.png"
                            alt="Empty cart Cyclish"
                        />
                        <h1 className="text-[25px] font-bold text-center mt-8">
                            Your cart is empty
                        </h1>
                        <p className="sm:w-[35%] text-center">
                            You have no items in your shopping cart. Let's go
                            look for products
                        </p>

                        <button
                            onClick={() => router.visit("/")}
                            className="h-[50px] w-80 mt-10 rounded-lg bg-[#3D5A98] hover:font-bold hover:bg-blue-800 text-white transition-font"
                        >
                            Browse Products
                        </button>
                    </div>
                )}
            </Container>
        </AppLayout>
    );
}
