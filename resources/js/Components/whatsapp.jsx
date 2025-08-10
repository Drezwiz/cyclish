import { AppContext } from "@/Context/app-context";
import React, { useContext, useEffect, useState } from "react";
import {
    Button,
    Modal,
    ModalBody,
    ModalFooter,
    ModalHeader,
} from "flowbite-react";
import PrimaryButton from "./primary-button";

export default function Whatsapp() {
    const { isProductPath, activePath } = useContext(AppContext);
    const [openModal, setOpenModal] = useState(false);

    const sendMessage = () => {
        let text = "Hello Cyclish...";
        if (isProductPath) {
            text =
                "Hello Cyclish. I just came across your site and I wanted to purchase this product";
        }

        const encodedText = encodeURIComponent(text);
        const url = `https://wa.me/254742836404?text=${encodedText} ${
            isProductPath ? activePath : ""
        }`;
        window.open(url, "_blank");
    };

    const joinGroup = () => {
        const url = `https://chat.whatsapp.com/D3Dx4rqIjqd9Xryu1qXW7R`;
        window.open(url, "_blank");
    };

    return (
        <>
            <button onClick={() => setOpenModal(true)}>
                <img
                    alt="Cyclish whatsapp"
                    src="/custom-jerseys-kenya-whatsapp.png"
                    className="fixed bottom-6 right-6 hover:scale-[1.05] transition-transform duration-300 cursor-pointer w-[50px] h-[50px]"
                />
            </button>

            <Modal
                dismissible
                show={openModal}
                onClose={() => setOpenModal(false)}
            >
                <ModalHeader className="font-bold">
                    Contact Via WhatsApp
                </ModalHeader>

                <ModalBody
                    onClick={sendMessage}
                    className="flex flex-col gap-2"
                >
                    <p className="mb-2">
                        You can either send a <strong>direct message</strong> to
                        our admin or
                        <strong> join our group</strong> for first-hand updates.
                    </p>
                    <button className="flex items-center gap-2 border rounded-lg p-2 justify-between">
                        <div className="flex items-center gap-2">
                            <div className="bg-green-500 w-10 h-10 flex items-center justify-center text-white rounded-lg">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    width="1em"
                                    height="1em"
                                >
                                    <path
                                        fill="currentColor"
                                        d="M21.25 8.18a9.8 9.8 0 0 0-2.16-3.25a10 10 0 0 0-14.15 0a9.8 9.8 0 0 0-2.17 3.25A10 10 0 0 0 2.01 12a9.7 9.7 0 0 0 .74 3.77l-.5 3.65a1.95 1.95 0 0 0 1.29 2.26c.297.098.613.122.92.07l3.65-.54a9.8 9.8 0 0 0 3.88.79a10 10 0 0 0 9.24-13.82zM7.73 13.61a1.61 1.61 0 1 1 .001-3.22a1.61 1.61 0 0 1 0 3.22m4.28 0a1.61 1.61 0 1 1 .001-3.22a1.61 1.61 0 0 1 0 3.22m4.28 0a1.61 1.61 0 1 1 .001-3.22a1.61 1.61 0 0 1 0 3.22"
                                    ></path>
                                </svg>
                            </div>

                            <p className="text-grap-500 text-sm">
                                Send Message
                            </p>
                        </div>

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 14 14"
                            className="w-4 h-4 text-blue-400"
                        >
                            <path
                                fill="none"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M13.5 8v4.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1H6m4 0h3.5V4m0-3.5L7 7"
                            ></path>
                        </svg>
                    </button>

                    <button
                        onClick={joinGroup}
                        className="flex items-center gap-2 border rounded-lg p-2 justify-between"
                    >
                        <div className="flex items-center gap-2">
                            <div className="bg-green-500 w-10 h-10 flex items-center justify-center text-white rounded-lg">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    width="1em"
                                    height="1em"
                                >
                                    <path
                                        fill="currentColor"
                                        d="M22 9V7h-2v2h-2v2h2v2h2v-2h2V9zM8 12c2.21 0 4-1.79 4-4s-1.79-4-4-4s-4 1.79-4 4s1.79 4 4 4m0 1c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4m4.51-8.95C13.43 5.11 14 6.49 14 8s-.57 2.89-1.49 3.95C14.47 11.7 16 10.04 16 8s-1.53-3.7-3.49-3.95m4.02 9.78C17.42 14.66 18 15.7 18 17v3h2v-3c0-1.45-1.59-2.51-3.47-3.17"
                                    ></path>
                                </svg>
                            </div>

                            <p className="text-grap-500 text-sm">Join Group</p>
                        </div>

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 14 14"
                            className="w-4 h-4 text-blue-400"
                        >
                            <path
                                fill="none"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M13.5 8v4.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1H6m4 0h3.5V4m0-3.5L7 7"
                            ></path>
                        </svg>
                    </button>

                    {/* <PrimaryButton className="mt-4 bg-orange-500">
                        Close
                    </PrimaryButton> */}
                </ModalBody>
            </Modal>
        </>
    );
}
