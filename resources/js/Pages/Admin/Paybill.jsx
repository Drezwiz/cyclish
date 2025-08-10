import AdminLayout from "@/Layouts/admin-layout";
import LoadingData from "@/Components/loading-data";
import OverviewCard from "@/Components/overview-card";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import axios from "axios";
import moment from "moment";
import React, { useContext, useEffect, useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Head, usePage } from "@inertiajs/react";
import B2CModal from "@/Components/B2CModal";

export default function Paybill() {
  const { userData, activePath, setActivePath } = useContext(AppContext);
  const [loadingData, setLoadingData] = useState(false);
  const {paybill_balance,payments,auth}=usePage().props
    const [transactions, set_transactions] = useState(payments || []);
    const [send_modal, set_send_modal] = useState(false);
    const [phone_number, set_phone_number] = useState(false);
    const [processing, set_processing] = useState(false);
    const [amount, set_amount] = useState(false);
    const [password, set_password] = useState("");

  const title = `Admin Dashboard - Cyclish`;
  const description = `Have a look at your shop's performance`;

  useEffect(() => {
    setActivePath(window.location.href);
  }, []);

  const balanceIcon = (
    <svg
      fill="currentColor"
      viewBox="0 0 16 16"
     className="w-[60px] text-gray-100"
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

  const sendIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
       className="w-[60px] text-gray-100"
    >
      <path
        fill="currentColor"
        d="M236 198.65V240a12 12 0 0 1-24 0v-41.35A70.66 70.66 0 0 0 196 154v48.27a12 12 0 0 1-22 6.57l-10.67-16.3a7 7 0 0 1-.36-.58a8 8 0 0 0-14 7.77l22 33.66a12 12 0 1 1-20.08 13.14l-22.26-34c-.12-.19-.24-.38-.35-.58A32 32 0 0 1 172 168.3V68h-8a12 12 0 0 1 0-24h12a20 20 0 0 1 20 20v57.52a94.91 94.91 0 0 1 40 77.13M88 56a12 12 0 0 0-12-12H64a20 20 0 0 0-20 20v136a12 12 0 0 0 24 0V68h8a12 12 0 0 0 12-12m68.49 60.48a12 12 0 0 0-17-17L132 107V16a12 12 0 0 0-24 0v91l-7.51-7.52a12 12 0 0 0-17 17l28 28a12 12 0 0 0 17 0Z"
      ></path>
    </svg>
  );

  async function makePayment(e){
    try {
        e.preventDefault()
        set_processing(true)
        const url = `/api/payment/b2c/transfer`
        const newPhoneNumber = phone_number.startsWith("+")
            ? phone_number.substring(1)
            : phone_number.startsWith("0")
            ? "254" + phone_number.substring(1)
            : phone_number;
        const body = {
            phone_number:newPhoneNumber,
            amount,
            user_id:auth.user.id,
            password
        }
        const response = await axios.post(url,body)
        if(response.data.status=="Success"){
            toast.success("Payment made successfully")
        }else{
            toast.error(response.data.message)
        }
        set_processing(false)
        set_password("")
        set_phone_number("")
        set_amount("")
        set_send_modal(false)
    } catch (error) {
        set_processing(false)
        toast.error("An error occured")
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
      <div className="flex flex-col gap-4 sm:flex-row items-center justify-between">
              <div>
                  <h1
                      className={
                          "text-white text-[30px] lg:text-[40px] font-black"
                      }
                  >
                      Welcome Back {auth?.user?.first_name}{" "}
                      {auth?.user?.last_name}
                  </h1>

                  <h2 className="text-gray-400">
                      Have a look at your general shop statistics today
                  </h2>
              </div>
              </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 mt-10 gap-4">
        <OverviewCard
          title={"Paybill Balance"}
          content={`KSH. ${paybill_balance}`}
          icon={balanceIcon}
        />

        <OverviewCard
            className={"hover:scale-[1.02] trasition-transform duration-300 hover:border-2 hover:border-white"}
            title={"Withdraw cash"}
            content="Send To Mobile"
            icon={sendIcon}
            onClick={()=>set_send_modal(true)}
        />
      </div>

      <h2 className="text-white font-bold mt-10">Transaction History</h2>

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
                        Payment Mode
                    </th>
                    <th scope="col" className="px-6 py-3">
                        Transaction Type
                    </th>
                    <th scope="col" className="px-6 py-3">
                        Total Amount
                    </th>
                    <th scope="col" className="px-6 py-3">
                        Date
                    </th>
                    <th scope="col" className="px-6 py-3">
                        Status
                    </th>
                    <th scope="col" className="px-6 py-3">
                        M-Pesa Receipt No.
                    </th>
                    <th scope="col" className="px-6 py-3">
                        Description
                    </th>
                </tr>
            </thead>

            <tbody>
                {transactions.map((item, index) => (
                    <tr
                        key={item.id}
                        className="odd:bg-gray-900 even:bg-blue-900"
                    >
                        <td className="px-6 py-4">{index + 1}</td>
                        <td className="px-6 py-4">
                            {item.user?.first_name || item.first_name}{" "}
                            {item.user?.last_name || item.last_name}
                        </td>
                        <th
                            scope="row"
                            className="px-6 py-4 text-white underline"
                        >
                            <a href={`tel:+${item.phone_number}`}>
                                {item.phone_number || "N/A"}
                            </a>
                        </th>
                        <td
                            className={`px-6 py-4 ${
                                item.transaction_channel == "STK"
                                    ? "text-green-500"
                                    : "text-yellow-500"
                            }`}
                        >
                            {item.transaction_channel}
                        </td>
                        <td
                            className={`px-6 py-4 ${
                                item.transaction_type == "deposit"
                                    ? "text-green-500"
                                    : "text-red-500"
                            }`}
                        >
                            {item.transaction_type}
                        </td>
                        <td className="px-6 py-4">
                            KSH. {item.amount}
                        </td>
                        <td className="px-6 py-4">
                            {moment(item.created_at).format("lll")}
                        </td>
                        <td
                            className={`px-6 py-4 ${
                                item.status == 0
                                    ? "text-red-500"
                                    : "text-green-500"
                            }`}
                        >
                            {item.status == 0 ? "Not Paid" : "Paid"}
                        </td>

                        <td className={`px-6 py-4`}>
                            {item.mpesa_receipt_number || "..."}
                        </td>
                        <td className={`px-6 py-4`}>
                            {item.result_description || "..."}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
                
    {
        send_modal && <B2CModal password={password} set_password={set_password} phoneNumber={phone_number} setPhoneNumber={set_phone_number} processing={processing} makePayment={makePayment} set_send_modal={set_send_modal} amount={amount} set_amount={set_amount} />
    }
    </div>

    </AdminLayout>
  );
}
