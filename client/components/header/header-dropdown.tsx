"use client";

import { useEffect, useRef, useState } from "react";

// React Icons
import { IoIosArrowDown } from "react-icons/io";

export default function HeaderDropdown({
  mode = "hover",
  icon: Icon,
  title,
  children,
}: {
  mode?: "hover" | "click";
  icon?: React.ElementType;
  title?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [open, setOpen] = useState(false);
  const [alignRight, setAlignRight] = useState(false);

  const isClickMode = mode === "click";

  // outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    if (mode === "click") {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mode]);

  // collision detection
  useEffect(() => {
    if (!dropdownRef.current) return;

    const rect = dropdownRef.current.getBoundingClientRect();
    const overflowRight = rect.right > window.innerWidth;

    setAlignRight(overflowRight);
  }, [open]);

  return (
    <div
      ref={ref}
      className={`relative inline-block ${!isClickMode ? "group" : ""}`}
      onClick={() => {
        if (isClickMode) setOpen((prev) => !prev);
      }}
    >
      {/* Trigger */}
      <div className="flex items-center gap-1 cursor-pointer">
        {Icon && <Icon size={22} />}
        {title && <span className="text-sm select-none">{title}</span>}
        <IoIosArrowDown
          size={18}
          className={`transition-transform duration-200 ${
            isClickMode
              ? open
                ? "rotate-180"
                : "rotate-0"
              : "group-hover:rotate-180"
          }`}
        />
      </div>

      {/* Dropdown */}
      <div
        ref={dropdownRef}
        className={`
          absolute mt-2 w-52 min-h-6 p-4
          border border-neutral-300 dark:border-neutral-700
          shadow-xl rounded-xl bg-background transition-all

          ${alignRight ? "right-0" : "left-0"}

          ${
            isClickMode
              ? open
                ? "opacity-100 visible"
                : "opacity-0 invisible"
              : "opacity-0 invisible group-hover:opacity-100 group-hover:visible"
          }
        `}
      >
        {children}
      </div>
    </div>
  );
}
