import AdminLayout from "@/Layouts/admin-layout";
import Line from "@/Components/line";
import LoadingData from "@/Components/loading-data";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import axios from "axios";
import moment from "moment";
import React, { useContext, useEffect, useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Head, Link } from "@inertiajs/react";

export default function Admin() {
  const { userData, activePath, setActivePath } = useContext(AppContext);
  const [loadingData, setLoadingData] = useState(true);

  const [products, setProducts] = useState([]);
  const [order, setOrder] = useState();

  const title = `Admin Dashboard - Cyclish`;
  const description = `Have a look at your shop's performance`;


  useEffect(() => {
    setActivePath(window.location.href);

  }, []);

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

  const addIcon = (
    <svg fill="none" viewBox="0 0 24 24" className="w-[100px] text-gray-100">
      <path
        fill="currentColor"
        d="M12 6a1 1 0 011 1v4h4a1 1 0 110 2h-4v4a1 1 0 11-2 0v-4H7a1 1 0 110-2h4V7a1 1 0 011-1z"
      />
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M5 22a3 3 0 01-3-3V5a3 3 0 013-3h14a3 3 0 013 3v14a3 3 0 01-3 3H5zm-1-3a1 1 0 001 1h14a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v14z"
        clipRule="evenodd"
      />
    </svg>
  );

  async function getOrder(_id) {
    try {
      const url = `${process.env.API_ENDPOINT}/api/orders/get-one/${_id}`;
      const headers = {
        "auth-token": userData?.token,
      };
      const response = await axios.get(url, { headers });
      setLoadingData(false);
      if (response.data.status == "Success") {
        setOrder(response.data.data.order);
        setProducts(response.data.data.orderItems);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      setLoadingData(false);

      toast.error("An error occured while getting orders");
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

      <div className="w-full">
        <Title className={"text-white"}>Order Details</Title>
        <Line />

        <div className="text-gray-400">
          <p>
            Order Number:{" "}
            <strong className="text-white">{order?.referenceNumber}</strong>
          </p>
          <p>
            Order Date:{" "}
            <strong className="text-white">
              {order && order.created_at
                ? moment(order.created_at).format("lll")
                : ""}
            </strong>
          </p>
          <p>
            Total Items:{" "}
            <strong className="text-white">{products.length}</strong>
          </p>
          <p>
            Total Cost:{" "}
            <span className="font-bold text-white">KSH. {order?.amount}</span>
          </p>
        </div>

        <h2 className="font-bold mb-4 mt-4 text-gray-100">
          Items in your order
        </h2>

        <div className="flex flex-col gap-4 text-gray-400">
          {products.map((item) => (
            <Link
              href={`/jersey/${item.product.slug}`}
              className="w-full rounded-lg lg:h-[250px] flex justify-between border-[1px] border-gray-700 hover:bg-blue-950 hover:scale-[1.02] transition-transform duration-300 hover:text-myBlue"
              key={item._id}
            >
              <div className="flex flex-col lg:flex-row gap-4 w-full">
                <img
                  className="hover:scale-[1.02] transition-transform duration-300 w-full lg:w-[250px] bg-blue-950"
                  src={item.product.images[0].url[0]}
                  alt={item.product.name}
                  objectFit="contain"
                />

                <div className="p-4 flex flex-col justify-between">
                  <h4 className="font-bold text-white">{item.product.name}</h4>

                  <div>
                    <p>
                      Quantity:{" "}
                      <strong className="text-white">{item.quantity}</strong>
                    </p>
                    <p>
                      Color:{" "}
                      <strong className="text-white">{item.color}</strong>
                    </p>
                    <p>
                      Size: <strong className="text-white">{item.size}</strong>
                    </p>
                    <p>
                      Material:{" "}
                      <strong className="text-white">{item.material}</strong>
                    </p>
                    <p className="lg:hidden">
                      Price:{" "}
                      <strong className="text-white">{item.amount}</strong>
                    </p>
                  </div>

                  <div className="flex flex-col lg:flex-row gap-2 mt-4 lg:mt-0">
                    <div
                      className={`text-white rounded-sm px-10 h-[30px] flex items-center justify-center text-sm ${item.status == 0 ? "bg-red-500" : "bg-green-400"
                        }`}
                    >
                      {item.status == 0 ? "Not Paid" : "Paid"}
                    </div>

                    <div
                      className={`text-white rounded-sm px-10 h-[30px] lg:w-[200px] flex items-center justify-center text-sm ${item.delivered == 0 ? "bg-red-500" : "bg-green-400"
                        }`}
                    >
                      {item.delivered == 0 ? "Not Delivered" : "Delivered"}
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden p-4 lg:flex flex-col justify-between">
                <h4 className="font-black text-[20px] text-white">
                  KSH. {item.amount}
                </h4>
              </div>
            </Link>
          ))}
        </div>

        {order?.status == 1 && (
          <div className="flex flex-col lg:flex-row gap-4 text-gray-400">
            <div className="w-full rounded-lg flex justify-between border-[1px] border-gray-700 p-4 mt-4">
              <div>
                <h2 className="font-bold mb-4 mt-4 text-white">
                  Payment Information
                </h2>
                <p className="mt-4">
                  Payment Method:{" "}
                  <strong className="text-white">
                    {order?.paymentMethod || "M-Pesa"}
                  </strong>
                </p>
                <p className="">
                  Phone Number:{" "}
                  <strong className="text-white">{order?.phoneNumber}</strong>
                </p>
                <p className="">
                  Email:{" "}
                  <strong className="text-white">
                    {order?.email || order?.user.email}
                  </strong>
                </p>
                {/* <p className="">
                  Items Total: <strong className="text-white">KSH. {order?.amount}</strong>
                </p> */}
                {/* <p className="">
                  Discount: <strong className="text-white">KSH. {order?.amount}</strong>
                </p>
                <p className="">
                  Delivery Cost: <strong className="text-white">KSH. {order?.amount}</strong>
                </p> */}
                <p className="">
                  Total Cost:{" "}
                  <strong className="text-white">KSH. {order?.amount}</strong>
                </p>
              </div>
            </div>

            {/* <div className="w-full rounded-lg h-[250px] flex justify-between border-[1px] border-gray-200 p-4 mt-4">
              <div>
                <h2 className="font-bold mb-4 mt-4">Delivery Address</h2>
                <p className="mt-4">
                  Delivery Method: <strong className="text-white"></strong>
                </p>
              </div>
            </div> */}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
