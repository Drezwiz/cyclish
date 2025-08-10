import { AppContext } from "@/Context/app-context";
import React, { useContext } from "react";
import secureLocalStorage from "react-secure-storage";
import { googleLogout } from "@react-oauth/google";
import { Link, router, usePage } from "@inertiajs/react";

export default function ProfileSidebar({ }) {
  const { setUserData } = useContext(AppContext);
  const { url } = usePage()

  const navs = [
    // {
    //   name: "Dashboard",
    //   navTo: "/profile",
    //   icon: (
    //     <svg viewBox="0 0 24 24" fill="currentColor" height="1em" width="1em">
    //       <path d="M19 5v2h-4V5h4M9 5v6H5V5h4m10 8v6h-4v-6h4M9 17v2H5v-2h4M21 3h-8v6h8V3M11 3H3v10h8V3m10 8h-8v10h8V11m-10 4H3v6h8v-6z" />
    //     </svg>
    //   ),
    // },
    {
      name: "My Account",
      navTo: "/profile",
      icon: (
        <svg viewBox="0 0 448 512" fill="currentColor" height="1em" width="1em">
          <path d="M272 304h-96C78.8 304 0 382.8 0 480c0 17.67 14.33 32 32 32h384c17.67 0 32-14.33 32-32 0-97.2-78.8-176-176-176zM48.99 464c7.9-63.1 61.81-112 127.01-112h96c65.16 0 119.1 48.95 127 112H48.99zM224 256c70.69 0 128-57.31 128-128S294.69 0 224 0 96 57.31 96 128c0 70.7 57.3 128 128 128zm0-208c44.11 0 80 35.89 80 80s-35.89 80-80 80-80-35.9-80-80c0-44.11 35.9-80 80-80z" />
        </svg>
      ),
    },
    {
      name: "Orders",
      navTo: "/profile/orders",
      icon: (
        <svg viewBox="0 0 512 512" fill="currentColor" height="1em" width="1em">
          <path
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={32}
            d="M314.56 48s-22.78 8-58.56 8-58.56-8-58.56-8a31.94 31.94 0 00-10.57 1.8L32 104l16.63 88 48.88 5.52a24 24 0 0121.29 24.58L112 464h288l-6.8-241.9a24 24 0 0121.29-24.58l48.88-5.52L480 104 325.13 49.8a31.94 31.94 0 00-10.57-1.8zM333.31 52.66a80 80 0 01-154.62 0"
          />
        </svg>
      ),
    },
    {
      name: "Saved Products",
      navTo: "/profile/saved-products",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          height="1em"
          width="1em"
        >
          <path d="M5 21h14a2 2 0 002-2V8a1 1 0 00-.29-.71l-4-4A1 1 0 0016 3H5a2 2 0 00-2 2v14a2 2 0 002 2zm10-2H9v-5h6zM13 7h-2V5h2zM5 5h2v4h8V5h.59L19 8.41V19h-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5H5z" />
        </svg>
      ),
    },
    // {
    //   name: "Settings",
    //   navTo: "/profile/settings",
    //   icon: (
    //     <svg viewBox="0 0 512 512" fill="currentColor" height="1em" width="1em">
    //       <path
    //         fill="none"
    //         stroke="currentColor"
    //         strokeLinecap="round"
    //         strokeLinejoin="round"
    //         strokeWidth={32}
    //         d="M262.29 192.31a64 64 0 1057.4 57.4 64.13 64.13 0 00-57.4-57.4zM416.39 256a154.34 154.34 0 01-1.53 20.79l45.21 35.46a10.81 10.81 0 012.45 13.75l-42.77 74a10.81 10.81 0 01-13.14 4.59l-44.9-18.08a16.11 16.11 0 00-15.17 1.75A164.48 164.48 0 01325 400.8a15.94 15.94 0 00-8.82 12.14l-6.73 47.89a11.08 11.08 0 01-10.68 9.17h-85.54a11.11 11.11 0 01-10.69-8.87l-6.72-47.82a16.07 16.07 0 00-9-12.22 155.3 155.3 0 01-21.46-12.57 16 16 0 00-15.11-1.71l-44.89 18.07a10.81 10.81 0 01-13.14-4.58l-42.77-74a10.8 10.8 0 012.45-13.75l38.21-30a16.05 16.05 0 006-14.08c-.36-4.17-.58-8.33-.58-12.5s.21-8.27.58-12.35a16 16 0 00-6.07-13.94l-38.19-30A10.81 10.81 0 0149.48 186l42.77-74a10.81 10.81 0 0113.14-4.59l44.9 18.08a16.11 16.11 0 0015.17-1.75A164.48 164.48 0 01187 111.2a15.94 15.94 0 008.82-12.14l6.73-47.89A11.08 11.08 0 01213.23 42h85.54a11.11 11.11 0 0110.69 8.87l6.72 47.82a16.07 16.07 0 009 12.22 155.3 155.3 0 0121.46 12.57 16 16 0 0015.11 1.71l44.89-18.07a10.81 10.81 0 0113.14 4.58l42.77 74a10.8 10.8 0 01-2.45 13.75l-38.21 30a16.05 16.05 0 00-6.05 14.08c.33 4.14.55 8.3.55 12.47z"
    //       />
    //     </svg>
    //   ),
    // },
  ];

  async function logout() {
    router.post("/logout")
    secureLocalStorage.clear();
    setUserData(null);
    googleLogout();
  }

  return (
    <div className="hidden lg:block w-[20%] bg-gray-100 h-full sticky top-[100px] rounded-lg shadow-lg">
      <div className="">
        {navs.map((item, i) => {
          const isActive = url === item.navTo;
          const linkStyles = isActive
            ? "bg-gray-30 text-black font-bold border-r-4"
            : "text-gray-900 bg-gray-50 hover:bg-gray-200";
          return (
            <Link
              href={item.navTo}
              key={i}
              className={`flex items-center gap-2 p-4 ${linkStyles}`}
            >
              {item.icon}
              {item.name}
            </Link>
          );
        })}
      </div>

      <button
        onClick={logout}
        className={`flex items-center gap-2 p-4 text-gray-900 bg-gray-50 hover:bg-gray-200 w-full border-t-[1px] border-t-gray-200`}
      >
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
          <path d="M14 8V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2h7a2 2 0 002-2v-2" />
          <path d="M7 12h14l-3-3m0 6l3-3" />
        </svg>
        Logout
      </button>
    </div>
  );
}
