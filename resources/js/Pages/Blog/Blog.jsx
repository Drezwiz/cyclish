import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { Head, router, usePage } from "@inertiajs/react";
import { AppContext } from "@/Context/app-context";
import LoadingData from "@/Components/loading-data";
import AdminLayout from "@/Layouts/admin-layout";
import BlogPost from "@/Components/Blog/BlogPost";
import Line from "@/Components/line";
import OverviewCard from "@/Components/overview-card";
import Title from "@/Components/title";
import AppLayout from "@/Layouts/AppLayout";
import InnerContainer from "@/Components/inner-container";
import MultiAd from "@/Components/Ads/MultiAd";

export default function Blog() {
    const { blogs, auth, event } = usePage().props
    const [loadingData, setLoadingData] = useState(false);
    const { activePath, setActivePath } = useContext(AppContext)

    useEffect(() => {
        setActivePath(window.location.href)
    }, []);

    return (
        <AppLayout>
            <Head>
                <title>
                    {event?.title}
                </title>
                <meta name="description" content={`${event?.preview}`} />
                <meta property="og:title" content={event?.title} />
                <meta property="og:description" content={event?.preview} />
                <meta property="og:image" content={event?.image} />
                <meta property="og:url" content={activePath} />
            </Head>
            <Toaster />

            {loadingData && <LoadingData />}

            <InnerContainer className={"mt-[100px]"}>
                <Title className={""}>
                    All Blogs
                </Title>
                <Line />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-gray-400 my-10">
                    {blogs?.data.map((item) => (
                        <BlogPost key={item.id} item={item} admin={true} />
                    ))}
                </div>

                <MultiAd />
            </InnerContainer>
        </AppLayout>
    );
}