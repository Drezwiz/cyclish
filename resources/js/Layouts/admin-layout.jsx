import AdminHeader from "@/Components/admin-header";
import AdminSidebar from "@/Components/admin-side-bar";
import React from "react";


export default function AdminLayout({ children }) {
  return (
    <div className="bg-gray-900">
      <AdminHeader />

      <div className="flex justify-between">
        <AdminSidebar />

        <div className="w-full lg:w-[80%] ml-auto mt-[70px] p-6 lg:p-10 min-h-screen">
          {children}
        </div>
      </div>
    </div>
  );
}
