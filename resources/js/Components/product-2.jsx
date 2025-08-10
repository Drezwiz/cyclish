import { AppContext } from "@/Context/app-context";
import { Link, router, usePage } from "@inertiajs/react";
import axios from "axios";
import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import secureLocalStorage from "react-secure-storage";

export default function Product2({ item, index, savedOpt, getSavedProducts }) {
    const {
        searchContainer,
        setSearchContainer,
        userData,
        activePath,
        setNextRoute,
        nextRoute,
    } = useContext(AppContext);
    const { auth } = usePage().props;

    const [saved, setSaved] = useState(
        auth.user &&
            item.product &&
            JSON.parse(item.product.saved_by)?.includes(auth.user.id)
    );

    const handleSaveClick = (e, item) => {
        handleSave(e, item);
        setSaved(!saved);
    };

    async function handleSave(e, product) {
        e.preventDefault();
        const position = `${activePath.replace(/\/$/, "")}#${product.id}`;
        if (!auth.user) {
            secureLocalStorage.setItem("nextRoute", position);
            setNextRoute(position);
            router.visit("/login");
        } else {
            saveProduct(e, product);
        }
    }

    async function saveProduct(e, product) {
        try {
            let saved_by = JSON.parse(product.saved_by);

            if (saved_by.includes(auth.user.id)) {
                saved_by = saved_by.filter((id) => id !== auth.user.id);
            } else {
                saved_by.push(auth.user.id);
            }
            const url = `/api/product/save`;
            const data = {
                product_id: product.id,
                user_id: auth.user.id,
            };

            const response = await axios.post(url, data);
            if (response.data.status === "Success") {
                if (savedOpt) {
                    getSavedProducts();
                }
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            toast.error("An error occured");
        }
    }

    function getDeliveryDate() {
        const today = new Date();
        const material = JSON.parse(item.product.materials)[0];

        let daysToAdd = 2;

        if (material.toLowerCase() == "cotton") {
            daysToAdd = 2;
        }
        if (material.toLowerCase() == "jersey fabric") {
            daysToAdd = 2;
        }

        const deliveryDate = addWeekdays(today, daysToAdd);
        return deliveryDate;
    }

    function addWeekdays(date, days) {
        const result = new Date(date);
        let addedDays = 0;
        while (addedDays < days) {
            result.setDate(result.getDate() + 1);
            const day = result.getDay();
            if (day !== 0 && day !== 6) {
                // skip Sunday (0) and Saturday (6)
                addedDays++;
            }
        }

        return result;
    }

    return (
        <Link
            id={item.product.id}
            onClick={() => {
                if (searchContainer) {
                    setSearchContainer(false);
                }
            }}
            href={`/products/${item?.product_type?.slug}/${item.product.slug}`}
            className="flex justify-between flex-col overflow-hidden lg:hover:shadow-lg lg:hover:scale-[1.05] transition-transform duration-300 lg:hover:text-black z-0 relative"
        >
            {item.product.discounted == true && (
                <img
                    src={"/sale.png"}
                    className="absolute top-4 left-4 w-[30px] h-[30px]"
                    alt="Cyclish product on sale"
                />
            )}

            <div className="bg-white w-[35px] h-[35px] flex items-center justify-center rounded-full shadow-lg absolute right-2 top-2 z-40 ">
                {saved ? (
                    <svg
                        viewBox="0 0 1024 1024"
                        fill="currentColor"
                        onClick={(e) => handleSaveClick(e, item.product)}
                        className="w-[25px] h-[25px] text-red-500 lg:hover:text-red-300"
                    >
                        <path d="M923 283.6a260.04 260.04 0 00-56.9-82.8 264.4 264.4 0 00-84-55.5A265.34 265.34 0 00679.7 125c-49.3 0-97.4 13.5-139.2 39-10 6.1-19.5 12.8-28.5 20.1-9-7.3-18.5-14-28.5-20.1-41.8-25.5-89.9-39-139.2-39-35.5 0-69.9 6.8-102.4 20.3-31.4 13-59.7 31.7-84 55.5a258.44 258.44 0 00-56.9 82.8c-13.9 32.3-21 66.6-21 101.9 0 33.3 6.8 68 20.3 103.3 11.3 29.5 27.5 60.1 48.2 91 32.8 48.9 77.9 99.9 133.9 151.6 92.8 85.7 184.7 144.9 188.6 147.3l23.7 15.2c10.5 6.7 24 6.7 34.5 0l23.7-15.2c3.9-2.5 95.7-61.6 188.6-147.3 56-51.7 101.1-102.7 133.9-151.6 20.7-30.9 37-61.5 48.2-91 13.5-35.3 20.3-70 20.3-103.3.1-35.3-7-69.6-20.9-101.9z" />
                    </svg>
                ) : (
                    <svg
                        viewBox="0 0 1024 1024"
                        fill="currentColor"
                        onClick={(e) => handleSaveClick(e, item.product)}
                        className="w-[22px] h-[22px] text-gray-800 lg:hover:text-gray-500"
                    >
                        <path d="M923 283.6a260.04 260.04 0 00-56.9-82.8 264.4 264.4 0 00-84-55.5A265.34 265.34 0 00679.7 125c-49.3 0-97.4 13.5-139.2 39-10 6.1-19.5 12.8-28.5 20.1-9-7.3-18.5-14-28.5-20.1-41.8-25.5-89.9-39-139.2-39-35.5 0-69.9 6.8-102.4 20.3-31.4 13-59.7 31.7-84 55.5a258.44 258.44 0 00-56.9 82.8c-13.9 32.3-21 66.6-21 101.9 0 33.3 6.8 68 20.3 103.3 11.3 29.5 27.5 60.1 48.2 91 32.8 48.9 77.9 99.9 133.9 151.6 92.8 85.7 184.7 144.9 188.6 147.3l23.7 15.2c10.5 6.7 24 6.7 34.5 0l23.7-15.2c3.9-2.5 95.7-61.6 188.6-147.3 56-51.7 101.1-102.7 133.9-151.6 20.7-30.9 37-61.5 48.2-91 13.5-35.3 20.3-70 20.3-103.3.1-35.3-7-69.6-20.9-101.9zM512 814.8S156 586.7 156 385.5C156 283.6 240.3 201 344.3 201c73.1 0 136.5 40.8 167.7 100.4C543.2 241.8 606.6 201 679.7 201c104 0 188.3 82.6 188.3 184.5 0 201.2-356 429.3-356 429.3z" />
                    </svg>
                )}
            </div>

            <img
                src={JSON.parse(item.product.images)[0]}
                className="w-full object-contain hover:scale-[1.05] transition-transform duration-300 transform bg-gray-100"
                alt={`${item.product.name} - Custom Football Jerseys`}
            />

            <div className="py-4 flex flex-col justify-end">
                <p className="text-gray-800 text-[14px]">{item.product.name}</p>
                <span className="bg-green-100 w-fit my-2 text-green-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-full dark:bg-green-900 dark:text-green-300">
                    {JSON.parse(item.product.materials)}
                </span>

                {item.show_count == 1 && (
                    <p
                        className={`mb-2 text-[12px] ${
                            item.count_in_stock < 3
                                ? "text-red-500"
                                : "text-green-500"
                        }`}
                    >
                        {item.count_in_stock} left in stock
                    </p>
                )}

                <p className="text-orange-300 my-2 text-[12px] flex items-center gap-[2px]">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="1em"
                        height="1em"
                    >
                        <path
                            fill="currentColor"
                            d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 16H5V10h14zM9 14H7v-2h2zm4 0h-2v-2h2zm4 0h-2v-2h2zm-8 4H7v-2h2zm4 0h-2v-2h2zm4 0h-2v-2h2z"
                        ></path>
                    </svg>{" "}
                    <span className="">Delivery: </span>
                    {moment(getDeliveryDate()).format("ll")}
                </p>

                <div className="flex flex-col  gap-2">
                    {item.product.discounted == true && (
                        <p className="text-gray-700 font-black flex items-center gap-2">
                            KSH. {item.product.sale_price}{" "}
                            {/* {item.product.discounted == true &&
                                item.product.sale_percentage && (
                                    <span className="text-orange-300 font-normal text-[12px] p-[2px]">
                                        -{" "}
                                        {parseInt(item.product.sale_percentage)}
                                        %
                                    </span>
                                )}{" "} */}
                        </p>
                    )}

                    <p
                        className={`${
                            item.product.discounted
                                ? "text-gray-500 line-through"
                                : "text-gray-700 font-black"
                        }`}
                    >
                        KES. {parseInt(item.product.price).toFixed(2)}
                    </p>
                </div>
            </div>
        </Link>
    );
}
