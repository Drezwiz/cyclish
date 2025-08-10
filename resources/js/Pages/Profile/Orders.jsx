import Container from "@/Components/container";
import Line from "@/Components/line";
import LoadingData from "@/Components/loading-data";
import PrimaryButton from "@/Components/primary-button";
import ProfileContainer from "@/Components/profile-container";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head, Link, router, usePage } from "@inertiajs/react";
import axios from "axios";
import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function Orders() {
    const { activePath, setActivePath, userData } = useContext(AppContext);
    const [loadingData, setLoadingData] = useState(true);

    const { orders } = usePage().props;

    const description =
        "Have a look at all the orders you have made at Cyclish for your favorite football team . Your full customized anime and hiphop jersey t-shirts will appear here. Shop at Cyclish for amazing deals";
    const title = "Orders - Cyclish";
    const id = userData?._id;

    useEffect(() => {
        setActivePath(window.location.href);
        // if (!userData) {
        //     route.push("/login");
        // }
        // if (id) {
        //     getOrders(id);
        // } else {
        setLoadingData(false);
        // }
    }, [id]);

    return (
        <AppLayout>
            <ProfileContainer>
                <Head>
                    <title>{title}</title>
                    <meta name="description" content={description} />

                    <meta property="og:title" content={title} />
                    <meta property="og:description" content={description} />
                    <meta property="og:url" content={activePath} />
                    <meta
                        property="og:image"
                        content="/new-custom-kenya-jersey-material.png"
                    />
                </Head>
                <Toaster />
                {loadingData && <LoadingData />}
                <div>
                    <Title>My orders</Title>
                    <Line />

                    <div className="relative overflow-x-auto w-full">
                        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                <tr>
                                    <th scope="col" className="px-6 py-3">
                                        #
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Order Number
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Date
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Total
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Phone Number
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Paid
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Delivered
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((item, index) => (
                                    <tr
                                        onClick={() =>
                                            router.visit(
                                                `/profile/orders/${item.id}`
                                            )
                                        }
                                        key={item.id}
                                        className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 cursor-pointer"
                                    >
                                        <td className="px-6 py-4">
                                            {index + 1}{" "}
                                        </td>
                                        <td className="px-6 py-4">
                                            {item.reference_number}
                                        </td>
                                        <td className="px-6 py-4">
                                            {moment(item.created_at).format(
                                                "ll"
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            KSH. {item.amount}
                                        </td>
                                        <td className="px-6 py-4">
                                            {item.phone_number}
                                        </td>
                                        <td
                                            className={`px-6 py-4 ${
                                                item.status == 1
                                                    ? "text-green-500"
                                                    : "text-red-500"
                                            }`}
                                        >
                                            {item.status == 1
                                                ? "True"
                                                : "False"}
                                        </td>
                                        <td
                                            className={`px-6 py-4 ${
                                                item.delivered == 1
                                                    ? "text-green-500"
                                                    : "text-red-500"
                                            }`}
                                        >
                                            {item.delivered ? "True" : "False"}
                                        </td>
                                        <td className="px-6 py-4 text-blue-500 font-bold cursor-pointer">
                                            <Link
                                                href={`/profile/orders/${item.id}`}
                                            >
                                                View
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </ProfileContainer>
        </AppLayout>
    );
}
