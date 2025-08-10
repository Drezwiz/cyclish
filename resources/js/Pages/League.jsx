import Container from "@/Components/container";
import Line from "@/Components/line";
import ProductsMap from "@/Components/products-map";
import SecButton from "@/Components/sec-button";
import TeamsMap from "@/Components/teams-map";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head, usePage } from "@inertiajs/react";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function Page({}) {
    const { league, products, teams } = usePage().props;
    const [loadedProducts, setLoadedProducts] = useState(products.data);
    const [loadingMoreData, setLoadingMoreData] = useState(false);
    let [page, setPage] = useState(1);
    let [limit, setLimit] = useState(20);
    let [endReached, setEndReached] = useState(false);

    const { setActivePath } = useContext(AppContext);
    useEffect(() => {
        setActivePath(window.location.href);
    }, []);

    async function loadMoreProducts() {
        if (endReached || loadingMoreData) return;

        setLoadingMoreData(true);

        const nextPage = page + 1;

        const url = `/api/product?limit=${limit}&page=${nextPage}&league=${league.id}`;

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
            setLoadingMoreData(false);
        } finally {
            setLoadingMoreData(false);
        }
    }

    return (
        <AppLayout>
            <Container>
                <Head>
                    <title>{`${league.name} - Custom Football Jerseys`}</title>
                    <meta name="description" content={league.description} />

                    <meta
                        property="og:title"
                        content={`${league.name} - Custom Football Jerseys`}
                    />
                    <meta
                        property="og:description"
                        content={`${league.description} - Custom Football Jerseys`}
                    />
                    <meta
                        property="og:url"
                        content={`https://staging.cyclish.co.ke/league/${league.slug}`}
                    />
                    <meta
                        property="og:image"
                        content={league.image || "/custom-jerseys-og-image.png"}
                    />
                </Head>
                <Toaster />

                <Title>{league.name}</Title>
                <Line />

                <TeamsMap teams={teams} />

                <ProductsMap className={"mt-10"} products={loadedProducts} />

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
            </Container>
        </AppLayout>
    );
}
