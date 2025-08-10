import Container from "@/Components/container";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head, usePage } from "@inertiajs/react";
import React from "react";
import { useEffect } from "react";
import { useContext } from "react";

export default function ClientMockup() {
    const { designs, event } = usePage().props;
    const { activePath, setActivePath } = useContext(AppContext);
    useEffect(() => {
        setActivePath(window.location.href);
    }, []);
    return (
        <AppLayout>
            <Container>
                <Head>
                    <title>{event?.title}</title>
                    <meta name="description" content={event?.description} />
                    <meta property="og:title" content={event?.title} />
                    <meta
                        property="og:description"
                        content={event?.description}
                    />
                    <meta property="og:url" content={activePath} />
                    <meta property="og:image" content={event?.image} />
                </Head>
                <div className="grid grid-cols-1 lg:grid-cols-4">
                    {JSON.parse(designs.images).map((item, index) => (
                        <img
                            src={item}
                            key={index}
                            alt={`Cyclish-${designs.client_name}-${
                                index + 1
                            }`}
                        />
                    ))}
                </div>
            </Container>
        </AppLayout>
    );
}
