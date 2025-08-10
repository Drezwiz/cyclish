import React, { useContext } from "react";

export default function SecButton(props) {
  const { processing, disabled, onClick, textColor = "white" } = props;
  return (
    <button
      disabled={processing || disabled}
      onClick={onClick}
      className={`${
        props.className
      } h-[50px] shadow-btnShadow bg-gray-900 text-white transition-font ${textColor} ${
        processing || disabled
          ? `opacity-40`
          : ` hover:font-bold hover:bg-gray-700 hover:rounded-lg `
      }`}
    >
      {processing ? "Processing..." : props.children}
    </button>
  );
}
