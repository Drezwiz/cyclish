import Container from "@/Components/container";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head } from "@inertiajs/react";
import React, { useContext, useEffect } from "react";

export default function Payments() {
    const { setActivePath } = useContext(AppContext);
    useEffect(() => {
        setActivePath(window.location.href);
    }, []);
    return (
        <AppLayout>
            <Container>
                <Head>
                    <title>Payments - Cyclish</title>
                    <meta
                        name="description"
                        content=" At Custom Jerseys, we make paying for your custom jerseys convenient. We currently accept M-Pesa as our primary payment method. "
                    />

                    <meta
                        property="og:title"
                        content={`Payments - Cyclish`}
                    />
                    <meta
                        property="og:description"
                        content={` At Custom Jerseys, we make paying for your custom jerseys convenient. We currently accept M-Pesa as our primary payment method. `}
                    />
                    <meta
                        property="og:url"
                        content="https://staging.cyclish.co.ke/payments"
                    />
                    <meta
                        property="og:image"
                        content="/new-custom-kenya-jersey-material.png"
                    />
                </Head>

                <Title className={"mb-4"}>Payments</Title>
                <p>
                    At Custom Jerseys, we make paying for your custom jerseys
                    convenient. We currently accept M-Pesa as our primary
                    payment method.
                </p>
                <h3 className="font-bold text-[20px] mt-4">
                    How to Pay with M-Pesa
                </h3>
                <ol>
                    <li className=" ml-4 flex items-center gap-[2px]">
                        <svg
                            className="w-[40px]"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                        During Checkout: When placing your order, you'll be
                        directed to a secure checkout page.
                    </li>
                    <li className=" ml-4 flex items-center gap-[2px]">
                        <svg
                            className="w-[40px]"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                        Select M-Pesa: This is already the default option
                    </li>
                    <li className=" ml-4 flex items-center gap-[2px]">
                        <svg
                            className="w-[40px]"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                        Enter Payment Details: You'll be prompted to enter your
                        M-Pesa phone number and the total order amount will be
                        the default amount to pay.
                    </li>
                    <li className=" ml-4 flex items-center gap-[2px]">
                        <svg
                            className="w-[40px]"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                        Complete Payment: Follow the M-Pesa prompts on your
                        phone to authorize the payment.
                    </li>
                </ol>
                <p>
                    Once your M-Pesa payment is confirmed, we'll receive
                    notification and begin processing your order.
                </p>
                <h3 className="font-bold text-[20px] mt-4">
                    Future Payment Options
                </h3>
                <p>
                    We're committed to improving your shopping experience. In
                    the future, we plan to expand our payment options to include
                    additional methods like credit cards and debit cards. We'll
                    keep you updated on any new payment methods as they become
                    available.
                </p>
                <p>
                    For any questions regarding our payment methods, please
                    don't hesitate to contact our customer service team at{" "}
                    <br />
                    <span className="font-bold text-gray-700">
                        Email: cyclishkenya@gmail.com <br />
                        Phone: +254742836404 <br />
                    </span>
                </p>
            </Container>
        </AppLayout>
    );
}
