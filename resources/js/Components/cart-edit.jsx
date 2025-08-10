import PrimaryButton from "@/Components/primary-button";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import React, { useContext, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import secureLocalStorage from "react-secure-storage";
import PrimaryInput from "./primary-input";
import { Checkbox, Label } from "flowbite-react";

export default function CartEdit({
    product,
    setDiscount,
    setProcessedPromo,
    setCodeError,
    setCodeSuccess,
    getCart,
}) {
    const { cart, setCart, cartLength, setCartLength, setCartEdit } =
        useContext(AppContext);
    const [color, setColor] = useState(product.color);
    const [size, setSize] = useState(product.size);
    const [quantity, setQuantity] = useState(product.quantity);
    const [isExpanded, setIsExpanded] = useState(false);
    let maxLength = window.innerWidth <= 768 ? 500 : 10000;
    const [jersey_name, set_jersey_name] = useState({
        isset: product.jersey_name ? true : false,
        value: product.jersey_name,
    });
    const [jersey_number, set_jersey_number] = useState({
        isset: product.jersey_number ? true : false,
        value: product.jersey_number,
    });

    const truncatedText =
        isExpanded || product?.product?.description.length < maxLength
            ? product?.product?.description
            : product?.product?.description.substring(0, maxLength) + "...";

    async function selectColor(selected) {
        setColor(selected);
    }

    async function selectSize(selected) {
        setSize(selected);
    }

    async function update(action) {
        if (action === "remove") {
            let newCartItems = cart.filter((cartItem) => cartItem !== product);
            setCart(newCartItems);

            let existingCart = secureLocalStorage.getItem("cart");

            if (existingCart) {
                existingCart = existingCart;
                let newCartItems = cart.filter(
                    (cartItem) => cartItem !== product
                );
                secureLocalStorage.setItem("cart", newCartItems);
            }

            const num = product.quantity;
            const newLength = cartLength - num;
            setCartLength(newLength);
            secureLocalStorage.setItem("cartLength", newLength);

            setCartEdit(false);
            getCart();
        } else {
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
                setDiscount(0);
                setProcessedPromo(false);
                setCodeError("");
                setCodeSuccess("");

                const existing = cart.find(
                    (item) =>
                        item.id === product.id &&
                        item.product.id === product.product.id &&
                        item.color == color &&
                        item.size == size
                );

                if (existing) {
                    const updatedCart = cart.map((item) => {
                        if (
                            item.id === product.id &&
                            item.product.id === product.product.id &&
                            item.color === color &&
                            item.size === size
                        ) {
                            const newQuantity =
                                item.quantity - product.quantity + quantity;
                            item.quantity = parseInt(newQuantity);
                            item.jersey_name = jersey_name.isset
                                ? jersey_name.value
                                : "";
                            item.jersey_number = jersey_number.isset
                                ? jersey_number.value
                                : "";

                            let price = item.product.price;
                            if (item.product.discounted) {
                                price = item.product.sale_price;
                            }
                            if (jersey_name.value) {
                                price = parseInt(price) + 350;
                            }
                            item.total = newQuantity * price;
                        }
                        return item;
                    });

                    setCart(updatedCart);
                    secureLocalStorage.setItem("cart", updatedCart);

                    const cartLen = updatedCart.reduce((acc, b) => {
                        return acc + b.quantity;
                    }, 0);
                    setCartLength(cartLen);
                    secureLocalStorage.setItem("cartLength", cartLen);
                } else {
                    const updatedCart = cart.map((item) => {
                        if (item.id === product.id) {
                            item.quantity = parseInt(quantity);
                            item.size = size;
                            item.color = color;
                            item.jersey_name = jersey_name.isset
                                ? jersey_name.value
                                : "";
                            item.jersey_number = jersey_number.isset
                                ? jersey_number.value
                                : "";

                            let price = item.product.price;
                            if (item.product.discounted) {
                                price = item.product.sale_price;
                            }
                            if (jersey_name.value) {
                                price = parseInt(price) + 350;
                            }
                            item.total = quantity * price;
                        }
                        return item;
                    });

                    setCart(updatedCart);
                    secureLocalStorage.setItem("cart", updatedCart);

                    const cartLen = updatedCart.reduce((acc, b) => {
                        return acc + b.quantity;
                    }, 0);
                    setCartLength(cartLen);
                    secureLocalStorage.setItem("cartLength", cartLen);
                }

                setCartEdit(false);
                getCart();
            }
        }
    }

    return (
        <div className="fixed left-0 right-0 top-0 z-50 flex items-center justify-center w-full bg-[rgba(0,0,0,0.9)] md:inset-0 h-screen">
            <div className="w-[90%] max-h-[90%] bg-gray-100 rounded-lg p-6 gap-4 overflow-auto">
                <Toaster />

                <div className="flex flex-col lg:flex-row justify-between gap-10 relative">
                    <img
                        src={JSON.parse(product.product.images)[0]}
                        alt={`${product.product.name} - Custom Football Jerseys`}
                        className="w-full lg:w-[50%] object-cover"
                    />

                    <svg
                        onClick={() => setCartEdit(false)}
                        viewBox="0 0 512 512"
                        fill="currentColor"
                        className="w-[80px] cursor-pointer text-red-300 hover:text-red-500 lg:hidden absolute right-0"
                    >
                        <path
                            fill="none"
                            stroke="currentColor"
                            strokeMiterlimit={10}
                            strokeWidth={32}
                            d="M448 256c0-106-86-192-192-192S64 150 64 256s86 192 192 192 192-86 192-192z"
                        />
                        <path
                            fill="none"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={32}
                            d="M320 320L192 192M192 320l128-128"
                        />
                    </svg>

                    <div>
                        <div className="flex justify-between gap-10">
                            <Title className={""}>{product.product.name}</Title>

                            <svg
                                onClick={() => setCartEdit(false)}
                                viewBox="0 0 512 512"
                                fill="currentColor"
                                className="w-[80px] cursor-pointer text-red-300 hover:text-red-500 hidden lg:block"
                            >
                                <path
                                    fill="none"
                                    stroke="currentColor"
                                    strokeMiterlimit={10}
                                    strokeWidth={32}
                                    d="M448 256c0-106-86-192-192-192S64 150 64 256s86 192 192 192 192-86 192-192z"
                                />
                                <path
                                    fill="none"
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={32}
                                    d="M320 320L192 192M192 320l128-128"
                                />
                            </svg>
                        </div>

                        <h2
                            className={`text-[30px] lg:text-[40px] mt-2 lg:mt-4 ${
                                product.product.discounted
                                    ? "line-through text-red-400"
                                    : "font-black text-myBlue"
                            } `}
                        >
                            KSH. {product.product.price}
                        </h2>

                        {product.product.discounted && (
                            <h2 className="font-black text-[30px] lg:text-[40px] mt-2 lg:mt-4">
                                KSH. {product.product.salePrice}{" "}
                                <span className="text-green-500">
                                    ({product.product.salePercentage}% OFF)
                                </span>
                            </h2>
                        )}

                        {/* <p className="mt-4 text-gray-500">{product.product.description}</p> */}

                        <div className={`ck-content mt-4 text-gray-500`}>
                            <p
                                dangerouslySetInnerHTML={{
                                    __html: truncatedText,
                                }}
                            />
                            {product?.product?.description.length >
                                maxLength && (
                                <button
                                    className="text-blue-400 font-bold"
                                    onClick={() => setIsExpanded(!isExpanded)}
                                >
                                    {isExpanded ? "Read Less" : "Read More"}
                                </button>
                            )}
                        </div>

                        {/* <p className="text-gray-500 font-bold mt-4 mb-2">
                            Color
                        </p>
                        <div className="flex gap-2">
                            {JSON.parse(product.product.colors).map((item) => (
                                <button
                                    aria-label="Product Colors"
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
                                            ? "border-[2px] border-red-500 rounded-sm"
                                            : ""
                                    }`}
                                ></button>
                            ))}
                        </div> */}

                        <p className="text-gray-500 font-bold mt-4">Size</p>
                        <a
                            href="/custom-jerseys-kenya-dimensions-chart.jpg"
                            className="flex gap-2 text-blue-500 items-center mb-2"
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
                            {JSON.parse(product.product.sizes).map((item) => (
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
                            Quantity
                        </p>
                        <input
                            type="number"
                            value={quantity}
                            className="w-[80px] h-[50px] bg-gray-50 rounded-lg px-4"
                            onChange={(e) =>
                                setQuantity(parseInt(e.target.value))
                            }
                            min={1}
                        />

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
                            ~NB: There's an extra <strong>Ksh. 350</strong> for
                            both name and number~
                        </p>

                        <div className="flex gap-4">
                            <button
                                onClick={() => update("remove")}
                                className="border-2 w-full hover:font-bold transition-font rounded-[10px] border-red-500 text-red-500 hover:bg-white bg-transparent"
                            >
                                REMOVE
                            </button>

                            <PrimaryButton onClick={() => update("update")}>
                                UPDATE ITEM
                            </PrimaryButton>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
