import Container from "@/Components/container";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head } from "@inertiajs/react";
import React, { useContext, useEffect } from "react";

export default function AboutUs() {
    const { setActivePath } = useContext(AppContext);
    useEffect(() => {
        setActivePath(window.location.href);
    }, []);
    return (
        <AppLayout>
            <Container>
                <Head>
                    <title>About Us - Custom Football Jerseys Kenya.</title>
                    <meta
                        name="description"
                        content="At Custom Jerseys, we're passionate about creating high-quality, custom-made football jerseys that let you showcase your unique style and spirit. We take pride in offering a seamless experience, from design to delivery, ensuring you get exactly what you envision. "
                    />

                    <meta
                        property="og:title"
                        content={`About Us - Cyclish`}
                    />
                    <meta
                        property="og:description"
                        content={`At Custom Jerseys, we're passionate about creating high-quality, custom-made football jerseys that let you showcase your unique style and spirit. We take pride in offering a seamless experience, from design to delivery, ensuring you get exactly what you envision.`}
                    />
                    <meta
                        property="og:url"
                        content="https://staging.cyclish.co.ke/about-us"
                    />
                    <meta
                        property="og:image"
                        content="/new-custom-kenya-jersey-material.png"
                    />
                </Head>

                <Title className={"mb-4"}>About Us</Title>
                <p>
                    At Custom Jerseys, we're passionate about creating
                    high-quality, custom-made jerseys that let you showcase your
                    unique style and spirit. We take pride in offering a
                    seamless experience, from design to delivery, ensuring you
                    get exactly what you envision.
                </p>
                <h3>Why Choose Custom Jerseys?</h3>
                <ul>
                    <li className=" ml-4 flex items-center gap-[2px]">
                        <svg
                            className="w-[40px]"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                        Unmatched Customization: Design your dream jersey with
                        complete control over colors, logos, text, and more. We
                        offer a wide range of options to bring your vision to
                        life.
                    </li>
                    <li className=" ml-4 flex items-center gap-[2px]">
                        <svg
                            className="w-[40px]"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                        Quality Materials & Printing: We use premium materials
                        and cutting-edge printing techniques to deliver jerseys
                        that are both durable and vibrant.
                    </li>
                    <li className=" ml-4 flex items-center gap-[2px]">
                        <svg
                            className="w-[40px]"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                        Pick Up Mtaani Delivery: We partner with Pick Up Mtaani
                        for convenient pick-up points throughout Nairobi and
                        other Kenyan towns, ensuring you receive your jerseys
                        hassle-free.
                    </li>
                    <li className=" ml-4 flex items-center gap-[2px]">
                        <svg
                            className="w-[40px]"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                        Excellent Customer Service: Our dedicated customer
                        service team is here to assist you throughout the
                        ordering process. We're happy to answer any questions
                        and ensure your satisfaction.
                    </li>
                </ul>
                <h3 className="font-bold text-[20px] mt-4">
                    More Than Just Jerseys
                </h3>
                <p>
                    Custom Jerseys is more than just a place to get jerseys;
                    it's a community for anyone who loves expressing themselves
                    through custom apparel. We cater to individuals, teams,
                    sports fans, and anyone who wants to stand out from the
                    crowd.
                </p>

                <h3 className="font-bold text-[20px] mt-4">
                    Join the Custom Jerseys Family!
                </h3>
                <p>
                    We're excited to be a part of your journey in creating
                    custom jerseys that represent your individuality. Visit our
                    website today to explore our design options, browse our past
                    creations, and place your order!
                </p>
                <p>
                    We'd love to hear from you! Feel free to contact us with any
                    questions, comments, or suggestions. You can reach us by
                    email at <br />
                    <span className="font-bold text-gray-700">
                        Email: cyclishkenya@gmail.com <br />
                        Phone: +254742836404 <br />
                    </span>
                </p>
            </Container>
        </AppLayout>
    );
}
