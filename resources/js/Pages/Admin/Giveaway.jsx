import AdminLayout from "@/Layouts/admin-layout";
import LoadingData from "@/Components/loading-data";
import OverviewCard from "@/Components/overview-card";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import axios from "axios";
import moment from "moment";
import React, { useContext, useEffect, useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Head, router, usePage } from "@inertiajs/react";
import GiveawayCard from "@/Components/Giveaway/GiveawayCard";

export default function Giveaway() {
    const { userData, activePath, setActivePath } = useContext(AppContext);
    const [loadingData, setLoadingData] = useState(false);
    const { auth,giveaways,event } = usePage().props

    useEffect(() => {
        setActivePath(window.location.href);
    }, []);

    const totalIcon = (
        <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-[60px] text-gray-100"
        >
            <path d="M9.5 7c.83 0 1.5.67 1.5 1.5S10.33 10 9.5 10 8 9.33 8 8.5 8.67 7 9.5 7m5 7c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5.67-1.5 1.5-1.5m-6.09 3L7 15.59 15.59 7 17 8.41 8.41 17M18.65 2.85l.61 3.86 3.51 1.79L21 12l1.78 3.5-3.54 1.79-.61 3.86-3.89-.61-2.77 2.77-2.78-2.81-3.86.64-.62-3.89-3.49-1.78L3 11.97 1.23 8.5l3.51-1.81.61-3.82 3.87.63L12 .695l2.76 2.765 3.89-.61m1.45 6.52L17.5 8 17 5.11l-2.9.42L12 3.5 9.9 5.53 7 5.11 6.5 8 3.9 9.37 5.2 12l-1.3 2.63L6.5 16l.5 2.89 2.9-.42L12 20.5l2.1-2.03 2.9.42.5-2.89 2.6-1.37L18.8 12l1.3-2.63z" />
        </svg>
    );

    const activeIcon = (
        <svg
            viewBox="0 0 64 64"
            fill="currentColor"
            className="w-[60px] text-gray-100"
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeMiterlimit={10}
                strokeWidth={2}
            >
                <path d="M21.903 5L55 38.097 34.097 59 1 25.903V5z" />
                <path d="M29.903 5L63 38.097 42.097 59" />
                <path d="M19 18 A5 5 0 0 1 14 23 A5 5 0 0 1 9 18 A5 5 0 0 1 19 18 z" />
            </g>
        </svg>
    );


    const inactiveIcon = (
        <svg
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            viewBox="0 0 24 24"
            className="w-[60px] text-gray-100"
        >
            <path stroke="none" d="M0 0h24v24H0z" />
            <path d="M8.243 4.252L9 4c0 .43.09.837.252 1.206m1.395 1.472A3 3 0 0015 4l6 2v5h-3v3m0 4v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-8H3V6l2.26-.753M3 3l18 18" />
        </svg>
    );

    const addIcon = (
        <svg fill="none" viewBox="0 0 24 24" className="w-[60px] text-gray-100">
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



    return (
        <AdminLayout>
            <Head>
                <title>{event?.title}</title>
                <meta name="description" content={event?.description} />

                <meta property="og:title" content={event?.title} />
                <meta property="og:description" content={event?.description} />
                <meta property="og:url" content={`${activePath}`} />
                <meta property="og:image" content={event?.image} />
            </Head>

            {loadingData && <LoadingData />}
            <Toaster />
            <Title className={"text-white"}>
                Welcome Back {auth?.user?.first_name} {auth?.user?.last_name}
            </Title>
            <h2 className="text-gray-400">
                Have a look at your shop's statistics today
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-4 mt-10 gap-4">
                <OverviewCard
                    title={"Total Giveaways"}
                    content={`${giveaways?.count || 0}`}
                    icon={totalIcon}
                />

                <OverviewCard
                    title={"Active Giveaways"}
                    content={`${giveaways?.active_count || 0}`}
                    icon={activeIcon}
                />

                <OverviewCard
                    title={"Inactive Giveaways"}
                    content={`${giveaways?.inactive_count || 0}`}
                    icon={inactiveIcon}
                />

                <OverviewCard
                    className={"hover:scale-[1.05] hover:transition-transform hover:duration-300 hover:from-blue-900 hover:to-gray-900"}
                    title={"New Giveaway"}
                    content="Add New"
                    icon={addIcon}
                    onClick={() => router.visit("/admin/giveaway/create")}
                />
            </div>

            <h2 className="text-white font-bold mt-10">All Giveaways</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 text-gray-200 mt-10 gap-4">
                {
                    giveaways?.data?.map((item) => (
                        <GiveawayCard href={`/giveaway/${item.slug}`} key={item.id} item={item} />
                    ))
                }
            </div>
        </AdminLayout>
    );
}
