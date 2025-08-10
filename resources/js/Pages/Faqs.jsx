import Container from "@/Components/container";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head } from "@inertiajs/react";
import React, { useContext, useEffect } from "react";

export default function Faqs() {
    const { setActivePath } = useContext(AppContext);
    useEffect(() => {
        setActivePath(window.location.href);
    }, []);
    return (
        <AppLayout>
            <Container>
                <Head>
                    <title>FAQs - Cyclish</title>
                    <meta
                        name="description"
                        content="What file formats do you accept for custom logos or designs? Can I see a sample of my jersey before I order? Can I make changes to my order after I place it? "
                    />

                    <meta
                        property="og:title"
                        content={`FAQs - Cyclish`}
                    />
                    <meta
                        property="og:description"
                        content={`What file formats do you accept for custom logos or designs? Can I see a sample of my jersey before I order? Can I make changes to my order after I place it? `}
                    />
                    <meta
                        property="og:url"
                        content="https://staging.cyclish.co.ke/faqs"
                    />
                    <meta
                        property="og:image"
                        content="/new-custom-kenya-jersey-material.png"
                    />
                </Head>
                <Title className={"mb-4"}>Frequently Asked Questions</Title>
                <h3 className="font-bold mt-4 text-[20px] mb-2">
                    Ordering & Design
                </h3>
                <details>
                    <summary className="cursor-pointer">
                        What file formats do you accept for custom logos or
                        designs?
                    </summary>
                    <p>
                        We typically accept vector graphic formats like .ai,
                        .eps, or .pdf. If you have your design in a different
                        format, please contact us to discuss.
                    </p>
                </details>
                <details>
                    <summary className="cursor-pointer">
                        Can I see a sample of my jersey before I order?
                    </summary>
                    <p>
                        Unfortunately, we don't offer individual sample jerseys
                        due to production costs. However, we have a design tool
                        on our website that allows you to preview your jersey
                        with your chosen colors, logos, and text.
                    </p>
                </details>
                <details>
                    <summary className="cursor-pointer">
                        Can I make changes to my order after I place it?
                    </summary>
                    <p>
                        Due to the personalized nature of our jerseys, changes
                        might not be possible once your order is submitted and
                        payment is complete. We recommend double-checking your
                        design and details before finalizing your order.
                        However, if you need to make changes before payment,
                        please contact us immediately at [your email address] or
                        by phone at [your phone number] (if applicable).
                    </p>
                </details>

                <h3 className="font-bold mt-8 text-[20px] mb-2">
                    Payment & Delivery
                </h3>
                <details>
                    <summary className="cursor-pointer">
                        What payment methods do you accept?
                    </summary>
                    <p>
                        Currently, we accept M-Pesa as our primary payment
                        method. We are working on expanding our options to
                        include credit cards and debit cards in the future.
                    </p>
                </details>
                <details>
                    <summary className="cursor-pointer">
                        How do I know my order has been placed?
                    </summary>
                    <p>
                        Once you complete your order and payment, you will
                        receive a confirmation email with your order details.
                    </p>
                </details>
                <details>
                    <summary className="cursor-pointer">
                        Do you offer shipping?
                    </summary>
                    <p>
                        At this time, we do not offer traditional doorstep
                        shipping. We partner with Pick Up Mtaani for convenient
                        pick-up points throughout Nairobi and other Kenyan
                        towns. You will be prompted to choose your preferred
                        pick-up location during checkout.
                    </p>
                </details>
                <details>
                    <summary className="cursor-pointer">
                        How long does it take to receive my order?
                    </summary>
                    <p>
                        Production time for custom jerseys typically takes
                        [Number] business days after order confirmation. Once
                        your order is ready for pick-up, you will receive a
                        notification from Pick Up Mtaani with instructions on
                        collecting your package.
                    </p>
                </details>

                <h3 className="font-bold mt-8 text-[20px] mb-2">
                    Returns & Cancellations
                </h3>
                <details>
                    <summary className="cursor-pointer">
                        What is your return policy?
                    </summary>
                    <p>
                        Unfortunately, due to the custom-made nature of our
                        jerseys, we are unable to accept returns or offer
                        refunds.
                    </p>
                </details>
                <details>
                    <summary className="cursor-pointer">
                        Can I cancel my order after I place it?
                    </summary>
                    <p>
                        Cancellations are not possible once your order is
                        submitted and payment is complete. This is because we
                        prioritize fulfilling orders efficiently and the
                        printing process often begins promptly after
                        confirmation.
                    </p>
                </details>

                <h3 className="font-bold mt-8 text-[20px] mb-2">
                    Additional Questions
                </h3>
                <details>
                    <summary className="cursor-pointer">
                        How do I care for my jersey?
                    </summary>
                    <p>
                        We recommend washing your jersey in cold water on a
                        gentle cycle and hang drying it to maintain its quality.
                    </p>
                </details>
                <details>
                    <summary className="cursor-pointer">
                        Do you offer custom jerseys for sports teams?
                    </summary>
                    <p>
                        Absolutely! We cater to individuals, teams, sports fans,
                        and anyone who wants custom jerseys.
                    </p>
                </details>
                <details>
                    <summary className="cursor-pointer">
                        How can I contact you if I have more questions?
                    </summary>
                    <p>
                        If you have any further questions, please don't hesitate
                        to contact our customer service team at [your email
                        address] or by phone at [your phone number] (if
                        applicable). We're happy to help!
                    </p>
                </details>
            </Container>
        </AppLayout>
    );
}
