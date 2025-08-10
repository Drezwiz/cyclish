import ProfileContainer from "@/Components/profile-container";
import SecButton from "@/Components/sec-button";
import { AppContext } from "@/Context/app-context";
import AppLayout from "@/Layouts/AppLayout";
import { Head } from "@inertiajs/react";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
// import "react-phone-input-2/lib/style.css";

export default function Profile() {
    const { activePath, setActivePath, userData } = useContext(AppContext);
    const [firstName, setFirstName] = useState(userData?.firstName);
    const [laststName, setLastName] = useState(userData?.lastName);
    const [email, setEmail] = useState(userData?.email);
    const [phoneNumber, setPhoneNumber] = useState(
        userData?.phoneNumber ? userData.phoneNumber.toString() : ""
    );

    const phoneNumberRegex = /^(\+254|0)[17]\d{8}$/;

    useEffect(() => {
        setActivePath(window.location.href);
    }, []);

    async function updateprofile(e) {
        e.preventDefault();

        try {
            if (!firstName) {
                toast.error("First name is required");
            } else if (!laststName) {
                toast.error("Last name is required");
            } else if (!email) {
                toast.error("Email is required");
            } else if (!phoneNumber) {
                toast.error("Phone number is required");
            }
            // else if (!phoneNumberRegex.test(phoneNumber)) {
            //   toast.error(
            //     "Invalid phone number. Make sure phone number is in the format 07xxxxxxxx / 01xxxxxxxx / +2547xxxxxxxx / +2541xxxxxxxx"
            //   );
            // }
            else {
                const url = `/api/profile/update`;
                const data = {
                    firstName,
                    laststName,
                    email,
                    phoneNumber,
                };
                // const response = await axios.put(url, data, { headers });
                // if (response.data.status == "Success") {
                // } else {
                //   toast.error(response.data.message);
                // }
            }
        } catch (error) {
            toast.error("An error occured while updating profile");
        }
    }
    return (
        <AppLayout>
            <ProfileContainer>
                <Head>
                    <title>Profile - Cyclish</title>
                    <meta
                        name="description"
                        content="Shop at Cyclish for top-quality, personalized sports jerseys. Customize your own design for football. Fast delivery across Kenya. Experience unique style and comfort today!"
                    />

                    <meta
                        property="og:title"
                        content={`Profile - Cyclish`}
                    />
                    <meta
                        property="og:description"
                        content={`Shop at Cyclish for top-quality, personalized sports jerseys. Customize your own design for football. Fast delivery across Kenya. Experience unique style and comfort today!`}
                    />
                    <meta property="og:url" content={activePath} />
                    <meta
                        property="og:image"
                        content="/new-custom-kenya-jersey-material.png"
                    />
                </Head>

                <Toaster />
                <div className="h- w-full flex items-center justify-center">
                    <div className="lg:w-[50%] flex flex-col items-center justify-center">
                        <img
                            src={"/under-construction.png"}
                            alt="Cyclish Profile Under Construction"
                            className="w-[500px] h-[500px] object-contain"
                        />

                        <h1 className={"text-center font-bold mt-10"}>
                            This page is under construction. You personal
                            details and purchase history will appear here
                        </h1>

                        <SecButton
                            onClick={() => route.push("/")}
                            className="w-full md:w-1/2 lg:w-1/2 flex items-center justify-center gap-2 mt-10"
                        >
                            Browse Products
                        </SecButton>
                    </div>
                </div>

                {/* <div className="grid grid-cols-1 gap-4">
        <div className="lg:border-[1px] lg:border-gray-100 lg:p-8 rounded-lg">
          <h3 className="font-bold">Personal Details</h3>
          <form
            onSubmit={updateprofile}
            className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4 rounded-lg"
          >
            <div>
              <label className="mb-4">First Name</label>
              <div className="flex mt-2">
                <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border rounded-e-0 border-gray-300 border-e-0 rounded-s-md dark:bg-gray-600 dark:text-gray-400 dark:border-gray-600">
                  <svg
                    className="w-4 h-4 text-gray-500 dark:text-gray-400"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 13a8.949 8.949 0 0 1-4.951-1.488A3.987 3.987 0 0 1 9 13h2a3.987 3.987 0 0 1 3.951 3.512A8.949 8.949 0 0 1 10 18Z" />
                  </svg>
                </span>

                <input
                  type="text"
                  className="rounded-none rounded-e-lg bg-gray-50 border text-gray-900 focus:ring-blue-500 focus:border-blue-500 block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="e.g John"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="mb-4">Last Name</label>
              <div className="flex mt-2">
                <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border rounded-e-0 border-gray-300 border-e-0 rounded-s-md dark:bg-gray-600 dark:text-gray-400 dark:border-gray-600">
                  <svg
                    className="w-4 h-4 text-gray-500 dark:text-gray-400"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 13a8.949 8.949 0 0 1-4.951-1.488A3.987 3.987 0 0 1 9 13h2a3.987 3.987 0 0 1 3.951 3.512A8.949 8.949 0 0 1 10 18Z" />
                  </svg>
                </span>

                <input
                  type="text"
                  value={laststName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="rounded-none rounded-e-lg bg-gray-50 border text-gray-900 focus:ring-blue-500 focus:border-blue-500 block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="e.g Doe"
                />
              </div>
            </div>

            <div>
              <label className="mb-4">Email</label>
              <div className="flex mt-2">
                <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border rounded-e-0 border-gray-300 border-e-0 rounded-s-md dark:bg-gray-600 dark:text-gray-400 dark:border-gray-600">
                  <svg
                    viewBox="0 0 512 512"
                    fill="currentColor"
                    className="w-4 h-4 text-gray-500 dark:text-gray-400"
                  >
                    <path d="M424 80H88a56.06 56.06 0 00-56 56v240a56.06 56.06 0 0056 56h336a56.06 56.06 0 0056-56V136a56.06 56.06 0 00-56-56zm-14.18 92.63l-144 112a16 16 0 01-19.64 0l-144-112a16 16 0 1119.64-25.26L256 251.73l134.18-104.36a16 16 0 0119.64 25.26z" />
                  </svg>
                </span>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-none rounded-e-lg bg-gray-50 border text-gray-900 focus:ring-blue-500 focus:border-blue-500 block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="e.g john.doe@gmail.com"
                />
              </div>
            </div>

            <div>
              <label className="mb-4">Phone Number</label>
              <div className="flex mt-2"> */}
                {/* <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border rounded-e-0 border-gray-300 border-e-0 rounded-s-md dark:bg-gray-600 dark:text-gray-400 dark:border-gray-600">
                  <svg
                    fill="currentColor"
                    viewBox="0 0 16 16"
                    className="w-4 h-4 text-gray-500 dark:text-gray-400"
                  >
                    <path
                      fillRule="evenodd"
                      d="M1.885.511a1.745 1.745 0 012.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 00.178.643l2.457 2.457a.678.678 0 00.644.178l2.189-.547a1.745 1.745 0 011.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 01-7.01-4.42 18.634 18.634 0 01-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z"
                    />
                  </svg>
                </span> */}

                {/* <CountryInput
        country={"ke"}
        placeholder="Enter phone number"
        value={phoneNumber}
        onChange={setPhoneNumber}
        inputStyle={{
          width: "100%",
          height: 40,
          borderRadius: 8,
        }}
      /> */}
                {/* </div>
            </div>
            <PrimaryButton onClick={updateprofile} className="mt-4 w-1/2">
              Update Personal Details
            </PrimaryButton>
          </form>
        </div> */}

                {/* <div className="border-[1px] border-gray-100 p-8 ">
          <h3 className="font-bold">Shipping Address</h3>
          <form className="mt-4">
            <div>
              <label className="mb-4">Location</label>
              <div className="flex mt-2">
                <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border rounded-e-0 border-gray-300 border-e-0 rounded-s-md dark:bg-gray-600 dark:text-gray-400 dark:border-gray-600">
                  <svg
                    className="w-4 h-4 text-gray-500 dark:text-gray-400"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 13a8.949 8.949 0 0 1-4.951-1.488A3.987 3.987 0 0 1 9 13h2a3.987 3.987 0 0 1 3.951 3.512A8.949 8.949 0 0 1 10 18Z" />
                  </svg>
                </span>

                <input
                  type="text"
                  className="rounded-none rounded-e-lg bg-gray-50 border text-gray-900 focus:ring-blue-500 focus:border-blue-500 block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="e.g John"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
            </div>
          </form>

          <PrimaryButton className="mt-4">
            Update Shipping Address
          </PrimaryButton>
        </div> */}
                {/* </div> */}
            </ProfileContainer>
        </AppLayout>
    );
}
