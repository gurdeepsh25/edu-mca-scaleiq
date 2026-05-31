"use client";

import Link from "next/link";
import { ChangeEvent, KeyboardEvent, useState } from "react";
import { HiOutlineEye, HiOutlineEyeOff } from "react-icons/hi";

export default function Input({
  name,
  type = "text",
  label,
  error,
  value,
  disabled = false,
  required = false,
  forgotLink,
  icon: Icon,
  autoComplete,
  "aria-required": ariaRequired,
  "aria-describedby": ariaDescribedBy,
  onChange,
  onKeyDown,
}: {
  name?: string;
  type?: string;
  label?: string;
  error?: string;
  value?: string;
  disabled?: boolean;
  required?: boolean;
  forgotLink?: string;
  autoComplete?: string;
  icon?: React.ElementType;
  "aria-required"?: boolean;
  "aria-describedby"?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void;
}) {
  const id = name || label?.toLowerCase().replace(/\s+/g, "-") || "input";
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  // Generate describedBy IDs for accessibility
  const errorId = error ? `${id}-error` : undefined;
  const helpId = forgotLink ? `${id}-help` : undefined;
  const describedBy =
    [errorId, helpId, ariaDescribedBy].filter(Boolean).join(" ") || undefined;

  return (
    <div className="w-full flex flex-col items-start gap-2">
      <label
        htmlFor={id}
        className="text-xs font-semibold text-gray-500 dark:text-gray-400"
      >
        {label}
        {required && (
          <span className="text-red-500 ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <div className="w-full border-2 border-border rounded-lg p-2 flex items-center justify-start gap-2 transition-colors focus-within:border-primary bg-background">
        {Icon && (
          <Icon
            size={20}
            className={`shrink-0 ${value ? "text-primary" : "text-muted"}`}
            aria-hidden="true"
          />
        )}
        <input
          id={id}
          required={required}
          name={name}
          type={inputType}
          placeholder={label}
          value={value}
          onChange={onChange}
          disabled={disabled}
          autoComplete={autoComplete}
          aria-required={ariaRequired || required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onKeyDown={onKeyDown}
          className="w-full outline-none text-base bg-transparent"
        />
        {forgotLink && (
          <Link
            href={forgotLink}
            prefetch={false}
            className="py-1 px-2 rounded-lg bg-primary/25 text-xs font-semibold cursor-pointer shrink-0 hover:bg-primary/35 transition-colors"
            id={helpId}
          >
            Forgot Password?
          </Link>
        )}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="text-muted focus:outline-2 focus:outline-primary cursor-pointer p-1 rounded-md"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <HiOutlineEyeOff size={20} />
            ) : (
              <HiOutlineEye size={20} />
            )}
          </button>
        )}
      </div>
      {error && (
        <div
          id={errorId}
          role="alert"
          className="text-xs font-semibold text-danger"
          aria-live="polite"
        >
          {error}
        </div>
      )}
    </div>
  );
}
