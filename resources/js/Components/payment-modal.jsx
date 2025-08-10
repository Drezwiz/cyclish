import React, { useContext } from "react";
import Label from "./label";
import TextInput from "./text-input";
import PrimaryInput from "./primary-input";
import PrimaryButton from "./primary-button";
import { AppContext } from "@/Context/app-context";

export default function PaymentModal({
  phoneNumber,
  setPhoneNumber,
  total,
  makePayment,
  processing,
  error,
  productLink
}) {
  const { setPaymentModal } = useContext(AppContext);
  const message = "Hello. I'm having issues processing payment on your website. Please help";
  const encodedText = encodeURIComponent(message);
  const url = `https://wa.me/254742836404?text=${encodedText}`;
  return (
    <div className=" fixed left-0 right-0 top-0 z-50 flex items-center justify-center w-full bg-[rgba(0,0,0,0.9)] h-screen">
      <form
        onSubmit={makePayment}
        className="w-[90%] lg:w-[30%] bg-gray-100 rounded-lg p-6 gap-4"
      >
        <div className="flex items-center justify-between">
          <h4 className="font-black text-[30px]">
            Make Payment <br />
            KSH. {total}
          </h4>

          <button type="button" onClick={() => setPaymentModal(false)} disabled={processing}>
            <svg
              viewBox="0 0 512 512"
              fill="currentColor"
              className="w-[40px] text-red-300 hover:text-red-500"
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

          </button>
        </div>

        <hr className="my-6 " />

        <Label myStyles="text-gray-400">
          M-Pesa Phone Number<span className="text-red-500">*</span>
        </Label>

        <PrimaryInput
          placeholder="e.g 0742836404"
          className="text-sm mt-4"
          type="number"
          required={true}
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
        />

        {/* <Label myStyles="text-gray-400 mt-4">
          Total Amount
          <span className="text-red-500">
            *{" "}
            <span className="text-gray-300">(You can't change this here)</span>
          </span>
        </Label>

        <PrimaryInput
          className="text-sm mt-4 font-bold text-black"
          type="number"
          required={true}
          value={total}
          disabled={true}
        /> */}

        <p className="text-gray-400 text-sm mt-4">
          ~Keep your phone close. You will receive an{" "}
          <strong>M-Pesa promt</strong> to enter your <strong>pin</strong> in
          order to process the payment
        </p>

        {
          error && (
            <div id="alert-additional-content-2" className="p-4 mt-4 mb-4 text-red-800 border border-red-300 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400 dark:border-red-800" role="alert">
              <div className="flex items-center">

                <h3 className="text-lg font-medium">{error}</h3>
              </div>
              <div className="text-gray-800">
                <p className="text-gray-800">Click
                  <a className="text-blue-500" href={url} target="_blank"> here </a>
                  to contact us on <a className="text-blue-500" href={url} target="_blank"> WhatsApp </a> if you are experiencing challenges making payment.
                </p>

              </div>
              {/* <div className="flex">
                <button type="button" className="text-white bg-red-800 hover:bg-red-900 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-xs px-3 py-1.5 me-2 text-center inline-flex items-center dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-800">
                  <svg className="me-2 h-3 w-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 14">
                    <path d="M10 0C4.612 0 0 5.336 0 7c0 1.742 3.546 7 10 7 6.454 0 10-5.258 10-7 0-1.664-4.612-7-10-7Zm0 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
                  </svg>
                  View more
                </button>
                <button type="button" className="text-red-800 bg-transparent border border-red-800 hover:bg-red-900 hover:text-white focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-xs px-3 py-1.5 text-center dark:hover:bg-red-600 dark:border-red-600 dark:text-red-500 dark:hover:text-white dark:focus:ring-red-800" data-dismiss-target="#alert-additional-content-2" aria-label="Close">
                  Dismiss
                </button>
              </div> */}
            </div>



          )
        }

        <PrimaryButton
          processing={processing}
          disabled={!phoneNumber || processing}
          className="mt-6 bg-green-700 flex items-center justify-center gap-4"
        >
          Pay via M-Pesa{" "}
          <img
            src="/mpesa-phone-logo-custom-jerseys-kenya.png"
            className="w-[14px]"
            alt="Mpesa logo"
          />
        </PrimaryButton>

        <p className="flex gap-[2px] mt-4 items-center justify-center text-sm text-orange-300">
          <svg fill="currentColor" viewBox="0 0 16 16" height="1em" width="1em">
            <path
              fillRule="evenodd"
              d="M8 0c-.69 0-1.843.265-2.928.56-1.11.3-2.229.655-2.887.87a1.54 1.54 0 00-1.044 1.262c-.596 4.477.787 7.795 2.465 9.99a11.777 11.777 0 002.517 2.453c.386.273.744.482 1.048.625.28.132.581.24.829.24s.548-.108.829-.24a7.159 7.159 0 001.048-.625 11.775 11.775 0 002.517-2.453c1.678-2.195 3.061-5.513 2.465-9.99a1.541 1.541 0 00-1.044-1.263 62.467 62.467 0 00-2.887-.87C9.843.266 8.69 0 8 0zm0 5a1.5 1.5 0 01.5 2.915l.385 1.99a.5.5 0 01-.491.595h-.788a.5.5 0 01-.49-.595l.384-1.99A1.5 1.5 0 018 5z"
            />
          </svg>
          Secure and encrypted transaction
        </p>
      </form>
    </div>
  );
}
