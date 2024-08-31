import React, { useEffect } from "react";

export const useCustomPointer = () => {
  // useEffect(() => {
  //   if (typeof document !== undefined) {
  //     var cursor = document.querySelector(".cursor");
  //     var cursorinner = document.querySelector(".cursor2");
  //     var a = document.querySelectorAll("a");
  //     var buttons = document.querySelectorAll("button");
  //     document.addEventListener("mousemove", function (e) {
  //       var x = e.clientX;
  //       var y = e.clientY;
  //       cursor.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`;
  //     });
  //     document.addEventListener("mousemove", function (e) {
  //       var x = e.clientX;
  //       var y = e.clientY;
  //       cursorinner.style.left = x + "px";
  //       cursorinner.style.top = y + "px";
  //     });
  //     document.addEventListener("mousedown", function () {
  //       cursor.classList.add("click");
  //       cursorinner.classList.add("cursorinnerhover");
  //     });
  //     document.addEventListener("mouseup", function () {
  //       cursor.classList.remove("click");
  //       cursorinner.classList.remove("cursorinnerhover");
  //     });
  //   }
  //   a.forEach((item) => {
  //     item.addEventListener("mouseover", () => {
  //       cursor.classList.add("hover");
  //     });
  //     item.addEventListener("mouseleave", () => {
  //       cursor.classList.remove("hover");
  //     });
  //   });
  //   buttons.forEach((item) => {
  //     item.addEventListener("mouseover", () => {
  //       cursor.classList.add("hover");
  //     });
  //     item.addEventListener("mouseleave", () => {
  //       cursor.classList.remove("hover");
  //     });
  //   });
  //   return () => {
  //     document.removeEventListener("mouseup", () => {});
  //     document.removeEventListener("mousedown", () => {});
  //     document.removeEventListener("mousemove", () => {});
  //   };
  // }, []);
};
