import Container from "@/Components/container";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head } from "@inertiajs/react";
import React, { useContext, useEffect } from "react";

export default function TermsAndConditions() {
    const { setActivePath } = useContext(AppContext);
    useEffect(() => {
        setActivePath(window.location.href);
    }, []);
    return (
        <AppLayout>
            <Container>
                <Head>
                    <title>
                        Terms and Conditions - Custom Football Jerseys Kenya.
                    </title>
                    <meta
                        name="description"
                        content="Welcome to Custom Jerseys! These Terms and Conditions  govern your use of our website. By accessing or using the Services, you agree to be bound by these Terms. If you disagree with any part of these Terms, you may not access or use the Services."
                    />

                    <meta
                        property="og:title"
                        content={`Terms and Conditions - Custom Football Jerseys Kenya. `}
                    />
                    <meta
                        property="og:description"
                        content={`Welcome to Custom Jerseys! These Terms and Conditions ("Terms") govern your use of our website (the "Site") (collectively, the "Services"). By accessing or using the Services, you agree to be bound by these Terms. If you disagree with any part of these Terms, you may not access or use the Services.`}
                    />
                    <meta
                        property="og:url"
                        content="https://staging.cyclish.co.ke/terms-and-conditions"
                    />
                    <meta
                        property="og:image"
                        content="/new-custom-kenya-jersey-material.png"
                    />
                </Head>

                <Title className={"mb-4"}>Terms and Conditions</Title>
                <p className="mb-4">
                    These Terms and Conditions ("Terms") govern your use of the
                    Cyclish web application and related services
                    (collectively, the "Services"). By accessing or using the
                    Services, you agree to be bound by these Terms. If you do
                    not agree to these Terms, please do not use the Services.
                </p>

                <h2 className="text-xl font-bold mb-2 ">1. Use of Services</h2>

                <p className="mb-4">
                    1.1 <strong className="">Eligibility:</strong> You must be
                    at least 13 years old to use the Services. By using the
                    Services, you represent and warrant that you are at least 13
                    years old.
                </p>

                <p className="mb-4">
                    1.2 <strong className="">License:</strong> Subject to these
                    Terms, we grant you a limited, non-exclusive,
                    non-transferable, and revocable license to use the Services
                    for your personal, non-commercial use.
                </p>

                <h2 className="text-xl font-bold mb-2 ">2. User Content</h2>

                <p className="mb-4">
                    2.1 <strong className="">Submission:</strong> You may submit
                    content, including but not limited to text, photos, and
                    videos, through the Services ("User Content"). By submitting
                    User Content, you grant us a worldwide, royalty-free,
                    perpetual, irrevocable, and sublicensable right to use,
                    reproduce, modify, adapt, publish, translate, distribute,
                    and display such User Content in any media.
                </p>

                <p className="mb-4">
                    2.2 <strong className="">Responsibility:</strong> You are
                    solely responsible for the User Content you submit through
                    the Services. You represent and warrant that you have all
                    necessary rights and permissions to submit such User Content
                    and that it does not violate any third-party rights or
                    applicable laws.
                </p>

                <h2 className="text-xl font-bold mb-2 ">
                    3. Prohibited Conduct
                </h2>

                <p className="mb-4">
                    3.1 <strong className="">Restricted Activities:</strong>{" "}
                    When using the Services, you agree not to engage in any of
                    the following activities: violating any applicable laws or
                    regulations, infringing any third-party rights, distributing
                    spam or other unsolicited communications, interfering with
                    the operation of the Services, or engaging in any other
                    conduct that restricts or inhibits anyone's use or enjoyment
                    of the Services.
                </p>

                <h2 className="text-xl font-bold mb-2 ">
                    4. Intellectual Property
                </h2>

                <p className="mb-4">
                    4.1 <strong className="">Ownership:</strong> All rights,
                    title, and interest in and to the Services, including all
                    intellectual property rights, are and will remain the
                    exclusive property of Cyclish and its
                    licensors.
                </p>

                <h2 className="text-xl font-bold mb-2 ">
                    5. Disclaimer of Warranties
                </h2>

                <p className="mb-4">
                    5.1 <strong className="">As Is:</strong> THE SERVICES ARE
                    PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF
                    ANY KIND, EITHER EXPRESS OR IMPLIED. TO THE FULLEST EXTENT
                    PERMITTED BY APPLICABLE LAW, WE DISCLAIM ALL WARRANTIES,
                    EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO
                    MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND
                    NON-INFRINGEMENT.
                </p>

                <h2 className="text-xl font-bold mb-2 ">
                    6. Limitation of Liability
                </h2>

                <p className="mb-4">
                    6.1 <strong className="">Exclusion:</strong> TO THE FULLEST
                    EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT WILL CUSTOM
                    JERSEYS KENYA OR ITS AFFILIATES, OFFICERS, EMPLOYEES,
                    AGENTS, PARTNERS, LICENSORS, OR SUPPLIERS BE LIABLE FOR ANY
                    INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE
                    DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA,
                    USE, OR GOODWILL, ARISING FROM OR RELATED TO YOUR USE OF THE
                    SERVICES.
                </p>

                <h2 className="text-xl font-bold mb-2 ">7. Governing Law</h2>

                <p className="mb-4">
                    7.1 <strong className="">Jurisdiction:</strong> These Terms
                    are governed by and construed in accordance with the laws of
                    [Your Jurisdiction], without regard to its conflict of law
                    principles.
                </p>

                <h2 className="text-xl font-bold mb-2 ">8. Changes to Terms</h2>

                <p className="mb-4">
                    8.1 <strong className="">Modification:</strong> We reserve
                    the right to modify these Terms at any time. If we make
                    material changes, we will notify you by email or by posting
                    a notice within the app. Your continued use of the Services
                    after the effective date of any changes constitutes your
                    acceptance of the updated Terms.
                </p>

                <h2 className="text-xl font-bold mb-2 ">9. Contact Us</h2>

                <p className="mb-4">
                    If you have any questions or concerns about these Terms,
                    please contact us at: <br />
                    <br /> Email:{" "}
                    <a
                        href="mailto:support@cyclish.co.ke"
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-500 hover:bold"
                    >
                        support@cyclish.co.ke
                    </a>
                    <br />
                    Phone number:{" "}
                    <a
                        href="tel:+254742836404"
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-500 hover:bold"
                    >
                        +254742836404
                    </a>
                    <br />
                    WhatsApp:{" "}
                    <a
                        href="https://wa.me/254742836404"
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-500 hover:bold"
                    >
                        +254742836404
                    </a>
                </p>
            </Container>
        </AppLayout>
    );
}
