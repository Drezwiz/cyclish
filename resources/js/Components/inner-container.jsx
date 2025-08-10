import React from "react";

export default function InnerContainer({ children, className }) {
  return (
    <div className={`px-6 lmd:px-10 lg:px-40 ${className}`}>{children}</div>
  );
}
