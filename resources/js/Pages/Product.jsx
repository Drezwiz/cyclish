import Container from "@/Components/container";
import PrimaryButton from "@/Components/primary-button";
import ProductsMap from "@/Components/products-map";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head, router, usePage } from "@inertiajs/react";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import secureLocalStorage from "react-secure-storage";
import { Checkbox, Label } from "flowbite-react";
import RequiredSign from "@/Components/required-sign";
import PrimaryInput from "@/Components/primary-input";
import moment from "moment";

export default function Product({}) {
    const {
        cart,
        setCart,
        cartLength,
        setCartLength,
        setActivePath,
        setIsProductPath,
    } = useContext(AppContext);
    const { product, relatedProducts } = usePage().props;
    const [color, setColor] = useState(JSON.parse(product.colors)[0]);
    const [size, setSize] = useState("");
    const [isExpanded, setIsExpanded] = useState(false);
    let [maxLength, setMaxLength] = useState(500);
    const [jersey_name, set_jersey_name] = useState({
        isset: false,
        value: "",
    });
    const [jersey_number, set_jersey_number] = useState({
        isset: false,
        value: "",
    });

    useEffect(() => {
        setActivePath(window.location.href);
        setIsProductPath(true);

        if (window.innerWidth <= 768) {
            setMaxLength(500);
        } else {
            setMaxLength(1000);
        }

        return () => {
            setIsProductPath(false);
        };
    }, []);

    const truncatedText =
        isExpanded || product?.description.length < maxLength
            ? product?.description
            : product?.description.substring(0, maxLength) + "...";

    async function selectColor(selected) {
        setColor(selected);
    }

    async function selectSize(selected) {
        setSize(selected);
    }

    async function addToCart(action) {
        if (!color) {
            toast.error("Please select color first");
        } else if (!size) {
            toast.error("Please select size first");
        } else if (jersey_name.isset && !jersey_name.value) {
            toast.error("Please add Jersey Name or uncheck it");
        } else if (jersey_number.isset && !jersey_number.value) {
            toast.error("Please add Jersey Number");
        } else if (jersey_name.value && !jersey_number.value) {
            toast.error("Please add Jersey Number");
        } else if (!jersey_name.value && jersey_number.value) {
            toast.error("Please add Jersey Number");
        } else {
            const existing = cart.find(
                (item) =>
                    item.product.id === product.id &&
                    item.color === color &&
                    item.size === size &&
                    item.jersey_name === jersey_name.value &&
                    item.jersey_number === jersey_number.value
            );
            setCartLength(cartLength + 1);
            secureLocalStorage.setItem("cartLength", cartLength + 1);
            if (existing) {
                const updatedCart = cart.map((item) => {
                    if (
                        item.product.id === product.id &&
                        item.color === color &&
                        item.size === size &&
                        item.jersey_name === jersey_name.value &&
                        item.jersey_number === jersey_number.value
                    ) {
                        item.quantity += 1;

                        let price = item.product.price;
                        if (item.product.discounted) {
                            price = item.product.sale_price;
                        }
                        if (jersey_name.isset) {
                            price = parseInt(price) + 350;
                        }

                        item.total = item.quantity * price;
                    }
                    return item;
                });

                setCart(updatedCart);
                secureLocalStorage.setItem("cart", updatedCart);

                if (action === "buy") {
                    router.visit("/cart");
                }
            } else {
                let price = product.price;
                if (product.discounted) {
                    price = product.sale_price;
                }
                if (jersey_name.isset) {
                    price = parseInt(price) + 350;
                }
                const newCartItem = {
                    id: Math.floor(100000 + Math.random() * 900000).toString(),
                    product,
                    quantity: 1,
                    total: parseInt(price) * 1,
                    color,
                    size,
                    jersey_name:
                        jersey_name.isset && jersey_name.value
                            ? jersey_name.value
                            : "",
                    jersey_number:
                        jersey_number.isset && jersey_number.value
                            ? jersey_number.value
                            : "",
                };

                setCart([...cart, newCartItem]);

                let existingCart = secureLocalStorage.getItem("cart");
                if (existingCart) {
                    existingCart = existingCart;
                    let newCart = [...existingCart, newCartItem];
                    secureLocalStorage.setItem("cart", newCart);
                } else {
                    const newCart = [newCartItem];
                    secureLocalStorage.setItem("cart", newCart);
                }

                if (action === "buy") {
                    router.visit("/cart");
                }
            }
        }
    }

    function getDeliveryDate() {
        const today = new Date();
        const material = JSON.parse(product.materials)[0];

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
        <AppLayout>
            <Container>
                <Head>
                    <title>{`${product.name} - Custom Football Jerseys`}</title>
                    <meta
                        name="description"
                        content={product.short_description}
                    />

                    <meta
                        property="og:title"
                        content={`${product.name} - Custom Football Jerseys`}
                    />
                    <meta
                        property="og:description"
                        content={`${product.short_description} - Custom Football Jerseys`}
                    />
                    <meta
                        property="og:url"
                        content={`https://staging.cyclish.co.ke/jersey/${product.slug}`}
                    />
                    <meta
                        property="og:image"
                        content={JSON.parse(product.images)[0]}
                    />
                </Head>

                <Toaster />

                {product.status == 1 ? (
                    <>
                        <div className="flex flex-col lg:flex-row justify-between gap-10">
                            <div className="w-full lg:w-1/2 ">
                                <img
                                    src={JSON.parse(product.images)[0]}
                                    alt={`${product.name} - Custom Football Jerseys Nairobi Kenya`}
                                    className="object-contain w-full"
                                />
                            </div>

                            <div className="w-full lg:w-1/2">
                                <Title className={""}>{product.name}</Title>

                                <span className="bg-green-100 w-fit my-2 text-green-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-full dark:bg-green-900 dark:text-green-300">
                                    {JSON.parse(product.materials)}
                                </span>

                                {product.show_count == 1 && (
                                    <p
                                        className={`mb-2 text-[12px] ${
                                            product.count_in_stock < 3
                                                ? "text-red-500"
                                                : "text-green-500"
                                        }`}
                                    >
                                        {product.count_in_stock} left in stock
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

                                <h2
                                    className={`text-[30px] lg:text-[40px] mt-2 lg:mt-4 ${
                                        product.discounted == true
                                            ? "line-through text-red-400"
                                            : "font-black text-myBlue"
                                    } `}
                                >
                                    KSH. {product.price}
                                </h2>

                                {product.discounted == true && (
                                    <h2 className="font-black text-[30px] lg:text-[40px] mt-2 lg:mt-4">
                                        KSH. {product.sale_price}{" "}
                                        <span className="text-orange-300 font-normal text-[14px] p-[2px]">
                                            -{" "}
                                            {parseInt(product.sale_percentage)}%
                                        </span>
                                    </h2>
                                )}

                                <div
                                    className={`ck-content mt-4 text-gray-500`}
                                >
                                    <p
                                        dangerouslySetInnerHTML={{
                                            __html: truncatedText,
                                        }}
                                    />
                                    {product?.description.length >
                                        maxLength && (
                                        <button
                                            className="text-blue-400 font-bold"
                                            onClick={() =>
                                                setIsExpanded(!isExpanded)
                                            }
                                        >
                                            {isExpanded
                                                ? "Read Less"
                                                : "Read More"}
                                        </button>
                                    )}
                                </div>

                                {/* <p className="text-gray-500 font-bold mt-4 mb-2">
                                    Color <RequiredSign />
                                </p>
                                <div className="flex gap-2">
                                    {JSON.parse(product.colors).map((item) => (
                                        <button
                                            aria-label="Product Color"
                                            onClick={() => selectColor(item)}
                                            key={item}
                                            className={`w-[50px] h-[50px] cursor-pointer hover:scale-[1.05] transition-transform duration-300 hover:rounded-sm hover:border-[2px] hover:border-blue-500 
                                        ${
                                            item === "Black"
                                                ? "bg-black"
                                                : item === "White"
                                                ? "bg-gray-100"
                                                : item === "Cream"
                                                ? "bg-[#FFFDD0]"
                                                : item === "Beige"
                                                ? "bg-[#F5F5DC]"
                                                : ""
                                        } ${
                                                item === color
                                                    ? "border-[2px] border-blue-500 rounded-sm"
                                                    : ""
                                            }`}
                                        ></button>
                                    ))}
                                </div> */}

                                <p className="text-gray-500 font-bold mt-4 ">
                                    Size <RequiredSign />
                                </p>
                                <a
                                    href="/custom-jerseys-kenya-dimensions-chart.jpg"
                                    className="flex gap-2 text-blue-500 items-center mb-4"
                                >
                                    Find your size | Measurement guide{" "}
                                    <svg
                                        viewBox="0 0 512 512"
                                        fill="currentColor"
                                        height="1em"
                                        width="1em"
                                    >
                                        <path
                                            fill="none"
                                            stroke="currentColor"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={32}
                                            d="M384 224v184a40 40 0 01-40 40H104a40 40 0 01-40-40V168a40 40 0 0140-40h167.48M336 64h112v112M224 288L440 72"
                                        />
                                    </svg>
                                </a>
                                <div className="flex gap-2">
                                    {JSON.parse(product.sizes).map((item) => (
                                        <button
                                            onClick={() => selectSize(item)}
                                            key={item}
                                            className={`w-[50px] h-[50px] cursor-pointer border-[1px] border-gray-500 flex items-center justify-center hover:scale-[1.05] transition-transform duration-300 hover:rounded-sm hover:border-[2px] hover:border-blue-500 ${
                                                item === size
                                                    ? "border-[2px] border-red-500 rounded-sm"
                                                    : ""
                                            }`}
                                        >
                                            {item}
                                        </button>
                                    ))}
                                </div>

                                <p className="text-gray-500 font-bold mt-4 mb-2">
                                    Material <RequiredSign />
                                </p>

                                <div className="flex items-center gap-2">
                                    {JSON.parse(product.materials).map(
                                        (item) => (
                                            <div
                                                key={item}
                                                className="flex items-center gap-2"
                                            >
                                                <Checkbox
                                                    id={item}
                                                    defaultChecked
                                                    disabled={true}
                                                />
                                                <Label
                                                    htmlFor={item.id}
                                                    className="flex"
                                                >
                                                    {item}
                                                </Label>
                                            </div>
                                        )
                                    )}
                                </div>

                                <p className="text-gray-500 font-bold mt-4 mb-2">
                                    Back print
                                </p>

                                <div
                                    key={"jersey_name"}
                                    className="flex items-center gap-2 mt-4"
                                    onClick={() =>
                                        set_jersey_name({
                                            ...jersey_name,
                                            isset: !jersey_name.isset,
                                        })
                                    }
                                >
                                    <Checkbox
                                        id={"jersey_name"}
                                        value={jersey_name.isset}
                                        checked={jersey_name.isset}
                                        onChange={() =>
                                            set_jersey_name({
                                                ...jersey_name,
                                                isset: !jersey_name.isset,
                                            })
                                        }
                                    />
                                    <Label
                                        htmlFor={"jersey_name"}
                                        className="flex"
                                        onClick={() =>
                                            set_jersey_name({
                                                ...jersey_name,
                                                isset: !jersey_name.isset,
                                            })
                                        }
                                    >
                                        Add Jersey Name (Optional)
                                    </Label>
                                </div>
                                {jersey_name.isset && (
                                    <PrimaryInput
                                        maxLength={15}
                                        className="mt-2"
                                        placeholder="e.g John"
                                        value={jersey_name.value}
                                        onChange={(e) =>
                                            set_jersey_name({
                                                ...jersey_name,
                                                value: e.target.value,
                                            })
                                        }
                                    />
                                )}

                                <div
                                    key={"jersey_number"}
                                    className="flex items-center gap-2 mt-4"
                                    onClick={() =>
                                        set_jersey_number({
                                            ...jersey_number,
                                            isset: !jersey_number.isset,
                                        })
                                    }
                                >
                                    <Checkbox
                                        id={"jersey_number"}
                                        value={jersey_number.isset}
                                        checked={jersey_number.isset}
                                        onChange={() =>
                                            set_jersey_number({
                                                ...jersey_number,
                                                isset: !jersey_number.isset,
                                            })
                                        }
                                    />
                                    <Label
                                        htmlFor={"jersey_number"}
                                        className="flex"
                                        onClick={() =>
                                            set_jersey_number({
                                                ...jersey_number,
                                                isset: !jersey_number.isset,
                                            })
                                        }
                                    >
                                        Add Jersey Number (Optional)
                                    </Label>
                                </div>
                                {jersey_number.isset && (
                                    <PrimaryInput
                                        maxLength={2}
                                        className="mt-2"
                                        placeholder="e.g 11"
                                        value={jersey_number.value}
                                        onChange={(e) =>
                                            set_jersey_number({
                                                ...jersey_number,
                                                value: e.target.value,
                                            })
                                        }
                                    />
                                )}
                                <p className="text-gray-500 text-[12px] italic font-bold mt-4 mb-2">
                                    ~NB: There's an extra{" "}
                                    <strong>Ksh. 350</strong> for both name and
                                    number~
                                </p>

                                <div className="flex gap-4 mt-4">
                                    <button
                                        onClick={() => addToCart("buy")}
                                        className="border-2 w-full hover:font-bold transition-font rounded-[10px] border-[#3D5A98] text-blue-900 hover:bg-white bg-transparent"
                                    >
                                        BUY NOW
                                    </button>

                                    <PrimaryButton
                                        onClick={() => addToCart("add")}
                                    >
                                        ADD TO CART
                                    </PrimaryButton>
                                </div>
                            </div>
                        </div>

                        <hr className="mt-10 lg:mt-20" />
                    </>
                ) : (
                    <div className="flex items-center justify-center">
                        <img src="/404.svg" alt="Page not found" />
                    </div>
                )}

                <div className="mt-10 lg:mt-20">
                    <h4 className={"font-bold text-[20px]"}>
                        RELATED PRODUCTS
                    </h4>

                    <ProductsMap
                        products={relatedProducts.data}
                        className={"mb-20 mt-10"}
                    />
                </div>
            </Container>
        </AppLayout>
    );
}
