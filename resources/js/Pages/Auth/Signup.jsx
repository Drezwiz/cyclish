import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import secureLocalStorage from "react-secure-storage";
import { AppContext } from "@/Context/app-context";
import TextInput from "@/Components/text-input";
import Label from "@/Components/label";
import Title from "@/Components/title";
import ConfirmCodeModal from "@/Components/confirm-code-modal";
import PrimaryButton from "@/Components/primary-button";
import { Head, Link, router } from "@inertiajs/react";

export default function Signup() {
    const { userData, setUserData, nextRoute, setNextRoute } =
        useContext(AppContext);

    const [first_name, setfirst_name] = useState("");
    const [last_name, setlast_name] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [code, setCode] = useState("");
    const [processing, setprocessing] = useState(false);
    const [modal, setModal] = useState(false);
    const [activePath, setActivePath] = useState(false);

    const regexContainsUppercase = /[A-Z]/;
    const regexContainsLowercase = /[a-z]/;
    const regexContainsDigit = /\d/;
    const regexContainsSpecialChar = /[!@#$%^&*()\[\]{}|;:'",.<>?/]/;

    useEffect(() => {
        setActivePath(window.location.href);
    }, [router, userData]);

    async function signup(e) {
        try {
            e.preventDefault();
            if (!first_name) {
                toast.error("First name is required");
            } else if (!last_name) {
                toast.error("Last name is required");
            } else if (!email) {
                toast.error("Email is required");
            } else if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
                toast.error("Email address is not valid");
            } else if (!password) {
                toast("Password is required");
            } else if (password.length < 8) {
                toast.error(
                    "Password is too short. Make sure it's more that 8 characters"
                );
            } else if (!regexContainsUppercase.test(password)) {
                toast.error(
                    "Password should contain at least one upper case letter"
                );
            } else if (!regexContainsLowercase.test(password)) {
                toast.error(
                    "Password should contain at least one lower case letter"
                );
            } else if (!regexContainsDigit.test(password)) {
                toast.error("Password should contain at least one digit");
            } else if (!regexContainsSpecialChar.test(password)) {
                toast.error(
                    "Password should contain at least one special character"
                );
            } else if (confirmPassword !== password) {
                toast.error("Passwords don't match");
            } else {
                setprocessing(true);

                const data = {
                    email,
                    password,
                    first_name,
                    last_name,
                };

                const url = `/signup`;
                const response = await axios.post(url, data);
                if (response.data.status === "Success") {
                    setModal(true);
                } else {
                    const errors = response.data.errors;

                    if (errors) {
                        const firstErrorKey = Object.keys(errors)[0];
                        const errorMessages = errors[firstErrorKey];
                        const errorMessage = errorMessages[0];
                        toast.error(errorMessage);
                    } else {
                        toast.error(response.data.message);
                    }
                }
                setprocessing(false);
            }
        } catch (error) {
            setprocessing(false);
            toast.error("An error occured while signing up");
        }
    }

    async function verify(e) {
        try {
            e.preventDefault();
            if (!first_name) {
                toast.error("First name is required");
            } else if (!last_name) {
                toast.error("Last name is required");
            } else if (!email) {
                toast.error("Email is required");
            } else if (!password) {
                toast.error("Password is required");
            } else if (confirmPassword !== password) {
                toast.error("Passwords don't match");
            } else if (!code) {
                toast.error("OTP is required");
            } else {
                setprocessing(true);
                const data = {
                    email,
                    password,
                    first_name,
                    last_name,
                    otp: code,
                };
                const url = `/verify-otp`;
                const response = await axios.post(url, data);
                if (response.data.status === "Success") {
                    toast.success(response.data.message);
                    setprocessing(false);
                    setfirst_name("");
                    setlast_name("");
                    setEmail("");
                    setPassword("");
                    setCode("");
                    setModal(false);
                    if (nextRoute) {
                        router.visit(nextRoute);
                        setNextRoute(null);
                        secureLocalStorage.setItem("nextRoute", null);
                    } else {
                        router.visit("/");
                    }
                } else {
                    toast.error(response.data.message);
                }
            }
        } catch (error) {
            setprocessing(false);
            toast.error("An error occured while verifying otp");
        }
    }

    return (
        <div className="flex">
            <Head>
                <title>Signup - Custom Football Jerseys Kenya.</title>
                <meta
                    name="description"
                    content="Create an account using your email address to enjoy the full Custom Football Jerseys Kenya functionality. "
                />
                <meta
                    property="og:title"
                    content="Signup to Cyclish"
                />
                <meta
                    property="og:description"
                    content="Create an account using your email address to enjoy the full Custom Football Jerseys Kenya functionality. "
                />
                <meta
                    property="og:url"
                    content="https://staging.cyclish.co.ke/signup"
                />
                <meta
                    property="og:image"
                    content="/new-custom-kenya-jersey-material.png"
                />
            </Head>
            <Toaster />

            <div className="w-full lg:w-[30%] bg-gray-50 min-h-screen p-10">
                <div className="flex items-center justify-center">
                    <img
                        onClick={() => router.visit("/")}
                        src="/custom-jerseys-logo.png"
                        alt="Cyclish logo"
                        className="object-contain w-[30%] cursor-pointer"
                    />
                </div>

                <Title className="text-[30px] mt-4 text-gray-700">
                    Create an account
                </Title>

                <form onSubmit={signup} className="mt-10">
                    <Label>First Name*</Label>
                    <TextInput
                        className="h-[50px] w-full mt-2"
                        placeholder="e.g John"
                        required
                        value={first_name}
                        onChange={(e) => setfirst_name(e.target.value)}
                    />

                    <Label myStyles="mt-4">Last Name*</Label>
                    <TextInput
                        className="h-[50px] w-full mt-2"
                        placeholder="e.g Doe"
                        required
                        value={last_name}
                        onChange={(e) => setlast_name(e.target.value)}
                    />

                    <Label myStyles="mt-4">Email Address*</Label>
                    <TextInput
                        className="h-[50px] w-full mt-2"
                        placeholder="e.g johndoe@gmail.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                    />

                    <Label myStyles="mt-4">Password*</Label>
                    <TextInput
                        className="h-[50px] w-full mt-2"
                        placeholder="********"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        type="password"
                    />

                    <Label myStyles="mt-4">Confirm Password*</Label>
                    <TextInput
                        className="h-[50px] w-full mt-2"
                        placeholder="********"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        type="password"
                    />

                    <PrimaryButton
                        processing={processing}
                        className="w-full mt-4"
                    >
                        {processing ? "Processing..." : "Create Account"}
                    </PrimaryButton>
                </form>

                <p className="mt-4 text-center text-gray-400">
                    Already have an account ?{" "}
                    <Link
                        className="text-myBlue font-bold hover:underline"
                        href={"/login"}
                    >
                        Login
                    </Link>
                </p>
            </div>

            <div className="hidden w-[70%] bg-gray-100 p-10 lg:flex items-center">
                <img
                    src="/custom-jerseys-kenya-login-shopping-image.png"
                    alt=" Cyclish signup"
                    className="w-full h-full object-contain"
                />
            </div>

            {modal && (
                <ConfirmCodeModal
                    email={email}
                    code={code}
                    setCode={setCode}
                    setModal={setModal}
                    verify={verify}
                    processing={processing}
                    resend={signup}
                />
            )}
        </div>
    );
}
