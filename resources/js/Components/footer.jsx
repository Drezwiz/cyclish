import { Link } from "@inertiajs/react";
import React from "react";


export default function Footer() {
  return (
    <div className="bg-gray-900 px-10 lg:px-40 py-10 lg:py-20">
      <div className="w-full flex flex-col lg:flex-row gap-10 justify-between text-gray-400">
        <div>
          <h4 className="text-white font-bold mb-4">CONTACT INFORMATION</h4>

          <ul className="flex flex-col">
            <li>
              <a
                href="mailto:cyclishkenya@gmail.com"
                target="_blank"
                className="font-bold text-white"
              >
                Email:{" "}
                <span className="text-gray-200 font-normal hover:text-blue-400">
                  cyclishkenya@gmail.com
                </span>
              </a>
            </li>
            <li>
              <a
                href="tel:+254742836404"
                target="_blank"
                className="font-bold text-white"
              >
                Phone:{" "}
                <span className="text-gray-200 font-normal hover:text-blue-400">
                  +254742836404
                </span>
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/254742836404"
                target="_blank"
                className="font-bold text-white"
              >
                WhatsApp:{" "}
                <span className="text-gray-200 font-normal hover:text-blue-400">
                  +254742836404
                </span>
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/cyclishkenya/"
                target="_blank"
                className="font-bold text-white"
              >
                Instagram:{" "}
                <span className="text-gray-200 font-normal hover:text-blue-400">
                  cyclishkenya
                </span>
              </a>
            </li>
            <li>
              <a
                href="https://twitter.com/cyclishkenya/"
                target="_blank"
                className="font-bold text-white"
              >
                Twitter:{" "}
                <span className="text-gray-200 font-normal hover:text-blue-400">
                  cyclishkenya
                </span>
              </a>
            </li>
            <li>
              <a
                href="https://web.facebook.com/cyclishke"
                target="_blank"
                className="font-bold text-white"
              >
                Facebook:{" "}
                <span className="text-gray-200 font-normal hover:text-blue-400">
                  cyclishkenya
                </span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">QUICK LINKS</h4>

          <ul className="flex flex-col text-gray-200">
            <li>
              <Link
                className="hover:text-white hover:font-bold transition-font"
                href={"/league/premier-league"}
              >
                Premier League
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-white hover:font-bold transition-font"
                href={"/league/la-liga"}
              >
                La Liga
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-white hover:font-bold transition-font"
                href={"/league/bundesliga"}
              >
                Bundesliga
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-white hover:font-bold transition-font"
                href={"/league/ligue-1"}
              >
                Ligue 1
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-white hover:font-bold transition-font"
                href={"/league/serie-a"}
              >
                Serie A
              </Link>
            </li>
            {/* <li>
              <Link
                className="hover:text-white hover:font-bold transition-font"
                href={"/league/other"}
              >
                Other
              </Link>
            </li> */}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">STORE POLICIES</h4>

          <ul className="flex flex-col text-gray-200">
            <li>
              <Link
                className="hover:text-white hover:font-bold transition-font"
                href={"/shipping-policy"}
              >
                Shipping Policy
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-white hover:font-bold transition-font"
                href={"/return-and-refund-policy"}
              >
                Return and Refund Policy
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-white hover:font-bold transition-font"
                href={"/privacy-policy"}
              >
                Privacy-policy
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-white hover:font-bold transition-font"
                href={"/terms-and-conditions"}
              >
                Terms and Conditions
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-white hover:font-bold transition-font"
                href={"/payments"}
              >
                Payments
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-white hover:font-bold transition-font"
                href={"/cancellations"}
              >
                Cancellations
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">ABOUT US</h4>

          <ul className="flex flex-col text-gray-200">
            <li>
              <Link
                className="hover:text-white hover:font-bold transition-font"
                href={"/about-us"}
              >
                Who are We?
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-white hover:font-bold transition-font"
                href={"/faqs"}
              >
                FAQs
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <p className="text-[12px] text-center text-gray-400 mt-10 lg:mt-20">
        Copyright © 2024. All Rights Reserved. Custom Jerseys Built By{" "}
        <a
          href="https://wa.me/254742836404"
          target="_blank"
          className="text-orange-500 font-bold hover:text-blue-400"
        >
          Isaac Newton Tingo
        </a>
      </p>
    </div>
  );
}
