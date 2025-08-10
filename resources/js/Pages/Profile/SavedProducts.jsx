import Line from "@/Components/line";
import LoadingData from "@/Components/loading-data";
import ProductsMap from "@/Components/products-map";
import ProfileContainer from "@/Components/profile-container";
import SecButton from "@/Components/sec-button";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head, router, usePage } from "@inertiajs/react";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function SavedProducts({}) {
    const { userData, activePath, setActivePath } = useContext(AppContext);
    const { auth, saves } = usePage().props;

    const [products, setProducts] = useState(saves || []);
    const [loadingData, setLoadingData] = useState(false);

    const title = `Saved Products - Cyclish`;
    const description = `Have a look at your saved products ant cyclish.co.ke, the home of customized anime and graphical football jerseys in Nairobi Kenya and the whole of Africa at only KSH. 1850`;

    useEffect(() => {
        setActivePath(window.location.href);
    }, []);

    async function getSavedProducts() {
        try {
            const url = `/api/product/get-saved/${auth.user.id}`;
            const headers = {
                "auth-token": userData?.token,
            };
            const response = await axios.get(url, { headers });

            if (response.data.status == "Success") {
                setProducts(response.data.data);
            } else {
                toast.error(response.data.message);
            }
            setLoadingData(false);
        } catch (error) {
            setLoadingData(false);

            toast.error("An error occured while getting saved products");
        }
    }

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

                <div className="">
                    <h4 className={"font-black mb-4"}>SAVED PRODUCTS</h4>
                </div>

                {products.length > 0 ? (
                    <ProductsMap
                        opt2={true}
                        products={products}
                        className={"mb-10"}
                        activePath={activePath}
                        savedOpt={true}
                        getSavedProducts={getSavedProducts}
                    />
                ) : (
                    <div className="flex items-center flex-col">
                        <img
                            src={"/custom-jerseys-kenya-no-saved-data.svg"}
                            className="w-full lg:w-1/2 h-[500px] "
                            alt="Cyclish User saved products"
                        />
                        <h2 className="text-center lg:w-1/2 lg:mt-10">
                            You have no saved products. Browse more products and
                            find what you like
                        </h2>
                        <SecButton
                            onClick={() => router.visit("/")}
                            className="w-full md:w-1/2 lg:w-1/2 flex items-center justify-center gap-2 mt-10"
                        >
                            Explore Products
                        </SecButton>
                    </div>
                )}

                {/* 
      <div className="mt-10">
        <h4 className={"font-bold text-[20px]"}>DISCOVER PRODUCTS</h4>
        <Line />

        <ProductsMap
          products={otherProducts}
          className={"mb-10"}
          activePath={activePath}
          savedOpt={true}
          getSavedProducts={getSavedProducts}
        />
      </div> */}
            </ProfileContainer>
        </AppLayout>
    );
}
