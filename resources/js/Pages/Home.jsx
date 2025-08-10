import MultiAd from "@/Components/Ads/MultiAd";
import Random from "@/Components/Ads/Random";
import BlogPost from "@/Components/Blog/BlogPost";
import CategoriesMap from "@/Components/CategoriesMap";
import InnerContainer from "@/Components/inner-container";
import Line from "@/Components/line";
import PrimaryButton from "@/Components/PrimaryButton";
import ProductsMap from "@/Components/products-map";
import ProductsMap2 from "@/Components/products-map-2";
import SecButton from "@/Components/sec-button";
import TeamsMap from "@/Components/teams-map";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head, Link, router, usePage } from "@inertiajs/react";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import secureLocalStorage from "react-secure-storage";
import { Fade } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";
import { motion } from "framer-motion";
import HeroSection from "@/Components/HeroSection";

export default function Home({}) {
    const { activePath, setActivePath, userData, nextRoute, setNextRoute } =
        useContext(AppContext);
    const { products, teams, blogs, featured_products, product_types } =
        usePage().props;
    const [loadedProducts, setLoadedProducts] = useState(products.data);
    const [loadingMoreData, setLoadingMoreData] = useState(false);
    let [page, setPage] = useState(1);
    let [limit, setLimit] = useState(20);
    let [endReached, setEndReached] = useState(false);
    const [timeLeft, setTimeLeft] = useState({});

    const title = `Cyclish - Shop custom sports jerseys at Cyclish`;
    const description =
        "Shop at Cyclish for top-quality, personalized football jerseys in Nairobi, Mombasa, Kisumu, Kenya. Buy anime football jerseys at the best jersey shop in Kenya and Africa. Fast delivery. We have cotton custom anime jerseys that will suit your style. The best jersey store in Nairobi, Kenya";
    const [isClicked, setIsClicked] = useState(false);
    const { url } = usePage(); // Get current route

    const isActive = url === "/new-jersey-material";

    const [itemNum, setItemNum] = useState(3); // Default number of items

    useEffect(() => {
        const updateItems = () => {
            const width = window.innerWidth;
            if (width >= 1024) {
                setItemNum(10); // Large screens
            } else if (width >= 768) {
                setItemNum(6); // Medium screens
            } else {
                setItemNum(4); // Small screens
            }
        };

        updateItems(); // Set initial value
        window.addEventListener("resize", updateItems);

        return () => window.removeEventListener("resize", updateItems);
    }, []);

    useEffect(() => {
        setActivePath(window.location.href);

        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const slideImages = [
        {
            image: "/slide-1.png",
            title: "Trendy Fusion",
            description:
                "We fuse your favorite fictional and non-fictional characters bringing you the most classy casual wear that makes you stand out",
        },
        {
            image: "/slide-2.jpg",
            title: "Legendary Shit",
            description:
                "Every athlete's story deserves a jersey to tell it. It's not just for game day, it's your story come alive. Design your legend today.",
        },

        {
            image: "/slide-2.png",
            title: "Stand Out. Be You",
            description:
                "Forget blending in, our custom jerseys let you shine. Create a jersey that speaks volumes about who you are.",
        },
        {
            image: "/slide-3.png",
            title: "Your Armor",
            description:
                "More than just fabric, your custom jersey is a symbol of your strength. It's your armor, both on and off the field.",
        },
    ];

    const divStyle = {
        backgroundSize: "cover",
    };

    async function loadMoreProducts() {
        if (endReached || loadingMoreData) return;

        setLoadingMoreData(true);

        const nextPage = page + 1;

        const url = `/api/product?limit=${limit}&page=${nextPage}`;

        try {
            const response = await axios.get(url);

            if (response.data.status === "Success") {
                const newProducts = response.data.data.data;
                const currentPage = response.data.data.current_page;
                const lastPage = response.data.data.last_page;

                setLoadedProducts((prevData) => [...prevData, ...newProducts]);
                setPage(nextPage);

                if (currentPage >= lastPage) {
                    setEndReached(true);
                }
            } else {
                toast.error("Failed to load more products. Please try again.");
            }
        } catch (error) {
            const errorMessage =
                error.response?.data?.message ||
                "An error occurred while loading more data.";
            toast.error(errorMessage);
        } finally {
            setLoadingMoreData(false);
        }
    }

    const calculateTimeLeft = () => {
        const targetDate = new Date(
            new Date().getFullYear(), // Current year
            1, // February (months are 0-based, so 1 represents February)
            28, // 28th day
            23,
            59,
            59 // 23:59:59 (end of the day)
        );
        const now = new Date();
        const difference = targetDate - now;

        if (difference > 0) {
            return {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / (1000 * 60)) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        } else {
            return null; // Countdown complete
        }
    };

    return (
        <AppLayout>
            <div className={"px-0 lg:px-0 mt-[80px]"}>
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

                <HeroSection />

                <div className="bg-gray-100 py-10 flex gap-2 items-center px-6 lmd:px-10 lg:px-40 text-gray-400 text-[12px]">
                    <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        height="1em"
                        width="1em"
                    >
                        <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zM4 12c0-.899.156-1.762.431-2.569L6 11l2 2v2l2 2 1 1v1.931C7.061 19.436 4 16.072 4 12zm14.33 4.873C17.677 16.347 16.687 16 16 16v-1a2 2 0 00-2-2h-4v-3a2 2 0 002-2V7h1a2 2 0 002-2v-.411C17.928 5.778 20 8.65 20 12a7.947 7.947 0 01-1.67 4.873z" />
                    </svg>
                    <p>Free delivery for orders above Ksh. 5000</p>
                </div>

                <InnerContainer className={"mt-10"}>
                    <h4 className={"font-bold mb-4 lg:mb-10"}>
                        BROWSE BY CATEGORY
                    </h4>
                    <div className="flex overflow-x-auto lg:overflow-x-hidden lg:overflow-y-hidden hide-scrollbar overflow-y-hidden w-full mt-4 lg:mt-10">
                        <CategoriesMap product_types={product_types} />
                    </div>
                </InnerContainer>

                <InnerContainer className={"mt-10"}>
                    <div className="">
                        <h4 className={"font-bold"}>OUR CLASSIC TOP PICS</h4>
                    </div>

                    <div className="flex overflow-x-auto hide-scrollbar overflow-y-hidden w-full mt-4 lg:mt-10">
                        <ProductsMap2
                            products={featured_products}
                            className={""}
                            activePath={activePath}
                        />
                    </div>

                    {/* <Random /> */}
                </InnerContainer>

                <InnerContainer className={"mt-10"}>
                    <h4 className={"font-bold mb-4 lg:mb-10"}>
                        BROWSE BY TEAM
                    </h4>
                    <TeamsMap teams={teams} />
                </InnerContainer>

                <InnerContainer className={"mt-10 px-0 lmd:px-0 lg:px-0"}>
                    <div className="">
                        <h4 id="recent-releases" className={"font-bold"}>
                            RECENT RELEASES
                        </h4>
                    </div>

                    <ProductsMap
                        products={loadedProducts}
                        className={"mb-10 mt-4 lg:mt-10"}
                        activePath={activePath}
                    />

                    {endReached || loadedProducts.length < limit ? (
                        <p className="font-bold text-center mb-10">
                            No more products found
                        </p>
                    ) : (
                        <div className="flex items-center justify-center">
                            <SecButton
                                disabled={loadingMoreData || endReached}
                                onClick={loadMoreProducts}
                                className="w-full md:w-1/2 lg:w-1/4 flex items-center justify-center gap-2"
                            >
                                {loadingMoreData ? (
                                    <span>Loading more products</span>
                                ) : (
                                    <span>Load more products</span>
                                )}
                            </SecButton>
                        </div>
                    )}

                    {/* ----------Display ad------------- */}

                    {/* ----------Blog s ---------------- */}
                    <div className="my-10 flex justify-between">
                        <div>
                            <Title className={""}>RESOURCES</Title>
                            <Line />
                        </div>

                        <Link
                            href={"/blog"}
                            className="hover:text-orange-500 hidden lg:flex lg:flex-col"
                        >
                            <Title className={""}>VIEW ALL</Title>
                            <Line />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-gray-400 my-10">
                        {blogs?.map((item) => (
                            <BlogPost key={item.id} item={item} admin={false} />
                        ))}
                    </div>

                    <MultiAd />
                </InnerContainer>
            </div>
        </AppLayout>
    );
}
