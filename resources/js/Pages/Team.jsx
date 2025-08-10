import Container from "@/Components/container";
import Line from "@/Components/line";
import ProductsMap from "@/Components/products-map";
import SecButton from "@/Components/sec-button";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head, usePage } from "@inertiajs/react";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function Page({}) {
    const { team, products } = usePage().props;
    const { setActivePath } = useContext(AppContext);
    const [loadedProducts, setLoadedProducts] = useState(products.data);
    const [loadingMoreData, setLoadingMoreData] = useState(false);
    let [page, setPage] = useState(1);
    let [limit, setLimit] = useState(20);
    let [endReached, setEndReached] = useState(false);

    useEffect(() => {
        setActivePath(window.location.href);
    }, []);

    async function loadMoreProducts() {
        if (endReached || loadingMoreData) return;

        setLoadingMoreData(true);

        const nextPage = page + 1;

        const url = `/api/product?limit=${limit}&page=${nextPage}&team=${team.id}`;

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
                    <title>{`${team.name} - Custom Football Jerseys`}</title>
                    <meta name="description" content={team.description} />

                    <meta
                        property="og:title"
                        content={`${team.name} - Custom Football Jerseys`}
                    />
                    <meta
                        property="og:description"
                        content={`${team.description} - Custom Football Jerseys`}
                    />
                    <meta
                        property="og:url"
                        content={`https://staging.cyclish.co.ke/team/${team.slug}`}
                    />
                    <meta
                        property="og:image"
                        content={team.image || "/custom-jerseys-og-image.png"}
                    />
                </Head>

                <Title>{team.name}</Title>
                <Line />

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
