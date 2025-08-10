import React from "react";
import ProfileSidebar from "./profile-side-bar";
import Container from "./container";

export default function ProfileContainer({ children }) {
  return (
    <div className="flex gap-10 mt-[100px] px-10 lg:px-20">
      <ProfileSidebar />

      <main className="w-full lg:w-[80%]">{children}</main>
    </div>
  );
}
