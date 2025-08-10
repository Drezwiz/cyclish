import Container from "@/Components/container";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head } from "@inertiajs/react";
import React, { useContext, useEffect } from "react";

export default function PrivacyPolicy() {
    const { setActivePath } = useContext(AppContext);
    useEffect(() => {
        setActivePath(window.location.href);
    }, []);
    return (
        <AppLayout>
            <Container>
                <Head>
                    <title>Privacy Policy - Custom Football Jerseys</title>
                    <meta
                        name="description"
                        content="This Privacy Policy describes how Custom Football Jerseys collects, uses, and discloses your information when you use our website. Custom football jerseys Kenya operate in "
                    />

                    <meta
                        property="og:title"
                        content={`Privacy Policy - Custom Football Jerseys Kenya. `}
                    />
                    <meta
                        property="og:description"
                        content={`This Privacy Policy describes how Custom Football Jerseys Kenya collects, uses, and discloses your information when you use our website.`}
                    />
                    <meta
                        property="og:url"
                        content="https://staging.cyclish.co.ke/privacy-policy"
                    />
                    <meta
                        property="og:image"
                        content="/new-custom-kenya-jersey-material.png"
                    />
                </Head>

                <Title className={"mb-4"}>Privacy Policy</Title>

                <p className="mb-4">
                    This Privacy Policy explains how Custom Jerseys ("we," "us,"
                    or "our") collects, uses, discloses, and protects
                    information about users ("you") of our web application and
                    related services (collectively, the "Services").
                </p>

                <h2 className="text-xl font-bold mb-2 ">
                    1. Information We Collect
                </h2>

                <p className="mb-4">
                    1.1 <strong className="">Information You Provide:</strong>{" "}
                    We may collect personal information you provide when you use
                    our Services, including but not limited to your name, email
                    address, location, interests, and any other information you
                    choose to provide.
                </p>

                <p className="mb-4">
                    1.2{" "}
                    <strong className="">
                        Automatically Collected Information:
                    </strong>{" "}
                    We may automatically collect certain information when you
                    use our Services, such as your device type, IP address,
                    device identifiers, browser type, operating system, and
                    usage data.
                </p>

                <h2 className="text-xl font-bold mb-2 ">
                    2. How We Use Your Information
                </h2>

                <p className="mb-4">
                    2.1{" "}
                    <strong className="">
                        To Provide and Improve Our Services:
                    </strong>{" "}
                    We use the information we collect to provide, maintain, and
                    improve our Services, including connecting users, suggesting
                    events, and enhancing user experience.
                </p>

                <p className="mb-4">
                    2.2 <strong className="">Communication:</strong> We may use
                    your contact information to communicate with you about our
                    Services, including updates, promotions, and important
                    notices.
                </p>

                <p className="mb-4">
                    2.3 <strong className="">Analytics:</strong> We may use
                    analytics tools to analyze how users interact with our
                    Services and to improve our offerings.
                </p>

                <h2 className="text-xl font-bold mb-2 ">
                    3. Sharing of Information
                </h2>

                <p className="mb-4">
                    3.1 <strong className="">With Other Users:</strong> Certain
                    information you provide may be visible to other users of the
                    Services, such as your name, profile picture, and interests.
                </p>

                <p className="mb-4">
                    3.2 <strong className="">With Third Parties:</strong> We may
                    share your information with third-party service providers
                    who assist us in providing and improving our Services, such
                    as hosting providers, analytics providers, and marketing
                    partners. We may also share information in response to legal
                    requests or to protect our rights and interests.
                </p>

                <h2 className="text-xl font-bold mb-2 ">4. Your Choices</h2>

                <p className="mb-4">
                    4.1 <strong className="">Account Information:</strong> You
                    may update or delete your account information at any time by
                    accessing your account settings within the app.
                </p>

                <p className="mb-4">
                    4.2 <strong className="">Communication Preferences:</strong>{" "}
                    You may opt out of receiving promotional communications from
                    us by following the instructions in those communications or
                    by contacting us directly.
                </p>

                <h2 className="text-xl font-bold mb-2 ">5. Data Security</h2>

                <p className="mb-4">
                    We take reasonable measures to protect the information we
                    collect from loss, misuse, and unauthorized access,
                    disclosure, alteration, and destruction.
                </p>

                <h2 className="text-xl font-bold mb-2 ">
                    6. Children’s Privacy
                </h2>

                <p className="mb-4">
                    Our Services are not directed to individuals under the age
                    of 13, and we do not knowingly collect personal information
                    from children under 13. If we become aware that a child
                    under 13 has provided us with personal information, we will
                    take steps to delete such information.
                </p>

                <h2 className="text-xl font-bold mb-2 ">
                    7. Changes to This Privacy Policy
                </h2>

                <p className="mb-4">
                    We may update this Privacy Policy from time to time. If we
                    make material changes, we will notify you by email or by
                    posting a notice within the app prior to the change becoming
                    effective. Your continued use of the Services after the
                    effective date of any changes constitutes your acceptance of
                    the updated Privacy Policy.
                </p>

                <h2 className="text-xl font-bold mb-2 ">8. Contact Us</h2>

                <p className="mb-4">
                    If you have any questions or concerns about this Privacy
                    Policy or our practices regarding your information, please
                    contact us at: <br />
                    <br /> Email:{" "}
                    <a
                        href="mailto:support@cyclish.co.ke"
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-500"
                    >
                        support@cyclish.co.ke
                    </a>
                    <br />
                    Phone number:{" "}
                    <a
                        href="tel:+254742836404"
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-500"
                    >
                        +254742836404
                    </a>
                    <br />
                    WhatsApp:{" "}
                    <a
                        href="https://wa.me/254742836404"
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-500"
                    >
                        +254742836404
                    </a>
                </p>
            </Container>
        </AppLayout>
    );
}
