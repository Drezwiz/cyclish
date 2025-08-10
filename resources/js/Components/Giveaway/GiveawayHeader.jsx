
import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "@/Context/app-context";
import secureLocalStorage from "react-secure-storage";
import { googleLogout } from "@react-oauth/google";
import { Link, router, usePage } from "@inertiajs/react";

export default function GiveawayHeader() {
    const {
        userData,
        setUserData,
        searchContainer,
        setSearchContainer,
        cart,
        cartLength,
    } = useContext(AppContext);
    const { url } = usePage();
    const { auth } = usePage().props

    const navItems = [
        {
            name: "HOME",
            navTo: "/",
        },
        // {
        //     name: "PREMIER LEAGUE",
        //     navTo: "/league/premier-league",
        // },
        // {
        //     name: "LA LIGA",
        //     navTo: "/league/la-liga",
        // },
        // {
        //     name: "BUNDESLIGA",
        //     navTo: "/league/bundesliga",
        // },
        // {
        //     name: "SERIE A",
        //     navTo: "/league/serie-a",
        // },
        // {
        //     name: "LIGUE 1",
        //     navTo: "/league/ligue-1",
        // },
        // {
        //   name: "OTHER",
        //   navTo: "/league/other",
        // },
    ];

    const [open, setopen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [cartNumber, setCartNumber] = useState(0);

    useEffect(() => {
        setCartNumber(cartLength);
    }, [cart]);

    function toggleMenu() {
        setopen(!open);
    }

    function userClick() {
        if (auth.user) {
            router.visit("/profile");
        } else {
            router.visit("/login");
        }
    }

    async function logout() {
        router.post("/logout")
        secureLocalStorage.clear();
        setUserData(null);
        googleLogout();
    }
    return (
        <div className="fixed w-full flex items-center justify-center top-0 right-0 z-40">
            <div className="h-[80px] px-4 lg:px-40 w-full bg-gradient-to-r from-[#111042] to-blue-950 shadow-lg flex items-center justify-between lg:bg-opacity-80 lg:backdrop-blur-lg">
                <img
                    src="/custom-jerseys-white-logo.png"
                    alt="Cyclish logo"
                    className="cursor-pointer w-[100px] object-contain hover:scale-[1.05] transition-transform duration-300"
                    onClick={() => router.visit("/giveaway")}
                />

                {/* <div className="hidden lmd:hidden lg:flex gap-6">
                    {navItems.map((item) => {
                        const isActive = url === item.navTo;
                        const linkStyles = isActive
                            ? "font-black text-white"
                            : "text-white font-semibold hover:font-bold transition-font";

                        return (
                            <div key={item.name}>
                                <Link href={item.navTo} className={`${linkStyles}`}>
                                    {item.name}
                                </Link>
                            </div>
                        );
                    })}
                </div> */}

                {!open ? (
                    <div className="flex items-center gap-2">


                        {/* <button
                            aria-label="Search"
                            onClick={() => setSearchContainer(!searchContainer)}
                            className="hover:bg-gray-200 lmd:block lg:hidden hover:scale-[1.05] transition-transform duration-300"
                        >
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[30px]">
                                <path d="M19.023 16.977a35.13 35.13 0 01-1.367-1.384c-.372-.378-.596-.653-.596-.653l-2.8-1.337A6.962 6.962 0 0016 9c0-3.859-3.14-7-7-7S2 5.141 2 9s3.14 7 7 7c1.763 0 3.37-.66 4.603-1.739l1.337 2.8s.275.224.653.596c.387.363.896.854 1.384 1.367l1.358 1.392.604.646 2.121-2.121-.646-.604c-.379-.372-.885-.866-1.391-1.36zM9 14c-2.757 0-5-2.243-5-5s2.243-5 5-5 5 2.243 5 5-2.243 5-5 5z" />
                            </svg>
                        </button> */}


                        <button
                            aria-label="Profile"
                            onClick={userClick}
                            className="hidden w-[50px] h-[50px] rounded-full hover:bg-gray-200 lmd:hidden lg:flex items-center justify-center hover:scale-[1.05] transition-transform duration-300"
                        >
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[40px] text-gray-200">
                                <path d="M12 2C6.579 2 2 6.579 2 12s4.579 10 10 10 10-4.579 10-10S17.421 2 12 2zm0 5c1.727 0 3 1.272 3 3s-1.273 3-3 3c-1.726 0-3-1.272-3-3s1.274-3 3-3zm-5.106 9.772c.897-1.32 2.393-2.2 4.106-2.2h2c1.714 0 3.209.88 4.106 2.2C15.828 18.14 14.015 19 12 19s-3.828-.86-5.106-2.228z" />
                            </svg>
                        </button>

                        <svg
                            onClick={toggleMenu}
                            fill="none"
                            viewBox="0 0 24 24"
                            height="1em"
                            width="1em"
                            className="text-[30px] lmd:block lg:hidden"
                        >
                            <path
                                fill="currentColor"
                                d="M4 6a1 1 0 011-1h14a1 1 0 110 2H5a1 1 0 01-1-1zM4 18a1 1 0 011-1h14a1 1 0 110 2H5a1 1 0 01-1-1zM11 11a1 1 0 100 2h8a1 1 0 100-2h-8z"
                            />
                        </svg>
                    </div>
                ) : (
                    <>
                        <svg
                            onClick={toggleMenu}
                            fill="none"
                            viewBox="0 0 24 24"
                            height="1em"
                            width="1em"
                            className="text-[30px] lmd:block lg:hidden"
                        >
                            <path
                                fill="currentColor"
                                d="M6.225 4.811a1 1 0 00-1.414 1.414L10.586 12 4.81 17.775a1 1 0 101.414 1.414L12 13.414l5.775 5.775a1 1 0 001.414-1.414L13.414 12l5.775-5.775a1 1 0 00-1.414-1.414L12 10.586 6.225 4.81z"
                            />
                        </svg>

                        <div className="fixed top-[80px] left-0 right-0 z-80 w-full bg-[rgba(0,0,0,0.6)] h-screen flex justify-center">
                            <div className="w-full p-6 gap-4 bg-gray-100 h-screen">
                                <div className="flex flex-col gap-6">
                                    {navItems.map((item) => {
                                        const isActive = url === item.navTo;
                                        const linkStyles = isActive
                                            ? "underline font-black text-myDark"
                                            : "text-gray-700 font-semibold hover:font-bold transition-font ";

                                        return (
                                            <div key={item.name}>
                                                <Link
                                                    href={item.navTo}
                                                    className={`${linkStyles}`}
                                                    onClick={() => {
                                                        toggleMenu();
                                                    }}
                                                >
                                                    {item.name}
                                                </Link>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* <button
                                    className={`text-gray-700 font-semibold hover:font-bold transition-font mt-6`}
                                    onClick={() => {
                                        setopen(false);
                                        userClick();
                                    }}
                                >
                                    PROFILE
                                </button> */}

                                <br />

                                {auth.user && (
                                    <div>
                                        <button
                                            className={`text-gray-700 font-semibold hover:font-bold transition-font mt-6`}
                                            onClick={() => {
                                                setopen(false);
                                                router.visit("/profile/orders");
                                            }}
                                        >
                                            ORDERS
                                        </button>

                                        <br />

                                        <button
                                            className={`text-gray-700 font-semibold hover:font-bold transition-font mt-6`}
                                            onClick={() => {
                                                setopen(false);
                                                router.visit("/profile/saved-products");
                                            }}
                                        >
                                            SAVED PRODUCTS
                                        </button>

                                        <br />

                                        <button
                                            className={`text-gray-700 font-semibold hover:font-bold transition-font mt-6`}
                                            onClick={() => {
                                                setopen(false);
                                                logout();
                                            }}
                                        >
                                            LOGOUT
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}


/**
 * You can only predict once, to add an extra prediction, you stake 100 bob
 * Giveaway - team 1
 *          - team 2
 *          - stake count
 *          - start date
 *          - end date
 *          - stake closing date
 *          - product 1
 *          - product 2
 *          - winner
 *          
 */