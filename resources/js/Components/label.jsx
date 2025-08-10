import { AppContext } from "@/Context/app-context";
import React, { useContext } from "react";

export default function Label({ myStyles, children }) {
  return (
    <p className={`text-sm text-gray-700 font-bold ${myStyles} `}>
      {children}
    </p>
  );
}
