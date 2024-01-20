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
      className={`w-full flex justify-center bg-bgDark  z-[1000000000000]  fixed  ${
        isHeaderVisible ? "top-[0rem]" : "top-[-5rem]"
      } ${NAV_TRANSITION}`}
    >
      <nav
        className={`${DEFAULT_MARGIN} flex gap-6 items-center justify-between text-textGrey p-4 `}
      >
        <Reveal>
          <Link className="flex flex-col " href={"/"}>
            <h3 className="text">Abhishek Gautam</h3>
          </Link>
        </Reveal>
        <div className="flex gap-6 items-center">
          <Reveal delay={0.8}>
            <a
              className="text-caption md:block xs:hidden "
              onClick={() => {
                window.scrollTo(0, 900);
              }}
            >
              Work
            </a>
          </Reveal>
          <Reveal delay={0.8}>
            <Link href="/about" className="text-caption md:block xs:hidden ">
              About me
            </Link>
          </Reveal>

          <Reveal delay={0.8}>
            <Link
              href={
                "https://drive.google.com/file/d/1mLxihRoDdtMH5847oYR9s6hscvCh9ssE/view?usp=sharing"
              }
              className="text-caption md:block xs:hidden"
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
      </nav>
    </div>
  );
};

export default Header;
