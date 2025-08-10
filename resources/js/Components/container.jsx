import React from "react";

export default function Container({ children, className }) {
  return (
    <div
      className={`mt-[100px] lg:mt-[100px] w-full px-6 lg:px-40 ${className}`}
    >
      {children}
    </div>
  );
}
