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
  const [isExpanded, setIsExpanded] = useState(false);

  const { scrollDir } = useScrollDirection();

  const isHeaderVisible = scrollDir === "UP";

  const toggleDropdown = () => {
    setIsExpanded((prev) => !prev);
  };

  const closeDropdown = () => {
    setShowDropdown((prev) => false);
  };

  const dropdownRef = useRef(null);
  useOutsideClick(dropdownRef, closeDropdown);

  return (
    <div
      className={`w-full flex justify-center bg-bgDark  z-[1000000000000]  fixed  ${
        isHeaderVisible ? "top-[0rem]" : "top-[-5rem]"
      } ${NAV_TRANSITION}`}
    >
      <nav
        className={`${DEFAULT_MARGIN} flex gap-6 items-center justify-between text-textGrey p-4 `}
      >
        <Reveal>
          <Link className="flex flex-col " href={"/"}>
            <Image
              src="/images/headerLogo.png"
              height={0}
              width={130}
              // style={{ height: "1rem", width: "100%" }}
              alt="logo"
            />
          </Link>
        </Reveal>
        <div className="flex gap-6 items-center md:flex xs:hidden">
          <Reveal delay={0.8}>
            <a
              className="text-caption  "
              onClick={() => {
                window.scrollTo(0, 900);
              }}
            >
              Work
            </a>
          </Reveal>
          <Reveal delay={0.8}>
            <Link href="/about" className="text-caption  ">
              About me
            </Link>
          </Reveal>

          <Reveal delay={0.8}>
            <Link
              href={
                "https://drive.google.com/file/d/1mLxihRoDdtMH5847oYR9s6hscvCh9ssE/view?usp=sharing"
              }
              className="text-caption"
            >
              Resume
            </Link>
          </Reveal>
          <Reveal delay={0.8}>
            <Link
              href="mailto:abgautam.design@gmail.com"
              className="text-caption px-6 py-2 text-textWhite   hover:bg-bgLight hover:text-textBlack  transition rounded-sm border-[1px] border-solid border-textGrey"
            >
              Reach out
            </Link>
          </Reveal>
        </div>

        <div className="md:hidden xs:block">
          <button onClick={toggleDropdown}>
            <svg
              width="24px"
              height="24px"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 8H13.75M5 12H19M10.25 16L19 16"
                stroke="#fff"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>

          <div
            className="w-full absolute bg-bgDark top-16 right-0   overflow-hidden"
            style={{
              height: isExpanded ? "11rem" : 0,
              transition: "0.3s",
              backgroundColor: "rgba(0,0,0,0.2)",
              backdropFilter: "blur(80px)",
            }}
          >
            <div className="p-6 flex flex-col gap-2 items-end">
              <Reveal>
                <a
                  className="text-caption "
                  onClick={() => {
                    window.scrollTo(0, 900);
                    toggleDropdown();
                  }}
                >
                  Work
                </a>
              </Reveal>
              <Reveal>
                <Link
                  href="/about"
                  className="text-caption  "
                  onClick={toggleDropdown}
                >
                  About me
                </Link>
              </Reveal>

              <Reveal>
                <Link
                  href={
                    "https://drive.google.com/file/d/1mLxihRoDdtMH5847oYR9s6hscvCh9ssE/view?usp=sharing"
                  }
                  onClick={toggleDropdown}
                  className="text-caption"
                >
                  Resume
                </Link>
              </Reveal>
              <Reveal>
                <Link
                  href="mailto:abgautam.design@gmail.com"
                  onClick={toggleDropdown}
                  className="text-caption px-2 py-1 text-textWhite   hover:bg-bgLight hover:text-textBlack  transition rounded-sm border-[1px] border-solid border-textGrey"
                >
                  Reach out
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Header;
