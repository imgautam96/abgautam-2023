"use client";

import React, { useRef, useEffect } from "react";
import { motion, useInView, useAnimation } from "framer-motion";

interface Props {
  children: JSX.Element;
  width?: "fit-content" | "100%";
  duration?: number;
  delay?: number;
  direction?: "left" | "right";
  overflowHidden?: boolean;
}

export const Reveal = ({
  children,
  width,
  duration = 0.5,
  delay = 0.25,
  overflowHidden = false,
}: Props) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView) mainControls.start("visible");
    // Animate here
  }, [isInView]);

  return (
    <div
      ref={ref}
      className={`relative p-0 m-0 ${overflowHidden && "overflow-hidden"}`}
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        style={{ margin: 0, padding: 0 }}
        initial="hidden"
        animate={mainControls}
        transition={{ duration, delay }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export const Slide = ({
  children,
  width,
  duration = 0.5,
  delay = 0.25,
  direction = "left",
}: Props) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView) mainControls.start("visible");
    // Animate here
  }, [isInView]);

  return (
    <div ref={ref} className="relative  p-0 m-0">
      <motion.div
        variants={{
          hidden: { opacity: 0, x: direction === "right" ? 75 : -75 },
          visible: { opacity: 1, x: 0 },
        }}
        initial="hidden"
        animate={mainControls}
        transition={{ duration, delay }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export const Scan = ({
  children,
  width,
  duration = 0.5,
  delay = 0.25,
}: Props) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView) mainControls.start("visible");
    // Animate here
  }, [isInView]);

  return (
    <div ref={ref} className="relative overflow-hidden  p-0 m-0">
      <motion.div
        variants={{
          hidden: { opacity: 0, height: 0 },
          visible: { opacity: 1, height: "unset" },
        }}
        style={{ margin: 0, padding: 0 }}
        initial="hidden"
        animate={mainControls}
        transition={{ duration, delay }}
      >
        {children}
      </motion.div>
    </div>
  );
};
