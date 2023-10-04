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
    // <header
    // className={`fixed w-full ${showHeader} transition ${checkIfHeaderIsWhite()} `}
    <div className="w-full flex justify-center">
      <nav
        className={`${DEFAULT_MARGIN} z-[1000000000000] mt-6 flex  fixed rounded-[0.25rem] border border-1 border-[#E0E0E0] items-center backdrop-blur-[100px] `}
      >
        <div className="flex lg:flex-1 items-center gap-4">
          <Link href="/" className="-m-1.5 p-1.5">
            <Image
              className="h-8 w-auto"
              src="/svgs/logo.svg"
              height={19.157}
              width={92}
              alt="NextSvg"
            />
          </Link>
          <span className="text-button text-brandPrimary font-karla">
            UX & Product Designer.
          </span>
        </div>

        {/* <Link href="/process" className="text-button">
          Process
        </Link> */}
        <Link href="/about" className="text-button text-textBlack font-karla">
          About
        </Link>
        <Link href="/contact" className="text-button text-textBlack font-karla">
          Contact
        </Link>
      </nav>
    </div>
  );
};

export default Header;
