import LoadingData from "@/Components/loading-data";
import OverviewCard from "@/Components/overview-card";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AdminLayout from "@/Layouts/admin-layout";
import { Head, router, usePage } from "@inertiajs/react";
import axios from "axios";
import moment from "moment";
import React, { useContext, useEffect, useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function Admin() {
    const { userData, activePath, setActivePath } = useContext(AppContext);
    const [loadingData, setLoadingData] = useState(false);

    const {
        orders,
        total_orders,
        paid_orders,
        unpaid_orders,
        delivered_orders,
        undelivered_orders,
        auth,
    } = usePage().props;
    const [loadedOrders, setLoadedOrders] = useState(orders || []);

    const [activeItem, setActiveItem] = useState(null);
    const [dropdown, setDropdown] = useState(false);

    const title = `Admin Dashboard - Cyclish`;
    const description = `Have a look at your shop's performance`;

    const dropdownRef = useRef(null);

    useEffect(() => {
        setActivePath(window.location.href);

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const ordersIcon = (
        <svg
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            viewBox="0 0 24 24"
            className="w-[100px] text-gray-100"
        >
            <path stroke="none" d="M0 0h24v24H0z" />
            <path d="M9 17 A2 2 0 0 1 7 19 A2 2 0 0 1 5 17 A2 2 0 0 1 9 17 z" />
            <path d="M19 17 A2 2 0 0 1 17 19 A2 2 0 0 1 15 17 A2 2 0 0 1 19 17 z" />
            <path d="M5 17H3v-4M2 5h11v12m-4 0h6m4 0h2v-6h-8m0-5h5l3 5M3 9h4" />
        </svg>
    );

    function toggleDropdown(item) {
        setActiveItem(item);
        setDropdown(!dropdown);
    }

    const handleClickOutside = (event) => {
        if (
            dropdownRef.current &&
            !dropdownRef.current.contains(event.target)
        ) {
            setDropdown(false);
        }
    };

    async function updateOrder(action, order) {
        try {
            setLoadingData(true);
            let status = order.status;
            let delivered = order.delivered;

            if (action === "notPaid") {
                status = 0;
            }
            if (action === "paid") {
                status = 1;
            }
            if (action === "notDelivered") {
                delivered = 0;
            }
            if (action === "delivered") {
                delivered = 1;
            }

            const data = {
                order_id: order.id,
                delivered,
                status,
            };
            const url = `/api/order`;
            const response = await axios.put(url, data);
            if (response.data.status === "Success") {
                toast.success(response.data.message);
                const updatedOrder = response.data.data;

                setLoadedOrders((prev) => {
                    const orderIndex = prev.findIndex(
                        (order) => order.id === updatedOrder.id
                    );

                    if (orderIndex !== -1) {
                        const updatedOrders = [...prev];
                        updatedOrders[orderIndex] = updatedOrder;

                        return updatedOrders;
                    }

                    return prev;
                });
            } else {
                toast.error(response.data.message);
            }

            toggleDropdown(null);
            setLoadingData(false);
        } catch (error) {
            setLoadingData(false);
            toast.error("An error occure while updating order");
        }
    }

    return (
        <AdminLayout>
            <Head>
                <title>{title}</title>
                <meta name="description" content={description} />

                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:url" content={`${activePath}`} />
                <meta
                    property="og:image"
                    content={"/custom-jerseys-og-image.png"}
                />
            </Head>

            {loadingData && <LoadingData />}
            <Toaster />
            <Title className={"text-white"}>
                Welcome back {auth.user?.first_name} {auth.user?.last_name}
            </Title>
            <h2 className="text-gray-400">
                Have a look at your shop's statistics today
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 mt-10 gap-4">
                <OverviewCard
                    title={"Total Orders"}
                    content={`${total_orders}`}
                    icon={ordersIcon}
                />

                <OverviewCard
                    title={"Paid Orders"}
                    content={`${paid_orders}`}
                    icon={ordersIcon}
                />

                <OverviewCard
                    title={"Delivered Orders"}
                    content={`${delivered_orders}`}
                    icon={ordersIcon}
                />

                <OverviewCard
                    title={"Orders not Delivered"}
                    content={`${undelivered_orders}`}
                    icon={ordersIcon}
                />
            </div>

            <h2 className="text-white font-bold mt-10">Order History</h2>

            <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4">
                <table className="w-full text-sm text-left rtl:text-right text-gray-200">
                    <thead className="text-gray-100 bg-blue-900 ">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                #
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Phone No.
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Order Items
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Total Amount
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Has Extras
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Date
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Payment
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
                        {loadedOrders.map((item, index) => (
                            <tr
                                key={item.id}
                                className="odd:bg-gray-900 even:bg-blue-900"
                            >
                                <td className="px-6 py-4">{index + 1}</td>
                                <td className="px-6 py-4">
                                    {item.user?.first_name}{" "}
                                    {item.user?.last_name}
                                </td>
                                <th
                                    scope="row"
                                    className="px-6 py-4 text-white underline"
                                >
                                    <a href={`tel:+${item.phone_number}`}>
                                        +{item.phone_number}
                                    </a>
                                </th>
                                <td className="px-6 py-4">
                                    {item.order_items_number}
                                </td>
                                <td className="px-6 py-4">
                                    KSH. {item.amount}
                                </td>

                                <td
                                    className={`px-6 py-4 ${
                                        item.has_extras == 0
                                            ? "text-red-500"
                                            : "text-green-500"
                                    }`}
                                >
                                    {item.has_extras == 0 ? "False" : "True"}
                                </td>
                                <td className="px-6 py-4">
                                    {moment(item.created_at).format("lll")}
                                </td>
                                <td
                                    className={`px-6 py-4 ${
                                        item.status == 0
                                            ? "text-red-500"
                                            : "text-green-500"
                                    }`}
                                >
                                    {item.status == 0 ? "Not Paid" : "Paid"}
                                </td>

                                <td
                                    className={`px-6 py-4 ${
                                        item.delivered == 0
                                            ? "text-red-500"
                                            : "text-green-500"
                                    }`}
                                >
                                    {item.delivered == 0
                                        ? "Not Delivered"
                                        : "Delivered"}
                                </td>
                                <td className={`px-6 py-4 font-bold relative`}>
                                    <svg
                                        className="w-[30px] h-[30px] cursor-pointer"
                                        onClick={() => toggleDropdown(item)}
                                    >
                                        <g
                                            fill="currentColor"
                                            fillRule="evenodd"
                                        >
                                            <path d="M11.5 10.5 A1 1 0 0 1 10.5 11.5 A1 1 0 0 1 9.5 10.5 A1 1 0 0 1 11.5 10.5 z" />
                                            <path d="M11.5 5.5 A1 1 0 0 1 10.5 6.5 A1 1 0 0 1 9.5 5.5 A1 1 0 0 1 11.5 5.5 z" />
                                            <path d="M11.5 15.5 A1 1 0 0 1 10.5 16.5 A1 1 0 0 1 9.5 15.5 A1 1 0 0 1 11.5 15.5 z" />
                                        </g>
                                    </svg>

                                    {dropdown && activeItem.id == item.id && (
                                        <ul
                                            ref={dropdownRef}
                                            className="bg-white rounded-lg text-gray-500 w-[200px] absolute right-10 shadow-lg"
                                        >
                                            <button
                                                onClick={() =>
                                                    router.visit(
                                                        `/admin/order/${item.id}`
                                                    )
                                                }
                                                className="w-full text-left p-4 hover:bg-gray-100 border-b-[1px]"
                                            >
                                                View Details
                                            </button>

                                            <button
                                                onClick={() =>
                                                    updateOrder(
                                                        item.status == 0
                                                            ? "paid"
                                                            : "notPaid",
                                                        item
                                                    )
                                                }
                                                className="w-full text-left p-4 hover:bg-gray-100 border-b-[1px]"
                                            >
                                                Mark as{" "}
                                                {item.status == 0
                                                    ? "Paid"
                                                    : "Not Paid"}
                                            </button>

                                            <button
                                                onClick={() =>
                                                    updateOrder(
                                                        item.delivered == 0
                                                            ? "delivered"
                                                            : "notDelivered",
                                                        item
                                                    )
                                                }
                                                className="w-full text-left p-4 hover:bg-gray-100 border-b-[1px]"
                                            >
                                                Mark as{" "}
                                                {item.delivered == 0
                                                    ? "Delivered"
                                                    : "Not Delivered"}
                                            </button>
                                        </ul>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}
