import React from "react";

import {
    Button,
    Modal,
    ModalBody,
    ModalFooter,
    ModalHeader,
} from "flowbite-react";

export default function RefundModal({
    openModal,
    setOpenModal,
    accept_refund_policy,
}) {
    return (
        <Modal dismissible show={openModal} onClose={() => setOpenModal(false)}>
            <ModalHeader>Return and Refund Policy</ModalHeader>
            <ModalBody>
                <div className="space-y-6">
                    <p>
                        At Custom Jerseys, we take pride in creating
                        high-quality, custom-made jerseys specifically tailored
                        to your order. Due to the personalized nature of our
                        products, we are unable to offer returns or refunds.
                    </p>
                    <h3 className="font-bold text-[20px] mt-4">
                        Why We Don't Accept Returns or Refunds
                    </h3>
                    <p>
                        Each jersey is printed based on your unique
                        specifications, including size, design, and any
                        personalization options you choose. Once the printing
                        process begins, we cannot reuse the materials for
                        another order.
                    </p>
                    <h3 className="font-bold text-[20px] mt-4">
                        Ensuring a Perfect Fit
                    </h3>
                    <p>
                        We understand that choosing the right size and design is
                        important. To ensure a perfect fit and avoid any
                        disappointment upon receiving your jersey, we recommend:
                    </p>
                    <ul>
                        <li className=" ml-4 flex items-center gap-[2px]">
                            <svg
                                className="w-[40px]"
                                fill="currentColor"
                                viewBox="0 0 16 16"
                            >
                                <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                            </svg>
                            Reviewing our size chart carefully before placing
                            your order.
                        </li>
                        <li className=" ml-4 flex items-center gap-[2px]">
                            <svg
                                className="w-[40px]"
                                fill="currentColor"
                                viewBox="0 0 16 16"
                            >
                                <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                            </svg>
                            Double-checking your design selections and any
                            personalized details.
                        </li>
                        <li className=" ml-4 flex items-center gap-[2px]">
                            <svg
                                className="w-[40px]"
                                fill="currentColor"
                                viewBox="0 0 16 16"
                            >
                                <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                            </svg>
                            Contacting us if you have any questions before
                            finalizing your order.
                        </li>
                    </ul>
                    <p>
                        We are committed to providing excellent customer service
                        and ensuring your satisfaction. If you have any concerns
                        about your order, please don't hesitate to contact us at{" "}
                        <br />
                        <span className="font-bold text-gray-700">
                            Email: cyclishkenya@gmail.com <br />
                            Phone: +254742836404 <br />
                        </span>
                    </p>
                </div>
            </ModalBody>
            <ModalFooter>
                <Button onClick={accept_refund_policy}>I accept</Button>
                <Button color="gray" onClick={() => setOpenModal(false)}>
                    Decline
                </Button>
            </ModalFooter>
        </Modal>
    );
}
