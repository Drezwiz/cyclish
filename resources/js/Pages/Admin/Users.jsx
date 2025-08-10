import AdminLayout from "@/Layouts/admin-layout";
import LoadingData from "@/Components/loading-data";
import OverviewCard from "@/Components/overview-card";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import { Head, usePage } from "@inertiajs/react";
import axios from "axios";
import moment from "moment";
import React, { useContext, useEffect, useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function Admin() {
  const { userData, activePath, setActivePath } = useContext(AppContext);
  const [loadingData, setLoadingData] = useState(false);
  const { auth, users, count } = usePage().props

  const [activeItem, setActiveItem] = useState(null);
  const [dropdown, setDropdown] = useState(false);

  const title = `Admin Dashboard - Cyclish`;
  const description = `Have a look at your shop's performance`;

  const dropdownRef = useRef(null);


  useEffect(() => {
    setActivePath(window.location.href);

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const balanceIcon = (
    <svg
      fill="currentColor"
      viewBox="0 0 16 16"
      className="w-[100px] text-gray-100"
    >
      <path
        fillRule="evenodd"
        d="M11 15a4 4 0 100-8 4 4 0 000 8zm5-4a5 5 0 11-10 0 5 5 0 0110 0z"
      />
      <path d="M9.438 11.944c.047.596.518 1.06 1.363 1.116v.44h.375v-.443c.875-.061 1.386-.529 1.386-1.207 0-.618-.39-.936-1.09-1.1l-.296-.07v-1.2c.376.043.614.248.671.532h.658c-.047-.575-.54-1.024-1.329-1.073V8.5h-.375v.45c-.747.073-1.255.522-1.255 1.158 0 .562.378.92 1.007 1.066l.248.061v1.272c-.384-.058-.639-.27-.696-.563h-.668zm1.36-1.354c-.369-.085-.569-.26-.569-.522 0-.294.216-.514.572-.578v1.1h-.003zm.432.746c.449.104.655.272.655.569 0 .339-.257.571-.709.614v-1.195l.054.012z" />
      <path d="M1 0a1 1 0 00-1 1v8a1 1 0 001 1h4.083c.058-.344.145-.678.258-1H3a2 2 0 00-2-2V3a2 2 0 002-2h10a2 2 0 002 2v3.528c.38.34.717.728 1 1.154V1a1 1 0 00-1-1H1z" />
      <path d="M9.998 5.083L10 5a2 2 0 10-3.132 1.65 5.982 5.982 0 013.13-1.567z" />
    </svg>
  );

  const usersIcon = (
    <svg
      viewBox="0 0 21 21"
      fill="currentColor"
      className="w-[100px] text-gray-100"
    >
      <g
        fill="none"
        fillRule="evenodd"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8.5 2.5a3 3 0 013 3v2a3 3 0 11-6 0v-2a3 3 0 013-3zm7 14v-.728c0-3.187-3.686-5.272-7-5.272s-7 2.085-7 5.272v.728a1 1 0 001 1h12a1 1 0 001-1z" />
        <path
          fill="currentColor"
          d="M12.52 2.678A3.001 3.001 0 0114.5 5.5v1c0 1.297-.848 2.581-2 3 .674-.919 1.01-2.086 1.01-3.5s-.331-2.523-.99-3.322zM17.5 17.5h1a1 1 0 001-1v-.728c0-2.17-1.71-3.83-3.847-4.667 0 0 2.847 2.395 1.847 6.395z"
        />
      </g>
    </svg>
  );

  const ordersIcon = (
    <svg
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
      className="w-[100px] text-gray-100"
    >
      <path stroke="none" d="M0 0h24v24H0z" />
      <path d="M9 17 A2 2 0 0 1 7 19 A2 2 0 0 1 5 17 A2 2 0 0 1 9 17 z" />
      <path d="M19 17 A2 2 0 0 1 17 19 A2 2 0 0 1 15 17 A2 2 0 0 1 19 17 z" />
      <path d="M5 17H3v-4M2 5h11v12m-4 0h6m4 0h2v-6h-8m0-5h5l3 5M3 9h4" />
    </svg>
  );

  const productsIcon = (
    <svg
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
      className="w-[100px] text-gray-100"
    >
      <path stroke="none" d="M0 0h24v24H0z" />
      <path d="M15 4l6 2v5h-3v8a1 1 0 01-1 1H7a1 1 0 01-1-1v-8H3V6l6-2a3 3 0 006 0" />
      <path d="M10.5 11H13l-1.5 5" />
    </svg>
  );

  function toggleDropdown(item) {
    setActiveItem(item);
    setDropdown(!dropdown);
  }

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setDropdown(false);
    }
  };

  return (
    <AdminLayout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />

        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={`${activePath}`} />
        <meta property="og:image" content={"/custom-jerseys-og-image.png"} />
      </Head>

      {loadingData && <LoadingData />}
      <Toaster />
      <Title className={"text-white"}>
        Welcome back {auth.user?.first_name} {auth.user?.last_name}
      </Title>
      <h2 className="text-gray-400">
        Have a look at your shop's statistics today
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 mt-10 gap-4">
        <OverviewCard
          title={"Total Users"}
          content={`${count}`}
          icon={usersIcon}
        />
      </div>

      <h2 className="text-white font-bold mt-10">User List</h2>

      <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4">
        <table className="w-full text-sm text-left rtl:text-right text-gray-200">
          <thead className="text-gray-100 bg-blue-900 ">
            <tr>
              <th scope="col" className="px-6 py-3">
                #
              </th>
              <th scope="col" className="px-6 py-3">
                Name
              </th>

              <th scope="col" className="px-6 py-3">
                Phone No.
              </th>

              <th scope="col" className="px-6 py-3">
                Email
              </th>

              <th scope="col" className="px-6 py-3">
                Login Method
              </th>

              <th scope="col" className="px-6 py-3">
                Date Joined
              </th>

              {/* <th scope="col" className="px-6 py-3">
                Action
              </th> */}
            </tr>
          </thead>

          <tbody>
            {users?.map((item, index) => (
              <tr key={item._id} className="odd:bg-gray-900 even:bg-blue-900">
                <td className="px-6 py-4">{index + 1}</td>
                <td className="px-6 py-4">
                  {item.first_name} {item.last_name}
                </td>
                <th scope="row" className="px-6 py-4 text-white underline">
                  {item.phone_number && (
                    <a href={`tel:+${item.phone_number}`}>+{item.phone_number}</a>
                  )}
                </th>
                <td className="px-6 py-4 text-white underline">
                  {" "}
                  <a href={`mailto:${item.email}`}>{item.email}</a>
                </td>
                <td className="px-6 py-4 text-white">
                  {item.login_method}
                </td>
                <td className="px-6 py-4">
                  {moment(item.created_at).format("lll")}
                </td>

                {/* <td className={`px-6 py-4 font-bold relative`}>
                  <svg
                    className="w-[30px] h-[30px] cursor-pointer"
                    onClick={() => toggleDropdown(item)}
                  >
                    <g fill="currentColor" fillRule="evenodd">
                      <path d="M11.5 10.5 A1 1 0 0 1 10.5 11.5 A1 1 0 0 1 9.5 10.5 A1 1 0 0 1 11.5 10.5 z" />
                      <path d="M11.5 5.5 A1 1 0 0 1 10.5 6.5 A1 1 0 0 1 9.5 5.5 A1 1 0 0 1 11.5 5.5 z" />
                      <path d="M11.5 15.5 A1 1 0 0 1 10.5 16.5 A1 1 0 0 1 9.5 15.5 A1 1 0 0 1 11.5 15.5 z" />
                    </g>
                  </svg>

                  {dropdown && activeItem._id == item._id && (
                    <ul
                      ref={dropdownRef}
                      className="bg-white rounded-lg text-gray-500 w-[200px] absolute right-10 shadow-lg"
                    >
                      <button
                        onClick={() => router.push(`admin/orders/${item._id}`)}
                        className="w-full text-left p-4 hover:bg-gray-100 border-b-[1px]"
                      >
                        View Details
                      </button>

                      <button
                        onClick={() =>
                          updateOrder(
                            item.status == 0 ? "paid" : "notPaid",
                            item._id
                          )
                        }
                        className="w-full text-left p-4 hover:bg-gray-100 border-b-[1px]"
                      >
                        Mark as {item.status == 0 ? "Paid" : "Not Paid"}
                      </button>

                      <button
                        onClick={() =>
                          updateOrder(
                            item.delivered == 0 ? "delivered" : "notDelivered",
                            item._id
                          )
                        }
                        className="w-full text-left p-4 hover:bg-gray-100 border-b-[1px]"
                      >
                        Mark as{" "}
                        {item.delivered == 0 ? "Delivered" : "Not Delivered"}
                      </button>

                      <button
                        onClick={() => updateOrder("delete", item._id)}
                        className="w-full text-left p-4 hover:bg-gray-100"
                      >
                        Delete
                      </button>
                    </ul>
                  )}
                </td> */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
