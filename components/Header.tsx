"use client";

import { DEFAULT_MARGIN, NAV_TRANSITION } from "@/app/styles/constants";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Reveal, Scan } from "./Animations";
import { useOutsideClick } from "@/hooks/useOutsideClick";
import { useScrollDirection } from "@/hooks/useScrollDirection";

const Header = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  const { scrollDir } = useScrollDirection();

  const isHeaderVisible = scrollDir === "UP";

  const closeDropdown = () => {
    setShowDropdown((prev) => false);
  };

  const dropdownRef = useRef(null);
  useOutsideClick(dropdownRef, closeDropdown);

  return (
    <div
      className={`w-full flex justify-center bg-bgLight z-[1000000000000] border-b-[1px] border-UI2 fixed  ${
        isHeaderVisible ? "top-[0rem]" : "top-[-5rem]"
      } ${NAV_TRANSITION}`}
    >
      <nav
        className={`${DEFAULT_MARGIN} flex gap-6 items-center justify-between text-textBlack p-4 `}
      >
        {" "}
        <Reveal>
          <Link className="flex flex-col " href={"/"}>
            <Image
              className="h-8 w-auto"
              src="/svgs/logoHeader.svg"
              height={252.157}
              width={92}
              alt="NextSvg"
            />

            {/* <Reveal>
            <h1 className="text-body1 font-robotoMono">Abhishek Gautam</h1>
          </Reveal>
          <Reveal delay={0.6}>
            <p className="text-captionSmall font-robotoMono">
              UX & Product Designer
            </p>
          </Reveal> */}
          </Link>
        </Reveal>
        <div className="flex gap-6 items-center">
          <Reveal delay={0.8}>
            <Link href="/about" className="text-caption  ">
              About
            </Link>
          </Reveal>
          <Reveal delay={0.9}>
            <div>
              <button
                onClick={() => {
                  setShowDropdown((prev) => true);
                }}
                className="text-caption flex items-center pt-[0.12rem]"
                type="button"
              >
                Work
                <svg
                  className="w-2 h-2 ml-2.5 "
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 10 6"
                >
                  <path
                    stroke="#272727"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="m1 1 4 4 4-4"
                  />
                </svg>
              </button>
              {showDropdown && (
                <div
                  ref={dropdownRef}
                  className="z-10 transition absolute right-0 top-8 bg-bgLight border border-UI2 divide-y divide-UI2 rounded  w-56 "
                >
                  <Reveal overflowHidden delay={0.01}>
                    <div className="text-sm text-gray-900 dark:text-white flex items-center justify-between pr-4">
                      <p className="text-captionSmall  flex items-center   p-4">
                        Projects
                      </p>
                    </div>
                  </Reveal>
                  <ul>
                    <li>
                      <Reveal overflowHidden delay={0.1}>
                        <Link
                          href={"/case-studies/merg"}
                          onClick={() => {
                            setShowDropdown(false);
                          }}
                          className="flex items-center hover:bg-bgGrey2 cursor-pointer"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="8"
                            height="12"
                            viewBox="0 0 10 12"
                            fill="none"
                            className="rotate-[-90deg] ml-4"
                          >
                            <path
                              d="M5 0.666504V11.3332M5 11.3332L9 7.33317M5 11.3332L1 7.33317"
                              stroke="#A6A6A6"
                              stroke-width="1.3"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                          <p className="text-captionSmall text-textBlack flex items-center  p-4">
                            Merg
                          </p>
                        </Link>
                      </Reveal>
                    </li>
                    <li>
                      <Reveal overflowHidden delay={0.12}>
                        <Link
                          href={"/case-studies/sportsDapp"}
                          onClick={() => {
                            setShowDropdown(false);
                          }}
                          className="flex items-center hover:bg-bgGrey2 cursor-pointer"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="8"
                            height="12"
                            viewBox="0 0 10 12"
                            fill="none"
                            className="rotate-[-90deg] ml-4"
                          >
                            <path
                              d="M5 0.666504V11.3332M5 11.3332L9 7.33317M5 11.3332L1 7.33317"
                              stroke="#A6A6A6"
                              stroke-width="1.3"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                          <p className="text-captionSmall text-textBlack flex items-center   p-4">
                            Sports dAPP
                          </p>
                        </Link>
                      </Reveal>
                    </li>
                    <li>
                      <Reveal overflowHidden delay={0.13}>
                        <Link
                          href={"/case-studies/worksheets"}
                          onClick={() => {
                            setShowDropdown(false);
                          }}
                          className="flex items-center hover:bg-bgGrey2 cursor-pointer"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="8"
                            height="12"
                            viewBox="0 0 10 12"
                            fill="none"
                            className="rotate-[-90deg] ml-4"
                          >
                            <path
                              d="M5 0.666504V11.3332M5 11.3332L9 7.33317M5 11.3332L1 7.33317"
                              stroke="#A6A6A6"
                              stroke-width="1.3"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                          <p className="text-captionSmall text-textBlack flex items-center   p-4">
                            Worksheets
                          </p>
                        </Link>
                      </Reveal>
                    </li>
                  </ul>
                  <ul>
                    <li className="">
                      <Reveal overflowHidden delay={0.14}>
                        <Link
                          href={"mailto:abgautam.design@gmail.com"}
                          onClick={() => {
                            setShowDropdown(false);
                          }}
                          className="text-captionSmall  flex items-center  hover:bg-bgGrey2 cursor-pointer  p-4"
                        >
                          Get in touch
                        </Link>
                      </Reveal>
                    </li>
                  </ul>
                  <ul>
                    <li>
                      <Reveal overflowHidden delay={0.15}>
                        <Link
                          href={"resume.pdf"}
                          onClick={() => {
                            setShowDropdown(false);
                          }}
                          className="text-captionSmall flex items-center  hover:bg-bgGrey2 cursor-pointer  p-4"
                        >
                          Download resume
                        </Link>
                      </Reveal>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </nav>
    </div>
  );
};

export default Header;
