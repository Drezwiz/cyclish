import Line from "@/Components/line";
import LoadingData from "@/Components/loading-data";
import ProfileContainer from "@/Components/profile-container";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head, Link, router, usePage } from "@inertiajs/react";
import axios from "axios";
import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function OrderDetails() {
    const { activePath, setActivePath, userData } = useContext(AppContext);
    const { order, order_items } = usePage().props;
    const [products, setProducts] = useState([]);
    const [loadingData, setLoadingData] = useState(true);
    const description =
        "Have a look at all the orders you have made at Cyclish for your favorite football team . Your full customized anime and hiphop jersey t-shirts will appear here. Shop at Cyclish for amazing deals";
    const title = "Orders - Cyclish";

    useEffect(() => {
        setActivePath(window.location.href);
        setLoadingData(false);
    }, []);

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

                <div className="w-full">
                    <Title>Order Details</Title>
                    <Line />

                    <div>
                        <p>
                            Order Number:{" "}
                            <strong>{order?.reference_number}</strong>
                        </p>
                        <p>
                            Order Date:{" "}
                            <strong>
                                {order && order.created_at
                                    ? moment(order.created_at).format("lll")
                                    : ""}
                            </strong>
                        </p>
                        <p>
                            Total Items:{" "}
                            <strong>{order?.order_items_number}</strong>
                        </p>
                        <p>
                            Total Cost:{" "}
                            <span className="font-bold">
                                KSH. {order?.amount}
                            </span>
                        </p>
                    </div>

                    <h2 className="font-bold mb-4 mt-4">Items in your order</h2>

                    <div className="flex flex-col gap-4">
                        {order_items.map((item) => (
                            <Link
                                href={`/jersey/${item.product.slug}`}
                                className="w-full rounded-lg lg:h-[250px] flex justify-between border-[1px] border-gray-200 hover:bg-white hover:scale-[1.02] transition-transform duration-300 hover:text-myBlue"
                                key={item.id}
                            >
                                <div className="flex flex-col lg:flex-row gap-4">
                                    <img
                                        className="h-full hover:scale-[1.02] transition-transform duration-300 h-[250px]  md:w-[250px] bg-gray-100 oject-contain"
                                        src={JSON.parse(item.product.images)[0]}
                                        alt={item.product.name}
                                    />

                                    <div className="p-4 flex flex-col justify-between">
                                        <h4 className="font-bold">
                                            {item.product.name}
                                        </h4>

                                        <div>
                                            <p>
                                                Quantity:{" "}
                                                <strong>{item.quantity}</strong>
                                            </p>
                                            <p>
                                                Color:{" "}
                                                <strong>{item.color}</strong>
                                            </p>
                                            <p>
                                                Size:{" "}
                                                <strong>{item.size}</strong>
                                            </p>
                                            <p>
                                                Material:{" "}
                                                <strong>
                                                    {JSON.parse(
                                                        item.product.materials
                                                    )}
                                                </strong>
                                            </p>
                                            {item.jersey_name && (
                                                <>
                                                    <p>
                                                        Jersey Name:{" "}
                                                        <strong>
                                                            {item.jersey_name}
                                                        </strong>
                                                    </p>
                                                    <p>
                                                        Jersey Number:{" "}
                                                        <strong>
                                                            {item.jersey_number}
                                                        </strong>
                                                    </p>
                                                    <p>
                                                        Printing Price:{" "}
                                                        <strong>
                                                            Ksh. 350
                                                        </strong>
                                                    </p>
                                                </>
                                            )}
                                            <p className="lg:hidden">
                                                Product Price:{" "}
                                                <strong>
                                                    Ksh.{" "}
                                                    {item.product.sale_price ||
                                                        item.product.price}
                                                </strong>
                                            </p>
                                            <p className="lg:hidden">
                                                Total Price:{" "}
                                                <strong>
                                                    Ksh. {item.amount}
                                                </strong>
                                            </p>
                                        </div>

                                        <div className="flex flex-col lg:flex-row gap-2 mt-4 lg:mt-0">
                                            <div
                                                className={`text-white rounded-sm px-10 h-[30px] lg:w-[200px] flex items-center justify-center text-sm ${
                                                    item.status == 0
                                                        ? "bg-red-500"
                                                        : "bg-green-400"
                                                }`}
                                            >
                                                {item.status == 0
                                                    ? "Not Paid"
                                                    : "Paid"}
                                            </div>

                                            <div
                                                className={`text-white rounded-sm px-10 h-[30px] lg:w-[200px] flex items-center justify-center text-sm ${
                                                    order.delivered == 0
                                                        ? "bg-red-500"
                                                        : "bg-green-400"
                                                }`}
                                            >
                                                {order.delivered == 0
                                                    ? "Not Delivered"
                                                    : "Delivered"}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="hidden p-4 lg:flex flex-col justify-between">
                                    <h4 className="font-black text-[20px]">
                                        KSH. {item.amount}
                                    </h4>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {order?.status == 1 && (
                        <div className="flex flex-col lg:flex-row gap-4">
                            <div className="w-full rounded-lg h-[250px] flex justify-between border-[1px] border-gray-200 p-4 mt-4">
                                <div>
                                    <h2 className="font-bold mb-4 mt-4">
                                        Payment Information
                                    </h2>

                                    <p className="mt-4">
                                        Payment Method:{" "}
                                        <strong>
                                            {order?.payment_method || "M-Pesa"}
                                        </strong>
                                    </p>
                                    <p className="">
                                        Phone Number:{" "}
                                        <strong>{order?.phone_number}</strong>
                                    </p>
                                    <p className="">
                                        Email:{" "}
                                        <strong>
                                            {order?.paypal_email ||
                                                order?.user.email}
                                        </strong>
                                    </p>
                                    {/* <p className="">
                  Items Total: <strong>KSH. {order?.amount}</strong>
                </p> */}
                                    {/* <p className="">
                  Discount: <strong>KSH. {order?.amount}</strong>
                </p>
                <p className="">
                  Delivery Cost: <strong>KSH. {order?.amount}</strong>
                </p> */}
                                    <p className="">
                                        Total Cost:{" "}
                                        <strong>KSH. {order?.amount}</strong>
                                    </p>
                                </div>
                            </div>

                            <div className="w-full rounded-lg h-[250px] flex justify-between border-[1px] border-gray-200 p-4 mt-4">
                                <div>
                                    <h2 className="font-bold mb-4 mt-4">
                                        Delivery Address
                                    </h2>
                                    <p className="">
                                        Delivery Method:{" "}
                                        <strong>
                                            {order?.shipping_address
                                                ?.pickup_mtaani_agent_id
                                                ? "Pickup Mtaani"
                                                : ""}
                                        </strong>
                                    </p>
                                    <p className="">
                                        Location:{" "}
                                        <strong>
                                            {order?.shipping_address
                                                ?.pickup_mtaani_agent_id
                                                ? order.shipping_address
                                                      .pickup_mtaani_agent
                                                      .location.location_name
                                                : ""}
                                        </strong>
                                    </p>
                                    <p className="">
                                        Agent:{" "}
                                        <strong>
                                            {order?.shipping_address
                                                ?.pickup_mtaani_agent_id
                                                ? order.shipping_address
                                                      .pickup_mtaani_agent
                                                      .agent_name
                                                : ""}
                                        </strong>
                                    </p>
                                    <p className="">
                                        Delivery Cost:
                                        <strong>
                                            {" "}
                                            Ksh.{" "}
                                            {order?.shipping_address
                                                ?.pickup_mtaani_agent_id
                                                ? order.shipping_address
                                                      .pickup_mtaani_agent
                                                      .location.delivery_cost
                                                : ""}
                                        </strong>
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </ProfileContainer>
        </AppLayout>
    );
}
