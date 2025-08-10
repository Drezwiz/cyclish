import axios from "axios";
import { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

import Label from "@/Components/label";
import NewPasswordModal from "@/Components/new-password-modal";
import PrimaryButton from "@/Components/primary-button";
import TextInput from "@/Components/text-input";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import { Head, router } from "@inertiajs/react";

export default function Page() {
    const { setActivePath } = useContext(AppContext);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [code, setCode] = useState("");
    const [processing, setProcessing] = useState(false);
    const [newPasswordModal, setNewPasswordModal] = useState(false);

    const regexContainsUppercase = /[A-Z]/;
    const regexContainsLowercase = /[a-z]/;
    const regexContainsDigit = /\d/;
    const regexContainsSpecialChar = /[!@#$%^&*()\[\]{}|;:'",.<>?/]/;

    useEffect(() => {
        setActivePath(window.location.href);
    }, []);

    async function submit(e) {
        try {
            e.preventDefault();
            if (!email) {
                toast.error("Email is required");
            } else {
                const data = {
                    email,
                };
                setProcessing(true);

                const url = `/forgot-password`;
                const response = await axios.post(url, data);

                const responseData = await response.data;
                setProcessing(false);

                if (responseData.status === "Success") {
                    toast.success(responseData.message);
                    setNewPasswordModal(true);
                } else {
                    toast.error(responseData.message);
                }
            }
        } catch (error) {
            setProcessing(false);
            toast.error("An error occurred");
        }
    }

    async function verify(e) {
        e.preventDefault();

        try {
            if (!email) {
                toast.error("Email is required");
            } else if (!password) {
                toast.error("Password is required");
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
            } else if (!code) {
                toast.error("OTP is required");
            } else {
                const data = {
                    email,
                    password,
                    otp: code,
                };
                setProcessing(true);

                const url = `/reset-password`;
                const response = await axios.post(url, data);

                const responseData = await response.data;
                setProcessing(false);

                if (responseData.status === "Success") {
                    setNewPasswordModal(false);
                    setPassword("");
                    setConfirmPassword("");
                    setEmail("");
                    setCode("");

                    toast.success(responseData.message);

                    router.visit("/login");
                } else {
                    toast.error(responseData.message);
                }
            }
        } catch (error) {
            setProcessing(false);
            toast.error("An error occured");
        }
    }

    return (
        <div className="flex">
            <Head>
                <title>Reset Password - Cyclish</title>
                <meta
                    name="description"
                    content="Forgot your Cyclish account password? Enter your email address associated with your account to help reset your password."
                />

                <meta
                    property="og:title"
                    content="Reset Password - Custom Jerseys"
                />
                <meta
                    property="og:description"
                    content="Forgot your Cyclish account password? Enter your email address associated with your account to help reset your password "
                />
                <meta
                    property="og:url"
                    content="https://staging.cyclish.co.ke/forgot-password"
                />
                <meta
                    property="og:image"
                    content="/new-custom-kenya-jersey-material.png"
                />
            </Head>

            <Toaster />
            <div className="w-full md:w-[30%] bg-gray-50 min-h-screen p-10">
                <div className="flex items-center justify-center">
                    <img
                        onClick={() => router.visit("/")}
                        src="/custom-jerseys-logo.png"
                        alt="Cyclish logo"
                        className="object-contain w-[30%] cursor-pointer"
                    />
                </div>

                <Title className="text-[30px] mt-10 text-gray-700">
                    RESET YOUR PASSWORD
                </Title>

                <form onSubmit={submit} className="mt-10">
                    <Label>Email Address*</Label>
                    <p className="text-gray-500 text-sm mb-4 mt-2">
                        Enter the email address you used to register. A one time
                        password will be sent to help recover your account
                    </p>
                    <TextInput
                        className="h-[50px] w-full mt-2"
                        placeholder="e.g johndoe@gmail.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                    />

                    <PrimaryButton
                        processing={processing}
                        className="w-full mt-4"
                    >
                        Submit
                    </PrimaryButton>
                </form>
            </div>

            <div className="hidden w-[70%] bg-gray-100 p-10 md:flex items-center">
                <img
                    src="/custom-jerseys-kenya-login-shopping-image.png"
                    className="w-full h-full object-contain"
                    alt="custom-jerseys-kenya-login-shopping-image"
                />
            </div>

            {newPasswordModal && (
                <NewPasswordModal
                    email={email}
                    code={code}
                    setCode={setCode}
                    verify={verify}
                    password={password}
                    setPassword={setPassword}
                    confirmPassword={confirmPassword}
                    setConfirmPassword={setConfirmPassword}
                    processing={processing}
                    setNewPasswordModal={setNewPasswordModal}
                    resend={submit}
                />
            )}
        </div>
    );
}
