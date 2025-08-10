import GiveawayCard from "@/Components/Giveaway/GiveawayCard";
import { AppContext } from "@/Context/app-context";
import GiveawayLayout from "@/Layouts/GiveawayLayout";
import { Head, usePage } from "@inertiajs/react";
import React, { useContext, useEffect, useState } from "react";

export default function Giveaway() {
    const { activePath, setActivePath } = useContext(AppContext);
    const { giveaways } = usePage().props;
    const [giveawayInfo, setGiveawayInfo] = useState(true);

    useEffect(() => {
        setActivePath(window.location.href);
    }, []);

    const title = `Giveaway - Cyclish || Shop custom anime jerseys in Nairobi, Kenya`;
    const description =
        "Shop at Cyclish for top-quality, personalized football jerseys in Nairobi, Mombasa, Kisumu, Kenya. Buy anime football jerseys at the best jersey shop in Kenya and Africa. Fast delivery. We have cotton custom anime jerseys that will suit your style. The best jersey store in Nairobi, Kenya";

    return (
        <GiveawayLayout>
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

            <div className={""}>
                {giveawayInfo && (
                    <div
                        id="alert-additional-content-1"
                        className="p-4 mb-4 text-blue-800 border border-blue-300 rounded-lg bg-blue-50 dark:bg-gray-800 dark:text-blue-400 dark:border-blue-800"
                        role="alert"
                    >
                        <div className="flex items-center">
                            <svg
                                className="flex-shrink-0 w-4 h-4 me-2"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                            </svg>
                            <span className="sr-only">Info</span>
                            <h3 className="text-lg font-medium">How to win</h3>
                            <button
                                onClick={() => setGiveawayInfo(false)}
                                type="button"
                                className="ms-auto -mx-1.5 -my-1.5 bg-blue-50 text-blue-500 rounded-lg focus:ring-2 focus:ring-blue-400 p-1.5 hover:bg-blue-200 inline-flex items-center justify-center h-8 w-8 dark:bg-gray-800 dark:text-blue-400 dark:hover:bg-gray-700"
                                data-dismiss-target="#alert-1"
                                aria-label="Close"
                            >
                                <span className="sr-only">Close</span>
                                <svg
                                    className="w-3 h-3"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 14 14"
                                >
                                    <path
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                                    />
                                </svg>
                            </button>
                        </div>
                        <div className="mt-2 mb-4 text-[12px]">
                            First user to get a correct score prediction, win{" "}
                            <span className="text-[#FF7A00] font-bold">
                                A FREE JERSEY
                            </span>
                            . All bets are{" "}
                            <span className="text-[#FF7A00] font-bold">
                                FREE
                            </span>
                        </div>
                    </div>
                )}

                <div className="flex flex-col gap-4">
                    {giveaways?.map((item) => (
                        <GiveawayCard
                            href={`/giveaway/${item.slug}`}
                            key={item.id}
                            item={item}
                        />
                    ))}
                </div>
            </div>
        </GiveawayLayout>
    );
}
