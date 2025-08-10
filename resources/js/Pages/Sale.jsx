import Container from "@/Components/container";
import Line from "@/Components/line";
import PrimaryButton from "@/Components/primary-button";
import ProductsMap from "@/Components/products-map";
import SecButton from "@/Components/sec-button";
import TeamsMap from "@/Components/teams-map";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head, usePage } from "@inertiajs/react";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function Sale({}) {
    const { products, event } = usePage().props;
    const [loadedProducts, setLoadedProducts] = useState(products.data);
    const [loadingMoreData, setLoadingMoreData] = useState(false);
    let [page, setPage] = useState(1);
    let [limit, setLimit] = useState(20);
    let [endReached, setEndReached] = useState(false);

    const { activePath, setActivePath } = useContext(AppContext);
    useEffect(() => {
        setActivePath(window.location.href);
    }, []);

    async function loadMoreProducts() {
        if (endReached || loadingMoreData) return;

        setLoadingMoreData(true);

        const nextPage = page + 1;

        const url = `/api/product?limit=${limit}&page=${nextPage}&discounted=true`;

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
    return (
        <AppLayout>
            <Container>
                <Head>
                    <title>{event?.title}</title>
                    <meta name="description" content={event?.description} />
                    <meta property="og:title" content={event?.title} />
                    <meta
                        property="og:description"
                        content={event?.description}
                    />
                    <meta property="og:url" content={activePath} />
                    <meta property="og:image" content={event?.image} />
                </Head>

                <Toaster />
                <Title>NEW SEASON SALE</Title>
                <Line />

                <ProductsMap className={"mt-10"} products={loadedProducts} />
                {loadedProducts.length == 0 ? (
                    <div className="flex flex-col items-center">
                        <img src="/too-late.gif" alt="Too Late For Sale gif" />
                        <p className="text-center">
                            Sale ended on <br />
                            <strong>30th Aug 2025</strong>
                        </p>
                    </div>
                ) : endReached || loadedProducts.length < limit ? (
                    <p className="font-bold text-center my-10">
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
