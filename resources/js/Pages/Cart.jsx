import CartEdit from "@/Components/cart-edit";
import CartItem from "@/Components/cart-item";
import Container from "@/Components/container";
import LoadingData from "@/Components/loading-data";
import PaymentModal from "@/Components/payment-modal";
import PickupMtaaniLocationsModal from "@/Components/PickupMtaaniLocationsModal";
import PrimaryButton from "@/Components/primary-button";
import RefundModal from "@/Components/refund-modal";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head, router, usePage } from "@inertiajs/react";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import secureLocalStorage from "react-secure-storage";

export default function Cart() {
    const {
        paymentModal,
        setPaymentModal,
        cart,
        setCart,
        cartLength,
        setCartLength,
        cartEdit,
        setCartEdit,
        userData,
        setNextRoute,
        setActivePath,
        locationsModal,
        total,
        setTotal,
        selectedLocation,
        selectedAgent,
        quantity,
        setQuantity,
    } = useContext(AppContext);
    const [phoneNumber, setPhoneNumber] = useState("");
    const [activeItem, setActiveItem] = useState(null);
    const [length, setLength] = useState(0);
    const [processing, setProcessing] = useState(false);
    const [loadingData, setLoadingData] = useState(false);
    const [coupon, setCoupon] = useState("");
    const [error, setError] = useState("");
    const [codeError, setCodeError] = useState("");
    const [codeSuccess, setCodeSuccess] = useState("");
    const [processingPromo, setProcessingPromo] = useState(false);
    const [processedPromo, setProcessedPromo] = useState(false);
    const [promoCode, setPromoCode] = useState(null);
    const [discount, setDiscount] = useState(0);
    const [accepted_refund_terms, set_accepted_refund_terms] = useState(false);
    const [refund_modal, set_refund_modal] = useState(false);
    const phoneNumberRegex = /^(\+254|0)[17]\d{8}$/;

    const { auth, access_token } = usePage().props;

    useEffect(() => {
        getCart();
        setLength(cart.length);
        setActivePath(window.location.href);
    }, []);

    async function getCart() {
        try {
            /**
             * Get cart totals from db
             * send entired cart to backend
             * get totals
             * send back data
             */
            if (cart.length > 0) {
                setLoadingData(true);
                let data = cart;
                const url = "/api/cart";
                const headers = {
                    Authorization: "Bearer " + access_token,
                };

                if (selectedLocation) {
                    data = [
                        ...data,
                        { delivery_location: selectedLocation.id },
                    ];
                }
                const response = await axios.post(url, data, {
                    withCredentials: true,
                    headers,
                });
                if (response.data.status == "Success") {
                    setCart(response.data.data.cart);
                    secureLocalStorage.setItem("cart", response.data.data.cart);

                    setTotal(response.data.data.total);
                    setQuantity(response.data.data.quantity);
                } else {
                    toast.error(response.data.message);
                }
                setLoadingData(false);
            }
        } catch (error) {
            setLoadingData(false);
            // window.location.reload();
        }
    }

    async function remove(item) {
        setDiscount(0);
        setProcessedPromo(false);
        setCodeError("");
        setCodeSuccess("");

        let newCartItems = cart.filter((cartItem) => cartItem !== item);
        setCart(newCartItems);

        let existingCart = secureLocalStorage.getItem("cart");

        if (existingCart) {
            existingCart = existingCart;
            let newCartItems = cart.filter((cartItem) => cartItem !== item);
            secureLocalStorage.setItem("cart", newCartItems);
        }

        const num = item.quantity;
        const newLength = cartLength - num;
        setCartLength(newLength);
        secureLocalStorage.setItem("cartLength", newLength);
    }

    async function edit(item) {
        setActiveItem(item);
        setCartEdit(true);
    }

    async function handlePay() {
        if (auth.user) {
            if (accepted_refund_terms) {
                setPaymentModal(true);
            } else {
                set_refund_modal(true);
            }
        } else {
            setNextRoute("/cart");
            secureLocalStorage.setItem("nextRoute", "/cart");
            router.visit("/login");
        }
    }

    async function makePayment(e) {
        try {
            e.preventDefault();
            setError("");

            if (!phoneNumber) {
                toast.error("Phone number is required");
            } else if (!phoneNumberRegex.test(phoneNumber)) {
                toast.error(
                    "Invalid phone number. Make sure phone number is in the format 07xxxxxxxx / 01xxxxxxxx / +2547xxxxxxxx / +2541xxxxxxxx"
                );
            } else {
                setProcessing(true);

                const orderData = cart.map((item) => {
                    return {
                        product: {
                            id: item.product.id,
                        },
                        amount: item.total,
                        quantity: item.quantity,
                        color: item.color,
                        size: item.size,
                        material: JSON.parse(item.product.materials),
                        jersey_name: item.jersey_name || "",
                        jersey_number: item.jersey_number || "",
                    };
                });

                const newPhoneNumber = phoneNumber.startsWith("+")
                    ? phoneNumber.substring(1)
                    : phoneNumber.startsWith("0")
                    ? "254" + phoneNumber.substring(1)
                    : phoneNumber;

                const data = {
                    phone_number: newPhoneNumber,
                    amount: total,
                    order: orderData,
                    shipping_address_id: await getShippingAddressID(),
                    coupon_id: promoCode ? promoCode.id : null,
                    user_id: auth.user.id,
                    has_extras: cart.some((item) => item.jersey_name),
                };

                const url = `/api/make-payment`;
                const headers = {
                    Authorization: "Bearer " + access_token,
                };

                const response = await axios.post(url, data, {
                    withCredentials: true,
                    headers,
                });
                setProcessing(false);

                if (response.data.status === "Success") {
                    router.visit(
                        "/profile/orders/" + response.data.data.order.id
                    );
                    toast.success(response.data.message);
                    setPaymentModal(false);
                    setPhoneNumber("");
                    setCart([]);
                    secureLocalStorage.setItem("cart", []);
                    setCartLength(0);
                    secureLocalStorage.setItem("cartLength", 0);
                } else {
                    setError(response.data.message);
                    toast.error(response.data.message);
                }
            }
        } catch (error) {
            console.log(error);
            setProcessing(false);
            if (error.status == 401) {
                //--take me to login page
                toast.error("Please log in again. Session expired");
                router.visit("/login");
            } else {
                toast.error("An error occured while processing payment");
                setError("An error occured while processing payment");

                await axios.post("/api/error-log", {
                    short_message: error.message,
                    user_id: auth?.user?.id || null,
                });
            }
        }
    }

    async function getShippingAddressID() {
        if (selectedLocation) {
            //hit save shiping address endpoint
            const headers = {
                Authorization: "Bearer " + access_token,
            };
            const res = await axios.post(
                "/api/save-shipping-address",
                {
                    user_id: auth.user.id,
                    pickup_mtaani_agent_id: selectedAgent.id,
                },
                { withCredentials: true, headers }
            );

            if (res.data.status == "Success") {
                const shipping_address_id = res.data.data.id;
                return shipping_address_id;
            } else {
                toast.error(res.data.message);
            }
        } else {
            return null;
        }
    }

    async function checkCoupon() {
        try {
            if (!processedPromo) {
                if (!coupon) {
                    toast.error("Promo code is required");
                    setCodeError("Promo code is required");
                } else {
                    setCodeError("");
                    setProcessingPromo(true);
                    const response = await axios.post(`/api/promo-code/check`, {
                        code: coupon,
                        amount: total,
                    });
                    if (response.data.status == "Success") {
                        setProcessedPromo(true);
                        toast.success(response.data.message);
                        setCodeSuccess(response.data.message);
                        setPromoCode(response.data.data.promoDetails);
                        setTotal(response.data.data.revisedAmount);
                        setDiscount(response.data.data.discount);
                    } else {
                        toast.error(response.data.message);
                        setCodeError(response.data.message);
                    }
                    setProcessingPromo(false);
                }
            } else {
                toast.error("Your order is already discounted");
                setCodeError("Your order is already discounted");
            }
        } catch (error) {
            setProcessingPromo(false);
            toast.error("An error occured while checking coupon");
            setCodeError("An error occured while checking coupon");
        }
    }

    function accept_refund_policy() {
        set_accepted_refund_terms(!accepted_refund_terms);
        set_refund_modal(false);
    }

    return (
        <AppLayout>
            <Container>
                <Head>
                    <title>Cart - Cyclish</title>
                    <meta
                        name="description"
                        content="Securely view and update your selections in the shopping cart at Custom Jerseys. Ready to checkout? We ensure a smooth, safe transaction process. Get closer to sporting your custom style!"
                    />

                    <meta
                        property="og:title"
                        content={`Cart - Custom Football Jerseys`}
                    />
                    <meta
                        property="og:description"
                        content={`Securely view and update your selections in the shopping cart at Custom Jerseys. Ready to checkout? We ensure a smooth, safe transaction process. Get closer to sporting your custom style!`}
                    />
                    <meta
                        property="og:url"
                        content="https://staging.cyclish.co.ke"
                    />
                    <meta
                        property="og:image"
                        content="/new-custom-kenya-jersey-material.png"
                    />
                </Head>
                <Toaster />
                {loadingData && <LoadingData />}

                {length > 0 ? (
                    <div className="flex flex-col lg:flex-row gap-10 text-gray-500">
                        <div className="w-full lg:w-[70%] rounded-[20px] flex flex-col gap-4">
                            {cart.map((item) => (
                                <CartItem
                                    key={item.id}
                                    item={item}
                                    remove={remove}
                                    edit={edit}
                                />
                            ))}
                        </div>

                        <div className="w-full lg:w-[30%] bg-gray-50 rounded-[20px] shadow-lg p-6 h-full sticky top-[160px]">
                            <h4 className="text-[20px] font-bold mb-4">
                                Order Summary
                            </h4>

                            <p className="text-gray-400 text-sm">
                                Quantity:{" "}
                                <span className="font-bold ">
                                    {quantity} Items
                                </span>
                            </p>
                            {/* <p className="text-gray-400 text-sm">
                                VAT: <span className="font-bold ">KSH. 0</span>
                            </p> */}
                            <p className="text-gray-400 text-sm">
                                Delivery Fee:{" "}
                                <span className="font-bold ">
                                    KSH. {selectedLocation?.delivery_cost || 0}
                                </span>
                            </p>
                            {/* <p className="text-gray-400 text-sm">
                                Discount: <span className="font-bold ">KSH. {discount}</span>
                            </p> */}
                            <p className="text-gray-400 text-sm">
                                Total Amount:{" "}
                                <span className="font-black ">
                                    KSH. {total}
                                </span>
                            </p>

                            {/* <Label myStyles="mt-4 mb-2">
              Enter a Promo Code to get discount
            </Label>

            <div className="flex gap-2">
              <PrimaryInput
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                className="w-[75%] pl-4"
                placeholder="e.g CJKE1"
              />
              <PrimaryButton
                onClick={checkCoupon}
                disabled={!coupon || processingPromo}
                className="w-[25%]"
              >
                Apply
              </PrimaryButton>
            </div> */}

                            {codeError && (
                                <p className="text-red-400 text-[12px] mt-2">
                                    {codeError}
                                </p>
                            )}
                            {codeSuccess && (
                                <p className="text-green-500 text-[12px] mt-2">
                                    {codeSuccess}
                                </p>
                            )}

                            {/* <hr className="mt-6" /> */}

                            {/* <p className="text-[12px] text-gray-400 mt-6">
                                <span className="font-bold ">NOTE:</span> Purchased products are
                                collected at{" "}
                                <strong className="">Star Mall Shop C2. </strong>
                                For doorstep delivery, please call +254742836404 to organize your
                                deliver via <strong className="">Pickup Mtaani</strong>
                            </p> */}

                            <hr className="mt-6" />

                            <button
                                onClick={() =>
                                    router.visit("/delivery-location")
                                }
                                className="mt-6 border border-2 active:bg-gray-200 border-blue-900 bg-transparent text-blue-900 flex items-center justify-center gap-4 flex items-center justify-center rounded-lg h-[50px] w-full font-bold"
                            >
                                {selectedLocation ? "Change" : "Select"}{" "}
                                Delivery Location
                            </button>

                            <PrimaryButton
                                onClick={handlePay}
                                className="mt-2 bg-green-700 flex items-center justify-center gap-4"
                            >
                                Pay KSH. {total} via M-Pesa{" "}
                                <img
                                    src="/mpesa-phone-logo-custom-jerseys-kenya.png"
                                    className="w-[14px] h-[14px] object-cover"
                                    alt="Mpesa logo"
                                />
                            </PrimaryButton>

                            <p className="flex gap-[2px] mt-4 items-center justify-center text-sm text-orange-300">
                                <svg
                                    fill="currentColor"
                                    viewBox="0 0 16 16"
                                    height="1em"
                                    width="1em"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M8 0c-.69 0-1.843.265-2.928.56-1.11.3-2.229.655-2.887.87a1.54 1.54 0 00-1.044 1.262c-.596 4.477.787 7.795 2.465 9.99a11.777 11.777 0 002.517 2.453c.386.273.744.482 1.048.625.28.132.581.24.829.24s.548-.108.829-.24a7.159 7.159 0 001.048-.625 11.775 11.775 0 002.517-2.453c1.678-2.195 3.061-5.513 2.465-9.99a1.541 1.541 0 00-1.044-1.263 62.467 62.467 0 00-2.887-.87C9.843.266 8.69 0 8 0zm0 5a1.5 1.5 0 01.5 2.915l.385 1.99a.5.5 0 01-.491.595h-.788a.5.5 0 01-.49-.595l.384-1.99A1.5 1.5 0 018 5z"
                                    />
                                </svg>
                                Secure and encrypted transaction
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full w-full">
                        <img
                            className="w-[50%] sm:w-[20%] mt-4"
                            src="/cart.png"
                            alt="Empty cart Cyclish"
                        />
                        <h1 className="text-[25px] font-bold text-center mt-8">
                            Your cart is empty
                        </h1>
                        <p className="sm:w-[35%] text-center">
                            You have no items in your shopping cart. Let's go
                            look for products
                        </p>

                        <button
                            onClick={() => router.visit("/")}
                            className="h-[50px] w-80 mt-10 rounded-lg bg-[#3D5A98] hover:font-bold hover:bg-blue-800 text-white transition-font"
                        >
                            Browse Products
                        </button>
                    </div>
                )}

                {paymentModal && (
                    <PaymentModal
                        error={error}
                        phoneNumber={phoneNumber}
                        setPhoneNumber={setPhoneNumber}
                        total={total}
                        makePayment={makePayment}
                        processing={processing}
                    />
                )}
                {cartEdit && (
                    <CartEdit
                        product={activeItem}
                        setDiscount={setDiscount}
                        setProcessedPromo={setProcessedPromo}
                        setCodeError={setCodeError}
                        setCodeSuccess={setCodeSuccess}
                        getCart={getCart}
                    />
                )}
                {refund_modal && (
                    <RefundModal
                        openModal={refund_modal}
                        setOpenModal={set_refund_modal}
                        accept_refund_policy={accept_refund_policy}
                    />
                )}
            </Container>
        </AppLayout>
    );
}
