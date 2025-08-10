import { AppContext } from "@/Context/app-context";
import { Link, router, usePage } from "@inertiajs/react";
import React, { useContext, useState } from "react";
import secureLocalStorage from "react-secure-storage";
import { googleLogout } from "@react-oauth/google";

export default function AdminHeader() {
  const { setUserData } = useContext(AppContext);
  const { url } = usePage()
  const [open, setopen] = useState(false);

  const navItems = [
    {
      title: "Dashboard",
      navTo: "/admin",
      icon: (
        <svg viewBox="0 0 512 512" fill="currentColor" height="1em" width="1em">
          <path
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={32}
            d="M80 212v236a16 16 0 0016 16h96V328a24 24 0 0124-24h80a24 24 0 0124 24v136h96a16 16 0 0016-16V212"
          />
          <path
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={32}
            d="M480 256L266.89 52c-5-5.28-16.69-5.34-21.78 0L32 256M400 179V64h-48v69"
          />
        </svg>
      ),
    },

    {
      title: "Orders",
      navTo: "/admin/orders",
      icon: (
        <svg
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          viewBox="0 0 24 24"
          className="w-[20px] h-[20px]"
        >
          <path stroke="none" d="M0 0h24v24H0z" />
          <path d="M9 17 A2 2 0 0 1 7 19 A2 2 0 0 1 5 17 A2 2 0 0 1 9 17 z" />
          <path d="M19 17 A2 2 0 0 1 17 19 A2 2 0 0 1 15 17 A2 2 0 0 1 19 17 z" />
          <path d="M5 17H3v-4M2 5h11v12m-4 0h6m4 0h2v-6h-8m0-5h5l3 5M3 9h4" />
        </svg>
      ),
    },

    {
      title: "Income",
      navTo: "/admin/income",
      icon: (
        <svg
          viewBox="0 0 1024 1024"
          fill="currentColor"
          height="1em"
          width="1em"
        >
          <path d="M911.5 700.7a8 8 0 00-10.3-4.8L840 718.2V180c0-37.6-30.4-68-68-68H252c-37.6 0-68 30.4-68 68v538.2l-61.3-22.3c-.9-.3-1.8-.5-2.7-.5-4.4 0-8 3.6-8 8V763c0 3.3 2.1 6.3 5.3 7.5L501 910.1c7.1 2.6 14.8 2.6 21.9 0l383.8-139.5c3.2-1.2 5.3-4.2 5.3-7.5v-59.6c0-1-.2-1.9-.5-2.8zM512 837.5l-256-93.1V184h512v560.4l-256 93.1zM660.6 312h-54.5c-3 0-5.8 1.7-7.1 4.4l-84.7 168.8H511l-84.7-168.8a8 8 0 00-7.1-4.4h-55.7c-1.3 0-2.6.3-3.8 1-3.9 2.1-5.3 7-3.2 10.8l103.9 191.6h-57c-4.4 0-8 3.6-8 8v27.1c0 4.4 3.6 8 8 8h76v39h-76c-4.4 0-8 3.6-8 8v27.1c0 4.4 3.6 8 8 8h76V704c0 4.4 3.6 8 8 8h49.9c4.4 0 8-3.6 8-8v-63.5h76.3c4.4 0 8-3.6 8-8v-27.1c0-4.4-3.6-8-8-8h-76.3v-39h76.3c4.4 0 8-3.6 8-8v-27.1c0-4.4-3.6-8-8-8H564l103.7-191.6c.6-1.2 1-2.5 1-3.8-.1-4.3-3.7-7.9-8.1-7.9z" />
        </svg>
      ),
    },

    {
      title: "Paybill",
      navTo: "/admin/paybill",
      icon: (
        <svg
          viewBox="0 0 1024 1024"
          fill="currentColor"
          height="1em"
          width="1em"
        >
          <path d="M911.5 700.7a8 8 0 00-10.3-4.8L840 718.2V180c0-37.6-30.4-68-68-68H252c-37.6 0-68 30.4-68 68v538.2l-61.3-22.3c-.9-.3-1.8-.5-2.7-.5-4.4 0-8 3.6-8 8V763c0 3.3 2.1 6.3 5.3 7.5L501 910.1c7.1 2.6 14.8 2.6 21.9 0l383.8-139.5c3.2-1.2 5.3-4.2 5.3-7.5v-59.6c0-1-.2-1.9-.5-2.8zM512 837.5l-256-93.1V184h512v560.4l-256 93.1zM660.6 312h-54.5c-3 0-5.8 1.7-7.1 4.4l-84.7 168.8H511l-84.7-168.8a8 8 0 00-7.1-4.4h-55.7c-1.3 0-2.6.3-3.8 1-3.9 2.1-5.3 7-3.2 10.8l103.9 191.6h-57c-4.4 0-8 3.6-8 8v27.1c0 4.4 3.6 8 8 8h76v39h-76c-4.4 0-8 3.6-8 8v27.1c0 4.4 3.6 8 8 8h76V704c0 4.4 3.6 8 8 8h49.9c4.4 0 8-3.6 8-8v-63.5h76.3c4.4 0 8-3.6 8-8v-27.1c0-4.4-3.6-8-8-8h-76.3v-39h76.3c4.4 0 8-3.6 8-8v-27.1c0-4.4-3.6-8-8-8H564l103.7-191.6c.6-1.2 1-2.5 1-3.8-.1-4.3-3.7-7.9-8.1-7.9z" />
        </svg>
      ),
    },

    {
      title: "Users",
      navTo: "/admin/users",
      icon: (
        <svg
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          viewBox="0 0 24 24"
          height="1em"
          width="1em"
        >
          <path stroke="none" d="M0 0h24v24H0z" />
          <path d="M13 7 A4 4 0 0 1 9 11 A4 4 0 0 1 5 7 A4 4 0 0 1 13 7 z" />
          <path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2M16 3.13a4 4 0 010 7.75M21 21v-2a4 4 0 00-3-3.85" />
        </svg>
      ),
    },

    {
      title: "Products",
      navTo: "/admin/products",
      icon: (
        <svg
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          viewBox="0 0 24 24"
          height="1em"
          width="1em"
        >
          <path stroke="none" d="M0 0h24v24H0z" />
          <path d="M15 4l6 2v5h-3v8a1 1 0 01-1 1H7a1 1 0 01-1-1v-8H3V6l6-2a3 3 0 006 0" />
          <path d="M10.5 11H13l-1.5 5" />
        </svg>
      ),
    },

    {
      title: "Coupon",
      navTo: "/admin/coupon",
      icon: (
        <svg
          data-name="Layer 1"
          viewBox="0 0 24 24"
          fill="currentColor"
          height="1em"
          width="1em"
        >
          <path d="M20 2H10a3 3 0 00-3 3v7a3 3 0 003 3h10a3 3 0 003-3V5a3 3 0 00-3-3zm1 10a1 1 0 01-1 1H10a1 1 0 01-1-1V5a1 1 0 011-1h10a1 1 0 011 1zm-3.5-4a1.49 1.49 0 00-1 .39 1.5 1.5 0 100 2.22 1.5 1.5 0 101-2.61zM16 17a1 1 0 00-1 1v1a1 1 0 01-1 1H4a1 1 0 01-1-1v-4h1a1 1 0 000-2H3v-1a1 1 0 011-1 1 1 0 000-2 3 3 0 00-3 3v7a3 3 0 003 3h10a3 3 0 003-3v-1a1 1 0 00-1-1zM6 18h1a1 1 0 000-2H6a1 1 0 000 2z" />
        </svg>
      ),
    },
  ];

  function toggleMenu() {
    setopen(!open);
  }

  async function logout() {
    router.post("/logout")
    secureLocalStorage.clear();
    setUserData(null);
    googleLogout();
  }

  return (
    <div className="h-[80px] w-full lg:w-[80%] bg-gradient-to-r from-gray-900 to-blue-950 shadow-lg fixed right-0 flex items-center justify-between px-6 lg:px-10 z-50 gap-10">
      <div className="flex gap-2 items-center justify-center">
        <img
          className="w-[100px] object-cover lg:hidden"
          src="/custom-jerseys-white-logo.png"
          alt="Custom Jerseys Logo"
        />
      </div>

      {open ? (
        <>
          <svg
            onClick={toggleMenu}
            fill="none"
            viewBox="0 0 24 24"
            height="1em"
            width="1em"
            className="text-[40px] lmd:block text-white lg:hidden"
          >
            <path
              fill="currentColor"
              d="M6.225 4.811a1 1 0 00-1.414 1.414L10.586 12 4.81 17.775a1 1 0 101.414 1.414L12 13.414l5.775 5.775a1 1 0 001.414-1.414L13.414 12l5.775-5.775a1 1 0 00-1.414-1.414L12 10.586 6.225 4.81z"
            />
          </svg>

          <div className="fixed top-[80px] left-0 right-0 z-80 w-full bg-[rgba(0,0,0,0.6)] h-screen flex justify-center">
            <div className="w-full p-6 gap-4 bg-gray-100 h-screen">
              <div className="flex flex-col gap-6">
                {navItems.map((item) => {
                  const isActive = url === item.navTo;

                  const linkStyles = isActive
                    ? "underline font-black text-myDark"
                    : "text-gray-700 font-semibold hover:font-bold transition-font ";

                  return (
                    <div key={item.title}>
                      <Link
                        href={item.navTo}
                        className={`${linkStyles}`}
                        onClick={() => {
                          toggleMenu();
                        }}
                      >
                        {item.title}
                      </Link>
                    </div>
                  );
                })}

                <p
                  className={`text-gray-700 font-semibold hover:font-bold transition-font`}
                  onClick={() => {
                    logout();
                  }}
                >
                  Logout
                </p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="w-[75%] flex items-center justify-end gap-2">
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-[40px] text-gray-100 cursor-pointer"
          >
            <path d="M6 8v7h8V8a4 4 0 10-8 0zm2.03-5.67a2 2 0 113.95 0A6 6 0 0116 8v6l3 2v1H1v-1l3-2V8a6 6 0 014.03-5.67zM12 18a2 2 0 11-4 0h4z" />
          </svg>

          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAd5avdba8EiOZH8lmV3XshrXx7dKRZvhx-A&s"
            alt="hiits and curves admin profile"
            className="hidden lg:block w-[40px] h-[40px] rounded-[40px] border-2 border-myBlack cursor-pointer"
          />

          <svg
            onClick={toggleMenu}
            fill="none"
            viewBox="0 0 24 24"
            height="1em"
            width="1em"
            className="text-[40px] text-white lmd:block lg:hidden"
          >
            <path
              fill="currentColor"
              d="M4 6a1 1 0 011-1h14a1 1 0 110 2H5a1 1 0 01-1-1zM4 18a1 1 0 011-1h14a1 1 0 110 2H5a1 1 0 01-1-1zM11 11a1 1 0 100 2h8a1 1 0 100-2h-8z"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
