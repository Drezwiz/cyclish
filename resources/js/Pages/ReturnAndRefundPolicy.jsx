import Container from "@/Components/container";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head } from "@inertiajs/react";
import React, { useContext, useEffect } from "react";

export default function ReturnAndRefundPolicy() {
    const { setActivePath } = useContext(AppContext);
    useEffect(() => {
        setActivePath(window.location.href);
    }, []);
    return (
        <AppLayout>
            <Container>
                <Head>
                    <title>
                        Return and Refund Policy - Custom Football Jerseys
                        Kenya.
                    </title>
                    <meta
                        name="description"
                        content="At Custom Jerseys, we take pride in creating high-quality, custom-made football jerseys specifically tailored to your order. Due to the personalized nature of our products, we are unable to offer returns or refunds. "
                    />

                    <meta
                        property="og:title"
                        content={`Return and Refund Policy - Cyclish`}
                    />
                    <meta
                        property="og:description"
                        content={`At Custom Jerseys, we take pride in creating high-quality, custom-made football jerseys specifically tailored to your order. Due to the personalized nature of our products, we are unable to offer returns or refunds. `}
                    />
                    <meta
                        property="og:url"
                        content="https://staging.cyclish.co.ke/return-and-refund-policy"
                    />
                    <meta
                        property="og:image"
                        content="/new-custom-kenya-jersey-material.png"
                    />
                </Head>

                <Title className={"mb-4"}>Return and Refund Policy</Title>
                <p>
                    At Custom Jerseys, we take pride in creating high-quality,
                    custom-made jerseys specifically tailored to your order. Due
                    to the personalized nature of our products, we are unable to
                    offer returns or refunds.
                </p>
                <h3 className="font-bold text-[20px] mt-4">
                    Why We Don't Accept Returns or Refunds
                </h3>
                <p>
                    Each jersey is printed based on your unique specifications,
                    including size, design, and any personalization options you
                    choose. Once the printing process begins, we cannot reuse
                    the materials for another order.
                </p>
                <h3 className="font-bold text-[20px] mt-4">
                    Ensuring a Perfect Fit
                </h3>
                <p>
                    We understand that choosing the right size and design is
                    important. To ensure a perfect fit and avoid any
                    disappointment upon receiving your jersey, we recommend:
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
                        Reviewing our size chart carefully before placing your
                        order.
                    </li>
                    <li className=" ml-4 flex items-center gap-[2px]">
                        <svg
                            className="w-[40px]"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                        Double-checking your design selections and any
                        personalized details.
                    </li>
                    <li className=" ml-4 flex items-center gap-[2px]">
                        <svg
                            className="w-[40px]"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                        Contacting us if you have any questions before
                        finalizing your order.
                    </li>
                </ul>
                <p>
                    We are committed to providing excellent customer service and
                    ensuring your satisfaction. If you have any concerns about
                    your order, please don't hesitate to contact us at <br />
                    <span className="font-bold text-gray-700">
                        Email: cyclishkenya@gmail.com <br />
                        Phone: +254742836404 <br />
                    </span>
                </p>
            </Container>
        </AppLayout>
    );
}
