import React from "react";
import { motion } from "framer-motion";
import Title from "./title";
import { router } from "@inertiajs/react";

const HeroSection = () => {
    return (
        <div className="relative w-full h-[450px] sm:h-[500px] md:h-[700px] lg:h-screen bg-white overflow-hidden">
            <svg
                className="absolute top-0 right-0 h-full w-full"
                viewBox="0 0 1366 768"
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <linearGradient
                        id="myGradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                    >
                        <stop offset="0%" stopColor="#D02027" />
                        <stop offset="100%" stopColor="#000" />
                    </linearGradient>
                </defs>
                <path
                    d="M0 0L200 500C950 720 1050 770 1150 700L1366 570V0H500Z"
                    fill="url(#myGradient)"
                />
            </svg>

            <div className="w-[350px] sm:w-[500px] md:w-[600px] lmd:w-[700px] lg:w-[1000px] absolute left-[-100px] lmd:left-[-180px] lg:left-20 z-20">
                <img
                    src="/end-of-season-custom-jersey-sale (2).png"
                    alt="end-of-season-custom-jersey-sale"
                    className=""
                />
            </div>

            <div className="text-white absolute top-6 lg:top-20 right-6 lg:right-40 text-right items-end flex flex-col gap-6 lg:gap-10">
                <div className="flex gap-2">
                    <div className="w-2 h-2 bg-white"></div>
                    <div className="w-2 h-2 bg-white"></div>
                    <div className="w-2 h-2 bg-white"></div>
                </div>
                <h1
                    className={
                        "text-[20px] sm:text-[30px] md:text-[40px] lg:text-[50px] font-black"
                    }
                >
                    NEW SEASON CUSTOM
                    <br /> JERSEY SALE
                </h1>

                <p className="text-[10px] sm:text-[18px] md:text-[20px]">
                    Don't miss out on our New Season Sale — <br />
                    grab your favorite kits at <br />
                    unbeatable prices
                </p>
                <div>
                    <p className="text-[12px] sm:text-[18px] md:text-[20px]">
                        1st Aug - 30th Aug 2025{" "}
                    </p>
                    <h4 className="font-black sm:text-[18px] md:text-[30px] lg:text-[30px]">
                        KSH. 999 - 1350
                    </h4>
                </div>

                <button
                    onClick={() =>
                        router.visit("/sale/new-season-custom-jersey-sale")
                    }
                    className="border border-2 md:border-4 text-[10px] md:text-[18px] border-white p-2 flex items-center justify-center gap-2 font-bold w-[100px]  md:w-[200px] lg:w-[200px] hover:rounded-lg hover:scale-[1.05] hover:transition-transform duration-300"
                >
                    SHOP NOW{" "}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="1em"
                        height="1em"
                    >
                        <path
                            fill="currentColor"
                            d="M15.55 13c.75 0 1.41-.41 1.75-1.03l3.58-6.49A.996.996 0 0 0 20.01 4H5.21l-.94-2H1v2h2l3.6 7.59l-1.35 2.44C4.52 15.37 5.48 17 7 17h12v-2H7l1.1-2zM6.16 6h12.15l-2.76 5H8.53zM7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2s-.9-2-2-2m10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2s2-.9 2-2s-.9-2-2-2"
                        ></path>
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default HeroSection;
