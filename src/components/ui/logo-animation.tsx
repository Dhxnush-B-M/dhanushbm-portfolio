"use client";

import { motion } from "motion/react";
import { useState } from "react";

export const AnimatedLogo = ({
  theme,
  className,
  onClick,
}: {
  theme: "dark" | "light";
  className?: string;
  onClick?: () => void;
}) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
    setIsAnimating(true);
  };

  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 375 375"
      className={className}
    >
      <rect
        width="400%"
        height="400%"
        fill="transparent"
        onClick={handleClick}
      />

      {/* Signature D */}
      <motion.path
        d="M 82 96 C 102 68, 134 62, 138 86 C 130 156, 118 228, 104 294 C 98 320, 64 316, 66 290 C 68 264, 112 272, 152 288 C 224 316, 304 274, 308 182 C 312 94, 236 54, 146 70 C 116 76, 104 94, 122 114"
        fill="none"
        stroke={theme === "dark" ? "lightgray" : "grey"}
        strokeWidth="20"
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeDasharray="1200"
        strokeDashoffset="2400"
        initial={{
          strokeDashoffset: isAnimating ? 2400 : 0,
        }}
        animate={{
          strokeDashoffset: isAnimating ? 0 : 2400,
        }}
        transition={{
          duration: 2.4,
          ease: "easeInOut",
        }}
        style={{
          transition: "stroke 0.5s ease-in-out",
        }}
        onClick={handleClick}
      />
    </motion.svg>
  );
};
