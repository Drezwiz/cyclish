import React, { useContext } from "react";
import { AppContext } from "@/Context/app-context";
import PrimaryButton from "./primary-button";

export default function PromoAlert({ data }) {
  const { setPromoAlert } = useContext(AppContext);
  return (
    <div className=" fixed left-0 right-0 top-0 z-50 flex items-center justify-center w-full bg-[rgba(0,0,0,0.9)] h-screen">
      <div className="w-[90%] lg:w-[30%] bg-gradient-to-br from-gray-900 to-gray-950 rounded-lg p-6 gap-4">
        <div className="flex items-center justify-between">
          <h4 className="font-black text-orange-500 text-[30px]">
            <span className="text-[50px] lg:text-[70px]">
              {data.discount}%{" "}
            </span>
            DISCOUNT
          </h4>
          <svg
            onClick={() => setPromoAlert(false)}
            viewBox="0 0 512 512"
            fill="currentColor"
            className="w-[40px] cursor-pointer text-red-300 hover:text-red-500"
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

        <h4 className="text-white">
          Get <strong className="text-orange-500">{data.discount}% </strong>
          discount on your next purchase. Use the code below at checkout to
          enjoy the discount
        </h4>

        <div className="rounded-lg border-dashed border-2 my-10 flex items-center justify-center border-gray-500">
          <h2 className="text-white text-[50px] lg:text-[70px] font-black">
            {data.code}
          </h2>
        </div>

        <PrimaryButton onClick={() => setPromoAlert(false)} className="">
          SHOP NOW
        </PrimaryButton>
      </div>
    </div>
  );
}
