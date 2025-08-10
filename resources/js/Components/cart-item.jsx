import React from "react";

export default function CartItem({ item, remove, edit }) {
    return (
        <div className="flex justify-between w-full p-2 md:p-6 rounded-[20px] border-[1px] border-gray-100">
            <div className="flex items-center gap-4">
                <img
                    src={JSON.parse(item.product.images)[0]}
                    alt={item.product.name}
                    className="w-[40%] lg:w-[200px] lg:block"
                />

                <div className="flex w-[60%] flex-col justify-between h-full">
                    <h4 className="font-bold text-[12px]">
                        {item.product.name}
                    </h4>

                    <div className="text-[12px]">
                        <p className="text-gray-400">
                            Color: <span className=" ">{item.color}</span>
                        </p>
                        <p className="text-gray-400">
                            Size: <span className=" ">{item.size}</span>
                        </p>
                        <p className="text-gray-400">
                            Quantity: <span className=" ">{item.quantity}</span>
                        </p>
                        {item.jersey_name && (
                            <p className="text-gray-400">
                                Printing: <span className=" ">Ksh. 350</span>
                            </p>
                        )}
                        <p className="lg:hidden text-gray-400">
                            Price:{" "}
                            <span className="">
                                Ksh.
                                {item.product.discounted
                                    ? item.product.sale_price
                                    : item.product.price}
                            </span>{" "}
                        </p>
                        <p className="hidden lg:block text-gray-400">
                            Each:{" "}
                            <span className=" ">
                                Ksh.
                                {item.product.sale_price
                                    ? item.product.sale_price
                                    : item.product.price}
                            </span>{" "}
                        </p>
                        <p className="lg:hidden text-gray-600 font-bold">
                            Total: <span className="">Ksh.{item.total}</span>{" "}
                        </p>
                    </div>

                    <div className="flex gap-4 text-sm">
                        <button
                            onClick={() => edit(item)}
                            className="text-blue-400 hover:font-bold transition-font hover:text-blue-500"
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => remove(item)}
                            className="text-red-400 hover:font-bold transition-font hover:text-red-500"
                        >
                            Remove
                        </button>
                    </div>
                </div>
            </div>

            <div className="hidden lg:flex flex-col justify-end h-full">
                <p className="">
                    Total: <span className="font-black">KSH.{item.total}</span>{" "}
                </p>
            </div>
        </div>
    );
}
