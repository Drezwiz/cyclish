import MultiAd from "@/Components/Ads/MultiAd";
import InnerContainer from "@/Components/inner-container";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head, usePage } from "@inertiajs/react";
import axios from "axios";
import moment from "moment";
import { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FacebookShareButton } from "react-share";
import FingerprintJS from "@fingerprintjs/fingerprintjs";
import secureLocalStorage from "react-secure-storage";

export default function Blog({ }) {
    const { userFingerprint, setUserFingerprint } = useContext(AppContext);
    const { post } = usePage().props
    const [shareUrl, setShareUrl] = useState("");

    useEffect(() => {
        setShareUrl(window.location.href);
        if (!userFingerprint) {
            getUser()
        } else {
            updateViewCount(userFingerprint)
        }
    }, []);

    async function getUser() {
        const fp = await FingerprintJS.load();
        const result = await fp.get();

        setUserFingerprint(result.visitorId);
        secureLocalStorage.setItem("userFingerprint", result.visitorId)

        updateViewCount(result.visitorId)
    }

    async function handleShare(platform) {
        if (platform === "twitter") {
            const tweetUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
                shareUrl
            )}&text=${encodeURIComponent(post?.title)}`;
            window.open(tweetUrl, "_blank");
        } else if (platform === "instagram") {
            alert(
                "To share on Instagram, please open the Instagram app and share the post manually."
            );
        } else if (platform === "facebook") {
            const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                shareUrl
            )}`;
            window.open(fbUrl, "_blank");
        } else if (platform === "whatsapp") {
            const waUrl = `https://wa.me/?text=${encodeURIComponent(
                `${post?.title} - ${shareUrl}`
            )}`;
            window.open(waUrl, "_blank");
        } else {
            await navigator.clipboard.writeText(shareUrl);
            toast.success("Link copied to clipboard");
        }
    }

    async function updateViewCount(user_fingerprint) {
        try {
            const data = {
                user_fingerprint,
                blog_id: post.id
            }
            const url = "/api/blog/increment-view"
            const response = await axios.post(url, data)
            if (response.data.status == "Success") {

            } else {

            }
        } catch (error) {

        }
    }

    return (
        <AppLayout>

            <Head>
                <title>
                    {Array.isArray(post?.title) ? post?.title.join(" ") : post?.title}
                </title>

                <meta name="description" content={`${post?.preview}`} />
                <meta property="og:title" content={post?.title} />
                <meta property="og:description" content={post?.preview} />
                <meta property="og:image" content={post?.image} />
                <meta property="og:url" content={shareUrl} />
            </Head>

            <Toaster />
            <InnerContainer className={"px-0 lg:px-0 mt-[100px]"}>
                <Title className="text-myPurple">{post?.title}</Title>

                <div className="flex flex-col md:flex-row md:items-center gap-2 justify-between mt-6">
                    <div className="flex items-center gap-2 text-gray-400">
                        <div className="flex gap-2 items-center cursor-pointer">
                            <img
                                src={
                                    post?.user?.profile_picture
                                        ? post?.user?.profile_picture
                                        : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHeQUtUsEJAftsE_gFOJogO5D3OdBR-a0ZhA&s"
                                }
                                alt={`${post?.user?.first_name} ${post?.user?.last_name} - Cyclish`}
                                className="w-[20px] rounded-full"
                                width={20}
                                height={20}
                            />
                            <p>
                                {post?.user?.first_name} {post?.user?.last_name}
                            </p>
                        </div>
                        ~<p>{moment(post?.created_at).format("ll")}</p>
                    </div>
                    <p className="text-[12px] text-myBlue">{post?.read_time} Minutes Read</p>
                </div>

                <img
                    src={post?.image}
                    alt={post?.title}
                    className="rounded-lg my-10 w-full h-[300px] sm:h-[400px] md:h-[900px] object-contain"
                />

                <div className="mt-4">
                    <p>Share with friends</p>
                    <div className="flex items-center text-myDark gap-2 mt-2">
                        <FacebookShareButton url={shareUrl}>
                            <svg
                                viewBox="0 0 1024 1024"
                                fill="currentColor"
                                className="cursor-pointer  hover:text-orange-500 w-[40px] h-[40px]"
                            >
                                <path d="M880 112H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V144c0-17.7-14.3-32-32-32zm-92.4 233.5h-63.9c-50.1 0-59.8 23.8-59.8 58.8v77.1h119.6l-15.6 120.7h-104V912H539.2V602.2H434.9V481.4h104.3v-89c0-103.3 63.1-159.6 155.3-159.6 44.2 0 82.1 3.3 93.2 4.8v107.9z" />
                            </svg>
                        </FacebookShareButton>
                        <svg
                            onClick={() => handleShare("twitter")}
                            viewBox="0 0 448 512"
                            fill="currentColor"
                            height="1em"
                            width="1em"
                            className="cursor-pointer  hover:text-orange-500 w-[40px] h-[40px]"
                        >
                            <path d="M400 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zm-48.9 158.8c.2 2.8.2 5.7.2 8.5 0 86.7-66 186.6-186.6 186.6-37.2 0-71.7-10.8-100.7-29.4 5.3.6 10.4.8 15.8.8 30.7 0 58.9-10.4 81.4-28-28.8-.6-53-19.5-61.3-45.5 10.1 1.5 19.2 1.5 29.6-1.2-30-6.1-52.5-32.5-52.5-64.4v-.8c8.7 4.9 18.9 7.9 29.6 8.3a65.447 65.447 0 01-29.2-54.6c0-12.2 3.2-23.4 8.9-33.1 32.3 39.8 80.8 65.8 135.2 68.6-9.3-44.5 24-80.6 64-80.6 18.9 0 35.9 7.9 47.9 20.7 14.8-2.8 29-8.3 41.6-15.8-4.9 15.2-15.2 28-28.8 36.1 13.2-1.4 26-5.1 37.8-10.2-8.9 13.1-20.1 24.7-32.9 34z" />
                        </svg>

                        <svg
                            onClick={() => handleShare("whatsapp")}
                            viewBox="0 0 448 512"
                            fill="currentColor"
                            height="1em"
                            width="1em"
                            className="cursor-pointer  hover:text-orange-500 w-[40px] h-[40px]"
                        >
                            <path d="M224 122.8c-72.7 0-131.8 59.1-131.9 131.8 0 24.9 7 49.2 20.2 70.1l3.1 5-13.3 48.6 49.9-13.1 4.8 2.9c20.2 12 43.4 18.4 67.1 18.4h.1c72.6 0 133.3-59.1 133.3-131.8 0-35.2-15.2-68.3-40.1-93.2-25-25-58-38.7-93.2-38.7zm77.5 188.4c-3.3 9.3-19.1 17.7-26.7 18.8-12.6 1.9-22.4.9-47.5-9.9-39.7-17.2-65.7-57.2-67.7-59.8-2-2.6-16.2-21.5-16.2-41s10.2-29.1 13.9-33.1c3.6-4 7.9-5 10.6-5 2.6 0 5.3 0 7.6.1 2.4.1 5.7-.9 8.9 6.8 3.3 7.9 11.2 27.4 12.2 29.4s1.7 4.3.3 6.9c-7.6 15.2-15.7 14.6-11.6 21.6 15.3 26.3 30.6 35.4 53.9 47.1 4 2 6.3 1.7 8.6-1 2.3-2.6 9.9-11.6 12.5-15.5 2.6-4 5.3-3.3 8.9-2 3.6 1.3 23.1 10.9 27.1 12.9s6.6 3 7.6 4.6c.9 1.9.9 9.9-2.4 19.1zM400 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zM223.9 413.2c-26.6 0-52.7-6.7-75.8-19.3L64 416l22.5-82.2c-13.9-24-21.2-51.3-21.2-79.3C65.4 167.1 136.5 96 223.9 96c42.4 0 82.2 16.5 112.2 46.5 29.9 30 47.9 69.8 47.9 112.2 0 87.4-72.7 158.5-160.1 158.5z" />
                        </svg>

                        <svg
                            onClick={() => handleShare("copy")}
                            fill="currentColor"
                            viewBox="0 0 16 16"
                            height="1em"
                            width="1em"
                            className="cursor-pointer  hover:text-orange-500 w-[40px] h-[40px]"
                        >
                            <path d="M4.715 6.542L3.343 7.914a3 3 0 104.243 4.243l1.828-1.829A3 3 0 008.586 5.5L8 6.086a1.002 1.002 0 00-.154.199 2 2 0 01.861 3.337L6.88 11.45a2 2 0 11-2.83-2.83l.793-.792a4.018 4.018 0 01-.128-1.287z" />
                            <path d="M6.586 4.672A3 3 0 007.414 9.5l.775-.776a2 2 0 01-.896-3.346L9.12 3.55a2 2 0 112.83 2.83l-.793.792c.112.42.155.855.128 1.287l1.372-1.372a3 3 0 10-4.243-4.243L6.586 4.672z" />
                        </svg>
                    </div>
                </div>

                <hr className="border-t-[1px] my-10 border-gray-300" />

                <div
                    className="text-gray-700 ck-content mb-10"
                    dangerouslySetInnerHTML={{ __html: post?.content }}
                />
                <MultiAd />
            </InnerContainer>
        </AppLayout>
    );
}