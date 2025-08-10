import Container from "@/Components/container";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head } from "@inertiajs/react";
import React, { useContext, useEffect } from "react";

export default function ShippingPolicy() {
    const { setActivePath } = useContext(AppContext);
    useEffect(() => {
        setActivePath(window.location.href);
    }, []);
    return (
        <AppLayout>
            <Container>
                <Head>
                    <title>
                        Shipping Policy - Custom Football Jerseys Kenya.
                    </title>
                    <meta
                        name="description"
                        content="At Custom Jerseys, we currently do not offer traditional doorstep shipping. However, we are committed to getting your custom jerseys to you conveniently! "
                    />

                    <meta
                        property="og:title"
                        content={`Shipping Policy - Custom Football Jerseys Kenya. `}
                    />
                    <meta
                        property="og:description"
                        content={`At Custom Jerseys, we currently do not offer traditional doorstep shipping. However, we are committed to getting your custom jerseys to you conveniently! `}
                    />
                    <meta
                        property="og:url"
                        content="https://staging.cyclish.co.ke/shipping-policy"
                    />
                    <meta
                        property="og:image"
                        content="/new-custom-kenya-jersey-material.png"
                    />
                </Head>

                <Title className={"mb-4"}>Shipping Policy</Title>
                <p>
                    At Custom Jerseys, we currently do not offer traditional
                    doorstep shipping. However, we are committed to getting your
                    custom jerseys to you conveniently!
                </p>
                <p>
                    We partner with Pick Up Mtaani, a reliable local delivery
                    service, to facilitate order collection at designated
                    pick-up points throughout Nairobi and other Kenyan towns.
                </p>

                <h3 className="font-bold text-[20px] mt-4">How it Works</h3>
                <p>
                    When placing your order, you will be prompted to choose a
                    convenient Pick Up Mtaani location during checkout.
                </p>
                <p>
                    Once your order is ready for collection, you will receive a
                    notification from Pick Up Mtaani with instructions on
                    picking up your package.
                </p>
                <p>
                    **Please note:** Pick Up Mtaani typically holds packages at
                    collection points for 3 days. For more information on Pick
                    Up Mtaani's services and locations, you can visit their
                    website:{" "}
                    <a
                        href="https://new.pickupmtaani.com/"
                        target="_blank"
                        className="text-blue-400"
                    >
                        https://new.pickupmtaani.com/
                    </a>{" "}
                    .
                </p>
                <h3 className="font-bold text-[20px] mt-4">Questions</h3>
                <p>
                    If you have any questions about our delivery options or Pick
                    Up Mtaani, please don't hesitate to contact us at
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
