import Container from "@/Components/container";
import ProductsMap from "@/Components/products-map";
import Title from "@/Components/title";
import AppLayout from "@/Layouts/AppLayout";
import { Head, usePage } from "@inertiajs/react";
import React, { useContext, useEffect, useState } from "react";
import qs from "qs";
import SecButton from "@/Components/sec-button";
import toast, { Toaster } from "react-hot-toast";
import { AppContext } from "@/Context/app-context";

export default function Search() {
    const title = `Search Results - Shop custom sports jerseys at Cyclish`;
    const description =
        "Shop at Cyclish for top-quality, personalized football jerseys in Nairobi, Mombasa, Kisumu, Kenya. Buy anime football jerseys at the best jersey shop in Kenya and Africa. Fast delivery. We have cotton custom anime jerseys that will suit your style. The best jersey store in Nairobi, Kenya";

    const { products, params } = usePage().props;

    const {
        filterResults,
        setFilterResults,
        setSelectedMaterials,
        setSelectedSort,
        setSelectedColors,
        setSelectedTeams,
        setSearchTerm,
    } = useContext(AppContext);
    const [loadedProducts, setLoadedProducts] = useState([]);
    const [loadingMoreData, setLoadingMoreData] = useState(false);
    let [page, setPage] = useState(1);
    let [limit, setLimit] = useState(20);
    let [endReached, setEndReached] = useState(false);

    useEffect(() => {
        if (filterResults.length > 0) {
            // If filtering results exist, use them
            setLoadedProducts(filterResults);
        } else if (products && products.data) {
            // If products exist from backend (shared link or fresh page)
            setLoadedProducts(products.data);
        } else {
            // No products
            setLoadedProducts([]);
        }
    }, [filterResults, products]);

    useEffect(() => {
        if (params) {
            if (params.color && params.color.length > 0) {
                setSelectedColors(params.color);
            }

            if (params.material && params.material.length > 0) {
                setSelectedMaterials(params.material);
            }

            if (params.searchTerm) {
                setSearchTerm(params.searchTerm);
            }

            if (params.sort_by) {
                setSelectedSort(params.sort_by);
            }

            if (params.team && params.team.length > 0) {
                setSelectedTeams(params.team);
            }
        }
    }, []);

    async function loadMoreProducts() {
        if (endReached || loadingMoreData) return;

        setLoadingMoreData(true);

        const nextPage = page + 1;

        try {
            const query = qs.stringify(
                {
                    searchTerm: params.searchTerm,
                    team: params.team,
                    material: params.material,
                    sort_by: params.sort_by,
                    limit,
                    page: nextPage,
                },
                { arrayFormat: "repeat" }
            );
            const response = await axios.get(`/api/product?${query}`);

            if (response.data.status === "Success") {
                const newProducts = response.data.data.data;
                const currentPage = response.data.data.current_page;
                const lastPage = response.data.data.last_page;

                setLoadedProducts((prevData) => [...prevData, ...newProducts]);
                setFilterResults((prevData) => [...prevData, ...newProducts]);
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
                    <title>{title}</title>
                    <meta name="description" content={description} />
                    <meta property="og:title" content={title} />
                    <meta property="og:description" content={description} />
                    <meta
                        property="og:url"
                        content={"https://cyclish.co.ke/search"}
                    />
                    <meta
                        property="og:image"
                        content="/new-custom-kenya-jersey-material.png"
                    />
                </Head>

                <Toaster />

                <ProductsMap className={"mt-10"} products={loadedProducts} />

                {loadedProducts.length < 1 ? (
                    <p className="font-bold text-center mb-10">
                        No products found. Check your filter options
                    </p>
                ) : endReached || loadedProducts.length < limit ? (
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
