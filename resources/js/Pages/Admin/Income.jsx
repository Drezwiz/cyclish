import AdminLayout from "@/Layouts/admin-layout";
import LoadingData from "@/Components/loading-data";
import OverviewCard from "@/Components/overview-card";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import axios from "axios";
import moment from "moment";
import React, { useContext, useEffect, useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Head } from "@inertiajs/react";

export default function Admin() {
  const { userData, activePath, setActivePath } = useContext(AppContext);
  const [loadingData, setLoadingData] = useState(false);

  const [sale, setSale] = useState(4500);
  const [users, setUsers] = useState(46);
  const [products, setProducts] = useState(77);
  const [orders, setOrders] = useState({
    total: 23,
    data: [],
  });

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

  function toggleDropdown(item) {
    setActiveItem(item);
    setDropdown(!dropdown);
  }

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setDropdown(false);
    }
  };

  async function getOrders() {
    try {
      const headers = {
        "auth-token": userData.token,
      };
      const url = `${process.env.API_ENDPOINT}/api/orders?user_id=${userData._id}`;
      const response = await axios.get(url, { headers });
      if (response.data.status === "Success") {
        setOrders(response.data.data);
      } else {
        toast.error(response.data.message);
      }
      setLoadingData(false);
    } catch (error) {
      setLoadingData(false);
      toast.error("An error occure while getting orders");
    }
  }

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
        Welcome back {userData?.firstName} {userData?.lastName}
      </Title>
      <h2 className="text-gray-400">
        Have a look at your shop's statistics today
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 mt-10 gap-4">
        <OverviewCard
          title={"Total Income"}
          content={`KSH. ${orders.income}`}
          icon={balanceIcon}
        />
      </div>

      <h2 className="text-white font-bold mt-10">Order History</h2>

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
                Order Items
              </th>
              <th scope="col" className="px-6 py-3">
                Total Amount
              </th>
              <th scope="col" className="px-6 py-3">
                Date
              </th>
              <th scope="col" className="px-6 py-3">
                Payment
              </th>
            </tr>
          </thead>

          <tbody>
            {orders.data.map((item, index) => (
              <tr key={item._id} className="odd:bg-gray-900 even:bg-blue-900">
                <td className="px-6 py-4">{index + 1}</td>
                <td className="px-6 py-4">
                  {item.user.firstName} {item.user.lastName}
                </td>
                <th scope="row" className="px-6 py-4 text-white underline">
                  <a href={`tel:+${item.phoneNumber}`}>+{item.phoneNumber}</a>
                </th>
                <td className="px-6 py-4">{item.orderItemsNumber}</td>
                <td className="px-6 py-4">KSH. {item.amount}</td>
                <td className="px-6 py-4">
                  {moment(item.created_at).format("lll")}
                </td>
                <td
                  className={`px-6 py-4 ${item.status == 0 ? "text-red-500" : "text-green-500"
                    }`}
                >
                  {item.status == 0 ? "Not Paid" : "Paid"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
