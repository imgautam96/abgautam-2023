// "use client";

// import { useEffect, useMemo, useState } from "react";

// export const useDarkMode = () => {
//   const [isDarkMode, setIsDarkMode] = useState(
//     (window.matchMedia &&
//       window.matchMedia("(prefers-color-scheme: dark)").matches) ||
//       false
//   );

//   useEffect(() => {
//     const isDarkModeEnabled =
//       window.matchMedia &&
//       window.matchMedia("(prefers-color-scheme: dark)").matches;

//     setIsDarkMode(isDarkModeEnabled);
//   }, []);

//   const toggleDarkMode = () => {
//     if (isDarkMode) {
//       document.documentElement.classList.remove("dark");
//     } else {
//       console.log("asdasdasd");
//       document.documentElement.classList.add("dark");
//     }
//   };
//   return { isDarkMode, toggleDarkMode };
// };
