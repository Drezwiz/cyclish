import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import secureLocalStorage from "react-secure-storage";
import { GoogleOAuthProvider, useGoogleLogin } from "@react-oauth/google";
import LoadingData from "@/Components/loading-data";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import Label from "@/Components/label";
import TextInput from "@/Components/text-input";
import PrimaryButton from "@/Components/primary-button";
import { Head, Link, router, useForm } from "@inertiajs/react";

export default function Login() {
    const {
        userData,
        setUserData,
        setMenuOpen,
        nextRoute,
        setNextRoute,
        setLastLogin,
        setActivePath,
    } = useContext(AppContext);

    const [processingGoogle, setProccessingGoogle] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        email: "",
        password: "",
        // remember: true,
    });

    useEffect(() => {
        setActivePath(window.location.href);
    }, [router, userData]);

    async function login(e) {
        try {
            e.preventDefault();
            if (!data.email) {
                toast.error("Email is required");
            } else if (!data.password) {
                toast.error("Password is required");
            } else {
                post("/login", {
                    onError: (errors) => {
                        if (errors.email) {
                            toast.error(errors.email);
                        }
                        if (errors.password) {
                            toast.error(errors.password);
                        }
                    },
                    onSuccess: (page) => {
                        if (page.props.flash && page.props.flash.message) {
                            toast.success(page.props.flash.message);
                        }
                    },
                });
            }
        } catch (error) {
            toast.error("An error occurred while logging in");
        }
    }

    async function googleLogin() {
        try {
            setProccessingGoogle(true);
            submit();
        } catch (error) {
            setProccessingGoogle(false);

            toast.error("An error occured while logging in with google");
        }
    }

    const submit = useGoogleLogin({
        onSuccess: (codeResponse) => {
            setProccessingGoogle(true);
            const accessToken = codeResponse.access_token;
            //get user data
            axios
                .get(
                    `https://www.googleapis.com/oauth2/v1/userinfo?access_token=${accessToken}`,
                    {
                        headers: {
                            Authorization: `Bearer ${accessToken}`,
                            Accept: "application/json",
                        },
                    }
                )
                .then(async (res) => {
                    //handle login
                    const googleData = res.data;
                    const apiRes = await axios.post(
                        `/google-login`,
                        googleData
                    );

                    if (apiRes.data.status === "Success") {
                        setMenuOpen(false);
                        setProccessingGoogle(false);
                        secureLocalStorage.setItem("lastLogin", new Date());
                        setLastLogin(new Date());

                        if (nextRoute) {
                            router.visit(nextRoute);

                            setNextRoute(null);
                            secureLocalStorage.setItem("nextRoute", null);
                        } else {
                            router.visit("/");
                        }
                    } else {
                        toast.error(apiRes.data.message);
                        setProccessingGoogle(false);
                    }
                })
                .catch((err) => {
                    setProccessingGoogle(false);
                    toast.error("An error occured");
                });
        },
        onError: (error) => {
            setProccessingGoogle(false);
            toast.error("An error occured");
        },
    });

    return (
        <div className="flex">
            <Head>
                <title>Login - Cyclish</title>
                <meta
                    name="description"
                    content="Do you have an account? Log in to Cyclish and have access to unlimited ecommerce site features."
                />

                <meta
                    property="og:title"
                    content="Login to Cyclish"
                />
                <meta
                    property="og:description"
                    content="Do you have an account? Log in to Cyclish and have access to unlimited ecommerce site features."
                />
                <meta
                    property="og:url"
                    content="https://staging.cyclish.co.ke/login"
                />
                <meta
                    property="og:image"
                    content="/new-custom-kenya-jersey-material.png"
                />
            </Head>

            <Toaster />
            {/* {processingGoogle && <LoadingData />} */}
            <div className="w-full lg:w-[30%] bg-gray-50 min-h-screen p-10">
                <div className="flex items-center justify-center">
                    <img
                        onClick={() => router.visit("/")}
                        src="/custom-jerseys-logo.png"
                        alt="Cyclish logo"
                        className="object-contain w-[30%] cursor-pointer"
                    />
                </div>

                <Title className="text-[30px] mt-10 text-gray-700">LOGIN</Title>

                <form onSubmit={login} className="mt-10">
                    <Label>Email Address*</Label>
                    <TextInput
                        className="h-[50px] w-full mt-2"
                        placeholder="e.g johndoe@gmail.com"
                        required
                        value={data.email}
                        onChange={(e) => setData("email", e.target.value)}
                        type="email"
                    />

                    <Label myStyles="mt-4">Password*</Label>
                    <TextInput
                        className="h-[50px] w-full mt-2"
                        placeholder="********"
                        required
                        value={data.password}
                        onChange={(e) => setData("password", e.target.value)}
                        type="password"
                    />

                    <p className="mt-4 text-center text-gray-400">
                        Forgot password ?{" "}
                        <Link
                            className="text-myBlue font-bold hover:underline"
                            href={"/forgot-password"}
                        >
                            Reset
                        </Link>
                    </p>

                    <PrimaryButton
                        processing={processing}
                        className="w-full mt-4"
                    >
                        Login
                    </PrimaryButton>
                </form>

                <div className="flex items-center justify-center mt-4 gap-4">
                    <hr
                        style={{
                            width: "100%",
                            height: "1px",
                            backgroundColor: "black",
                        }}
                    />
                    <p className="text-gray-400">OR</p>
                    <hr
                        style={{
                            width: "100%",
                            height: "1px",
                            backgroundColor: "black",
                        }}
                    />
                </div>

                <button
                    disabled={processingGoogle}
                    onClick={googleLogin}
                    className={`h-[50px] border-2 border-myBlue rounded-lg w-full flex items-center justify-center gap-4 px-10 mt-4 hover:border-blue-800 hover:font-bold transition-font ${
                        processingGoogle ? "opacity-20" : "opacity-100"
                    }`}
                >
                    <img
                        src="/google-logo.png"
                        alt="google-logo-custom-jerseys-kenya"
                        className="w-[30px] h-[30px]"
                    />
                    <span className="text-myBlue">
                        {processingGoogle
                            ? "Processing..."
                            : "Login with Google"}
                    </span>
                </button>

                <p className="mt-4 text-center text-gray-400">
                    Don't have an account ?{" "}
                    <Link
                        className="text-myBlue font-bold hover:underline"
                        href={"/signup"}
                    >
                        Signup
                    </Link>
                </p>
            </div>

            <div className="hidden w-[70%] bg-gray-100 p-10 lg:flex items-center">
                <img
                    src="/custom-jerseys-kenya-login-shopping-image.png"
                    className="w-full h-full object-contain"
                    alt="custom-jerseys-kenya-login-shopping-image"
                />
            </div>
        </div>
    );
}
