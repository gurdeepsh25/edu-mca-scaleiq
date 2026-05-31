"use client";

import { useEffect, useRef, useState } from "react";

// React Icons
import { IoIosArrowDown } from "react-icons/io";
import { IoCloseCircle } from "react-icons/io5";

export default function Selector({
  icon: Icon,
  label,
  required = false,
  wordLimit,
  error,
  showSearch = false,
  options = [],
  value,
  onChange,
  defaultValue,
  id,
  ghost = false,
  sort = true,
  compact = false,
  disabled = false,
}: {
  icon?: React.ElementType;
  label?: string;
  required?: boolean;
  wordLimit?: boolean | string;
  error?: boolean | string;
  showSearch?: boolean;
  options: { label?: string; icon?: React.ElementType }[];
  value?: string;
  onChange: (value: string) => void;
  defaultValue?: string;
  id?: string;
  ghost?: boolean;
  sort?: boolean;
  compact?: boolean;
  disabled?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filteredOptions = (
    sort
      ? options
          .slice()
          .sort((a, b) => (a.label || "").localeCompare(b.label || ""))
      : options
  ).filter((option) =>
    (option.label || "").toLowerCase().includes(search.toLowerCase()),
  );

  const dropdownRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isOpen && dropdownRef.current) {
      dropdownRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [isOpen]);

  useEffect(() => {
    if (!value && defaultValue) {
      onChange(defaultValue);
    }
  }, [defaultValue, value, onChange]);

  return (
    <div
      id={id}
      ref={ref}
      className="w-full flex flex-col items-start justify-start gap-1 select-none"
    >
      {!ghost ? (
        <span className="text-xs font-semibold line-clamp-1">
          {value ? (
            label
          ) : required ? (
            <span className="text-red-600 dark:text-red-400 text-[10px]">
              * Required
            </span>
          ) : (
            <span className="text-gray-500 dark:text-gray-400 text-[10px]">
              Optional
            </span>
          )}{" "}
          {wordLimit && (
            <span className="text-gray-500 text-[10px]">
              {typeof wordLimit === "string"
                ? `(Word limit: ${wordLimit})`
                : ""}
            </span>
          )}
        </span>
      ) : null}
      <div
        onClick={() => setIsOpen((prev) => !prev)}
        className={`${
          disabled
            ? "bg-gray-100 dark:bg-transparent"
            : "bg-transparent cursor-pointer"
        } relative w-full border-gray-300 dark:border-white/10 rounded-md flex items-center gap-2 transition ease-in duration-300 ${
          compact ? "" : "p-2 border"
        }`}
      >
        {Icon && (
          <Icon
            size={20}
            className={`shrink-0 transition ease-in duration-300 ${
              value ? "text-green-500 dark:text-green-400" : ""
            }`}
          />
        )}
        <span
          className={`w-full text-base line-clamp-1 ${
            value ? "" : "text-gray-500 dark:text-gray-400"
          }`}
        >
          {value ? <span className="capitalize">{value}</span> : label}
        </span>
        {!disabled && (
          <>
            <IoIosArrowDown
              size={16}
              className={`transition-transform duration-200 shrink-0 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
            {value && !required && (
              <IoCloseCircle
                size={16}
                onClick={(e) => {
                  e.stopPropagation();
                  onChange("");
                }}
                className="shrink-0 text-gray-500 dark:text-gray-400 hover:opacity-80 transition-opacity cursor-pointer"
              />
            )}
            {isOpen && (
              <div
                ref={dropdownRef}
                className="absolute top-full mt-0.5 -ml-2 w-full bg-background dark:bg-neutral-700 border-b border-l border-r border-gray-300 dark:border-white/10 rounded-b-md shadow-md z-50 max-h-56 overflow-y-auto py-2 pb-4"
                onClick={(e) => e.stopPropagation()}
              >
                {showSearch && (
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search"
                    className="w-full text-xs border-t border-b border-gray-300 dark:border-white/10 placeholder-gray-500 dark:placeholder-gray-400 px-4 py-2.5 outline-none bg-transparent"
                  />
                )}
                <p className="text-xs font-semibold px-4 pt-4 pb-2 text-gray-500 dark:text-gray-400">
                  {label}
                </p>
                {filteredOptions.map((option, index) => {
                  const OptionIcon = option.icon;
                  return (
                    <div
                      key={index}
                      onClick={(e: React.MouseEvent<HTMLDivElement>) => {
                        e.stopPropagation();
                        onChange(option.label || "");
                        setIsOpen(false);
                        setSearch("");
                      }}
                      className={`px-4 py-2 cursor-pointer flex items-center justify-start gap-2 ${
                        value === option.label
                          ? "bg-primary text-white"
                          : "hover:bg-gray-200 dark:hover:bg-white/20 text-black dark:text-white"
                      }`}
                    >
                      {OptionIcon && (
                        <OptionIcon size={16} className="shrink-0" />
                      )}
                      <span className="text-xs capitalize">{option.label}</span>
                    </div>
                  );
                })}
              </div>
            )}{" "}
          </>
        )}
      </div>
      {error && (
        <span className="text-xs text-red-600 dark:text-red-400 line-clamp-2">
          {typeof error === "string" ? error : ""}
        </span>
      )}
    </div>
  );
}
