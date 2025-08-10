import Container from "@/Components/container";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head } from "@inertiajs/react";
import React, { useContext, useEffect } from "react";

export default function Cancellations() {
    const { setActivePath } = useContext(AppContext);
    useEffect(() => {
        setActivePath(window.location.href);
    }, []);
    return (
        <AppLayout>
            <Container>
                <Head>
                    <title>
                        Cancellations - Custom Football Jerseys Kenya.
                    </title>
                    <meta
                        name="description"
                        content="At Custom Football Jerseys, we prioritize fulfilling your custom jersey orders efficiently. Because each jersey is crafted based on your unique specifications, cancellations are not possible once your order is submitted and payment is complete."
                    />

                    <meta
                        property="og:title"
                        content={`Cancellations - Custom Football Jerseys Kenya.`}
                    />
                    <meta
                        property="og:description"
                        content={`At Custom Football Jerseys, we prioritize fulfilling your custom jersey orders efficiently. Because each jersey is crafted based on your unique specifications, cancellations are not possible once your order is submitted and payment is complete.`}
                    />
                    <meta
                        property="og:url"
                        content="https://staging.cyclish.co.ke/cancellations"
                    />
                    <meta
                        property="og:image"
                        content="/new-custom-kenya-jersey-material.png"
                    />
                </Head>

                <Title className={"mb-4"}>Cancellations</Title>
                <p>
                    At Custom Jerseys, we prioritize fulfilling your custom
                    jersey orders efficiently. Because each jersey is crafted
                    based on your unique specifications, cancellations are not
                    possible once your order is submitted and payment is
                    complete.
                </p>
                <h3 className="font-bold text-[20px] mt-4">
                    Why Cancellations Are Not Accepted After Payment
                </h3>
                <p>
                    We strive to get your custom jerseys into production quickly
                    to ensure a timely delivery. Once your order is confirmed
                    and payment is received, the printing process often begins
                    promptly.
                </p>
                <h3 className="font-bold text-[20px] mt-4">
                    Ensuring Order Accuracy
                </h3>
                <p>
                    To avoid the need for cancellation, we recommend taking
                    these steps before placing your order:
                </p>
                <ul>
                    <li className=" ml-4 flex items-center gap-[2px]">
                        <svg
                            className="w-[40px]"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                        Carefully review our size chart to select the right
                        size.
                    </li>
                    <li className=" ml-4 flex items-center gap-[2px]">
                        <svg
                            className="w-[40px]"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                        Double-check your design choices and any personalized
                        details.
                    </li>
                    <li className=" ml-4 flex items-center gap-[2px]">
                        <svg
                            className="w-[40px]"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                        Contact our customer service team at [your email
                        address] or by phone at [your phone number] (if
                        applicable) if you have any questions or require
                        clarification. We're happy to help!
                    </li>
                </ul>
                <h3 className="font-bold text-[20px] mt-4">
                    Changes Before Payment
                </h3>
                <p>
                    If you need to make changes to your order before payment is
                    complete, please contact us immediately. We'll do our best
                    to accommodate your request as long as the production
                    process hasn't begun.
                </p>
                <h3 className="font-bold text-[20px] mt-4">Our Commitment</h3>
                <p>
                    We understand that unforeseen situations may arise. If you
                    have any concerns about your order after payment, please
                    don't hesitate to reach out. We'll work with you to find a
                    solution whenever possible.
                </p>
                <h3 className="font-bold text-[20px] mt-4">Contact Us</h3>
                <p>
                    For any questions regarding our cancellation policy or your
                    order, please contact our customer service team at [your
                    email address] or by phone at <br />
                    <span className="font-bold text-gray-700">
                        Email: cyclishkenya@gmail.com <br />
                        Phone: +254742836404 <br />
                    </span>
                </p>
            </Container>
        </AppLayout>
    );
}
