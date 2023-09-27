"use client";

import { DEFAULT_MARGIN } from "@/app/styles/constants";
import { useScrollHeight } from "@/hooks/useScrollHeight";
import Image from "next/image";
import Link from "next/link";

import { useState, useEffect, useRef, useMemo } from "react";

const Header = () => {
  const { scrollPosition } = useScrollHeight();

  const checkIfHeaderIsWhite = () => {
    if (window.location.pathname.includes("case-studies")) {
      return "text-textWhite";
    } else {
      return "text-textBlack";
    }
  };

  console.log(window.location.pathname);

  const showHeader = scrollPosition > 150 ? "bg-bgGrey1 border border-UI2" : "";

  return (
    <header
      className={`fixed w-full ${showHeader} transition ${checkIfHeaderIsWhite()} `}
    >
      <nav className={`${DEFAULT_MARGIN} mx-auto flex`}>
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">Your Company</span>
            <Image
              className="h-8 w-auto"
              src="/svgs/logo.svg"
              height={19.157}
              width={92}
              alt="NextSvg"
            />
          </Link>
        </div>
        <Link href="/work" className="text-button ">
          Work
        </Link>
        {/* <Link href="/process" className="text-button">
          Process
        </Link> */}
        <Link href="/about" className="text-button">
          About
        </Link>
        <Link href="/contact" className="text-button">
          Contact
        </Link>
      </nav>
    </header>
  );
};

export default Header;
