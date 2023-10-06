// "use client";

// import React, { useState, useEffect } from "react";

// export const useScrollHeight = () => {
//   const [scrollPosition, setScrollPosition] = useState(window.scrollY);

//   const debounceFunction = (callback: any = () => {}, delay: number) => {
//     let timeout: any;
//     return (...args: any) => {
//       clearTimeout(timeout);
//       timeout = setTimeout(() => {
//         callback(...args);
//       }, delay);
//     };
//   };

//   useEffect(() => {
//     window.addEventListener("scroll", () => setScrollPosition(window.scrollY));

//     return () => {
//       window.removeEventListener("scroll", () => {});
//     };
//   }, []);

//   return { scrollPosition };
// };
