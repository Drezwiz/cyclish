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

export default function Blog() {
    const { blogs, auth } = usePage().props
    const [loadingData, setLoadingData] = useState(false);

    const { userData } = useContext(AppContext);

    useEffect(() => {

    }, []);

    const addIcon = (
        <svg fill="none" viewBox="0 0 24 24" className="w-[100px] text-gray-100">
            <path
                fill="currentColor"
                d="M12 6a1 1 0 011 1v4h4a1 1 0 110 2h-4v4a1 1 0 11-2 0v-4H7a1 1 0 110-2h4V7a1 1 0 011-1z"
            />
            <path
                fill="currentColor"
                fillRule="evenodd"
                d="M5 22a3 3 0 01-3-3V5a3 3 0 013-3h14a3 3 0 013 3v14a3 3 0 01-3 3H5zm-1-3a1 1 0 001 1h14a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v14z"
                clipRule="evenodd"
            />
        </svg>
    );

    const blogsIcon = (
        <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-[100px] text-gray-100"
        >
            <path fill="none" d="M0 0h24v24H0z" />
            <path d="M20 22H4a1 1 0 01-1-1V3a1 1 0 011-1h16a1 1 0 011 1v18a1 1 0 01-1 1zm-1-2V4H5v16h14zM7 6h4v4H7V6zm0 6h10v2H7v-2zm0 4h10v2H7v-2zm6-9h4v2h-4V7z" />
        </svg>
    );

    return (
        <AdminLayout>
            <Head>
                <title>
                    Blogs - Cyclish
                </title>
            </Head>
            <Toaster />

            {loadingData && <LoadingData />}

            <Title className={"text-white"}>
                Welcome Back {auth?.user.first_name} {auth?.user.last_name}
            </Title>
            <h2 className="text-gray-400">
                Have a look at your shop's statistics today
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 my-10 gap-4">
                <OverviewCard
                    title={"Total Blogs"}
                    content={`${blogs.total}`}
                    icon={blogsIcon}
                />
                <OverviewCard
                    className={"hover:scale-[1.02] trasition-transform duration-300 hover:border-2 hover:border-white"}
                    title={"New Blog"}
                    content="Create New Blog"
                    icon={addIcon}
                    onClick={() => router.visit("/admin/blog/create")}
                />
            </div>

            <Title className={"text-white"}>
                All Blogs
            </Title>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-gray-400 mt-10">
                {blogs?.data.map((item) => (
                    <BlogPost key={item.id} item={item} admin={true} />
                ))}
            </div>
        </AdminLayout>
    );
}