import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onClick"
> {
  icon?: React.ElementType;
  label?: string;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "default";
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  "aria-disabled"?: boolean;
  "aria-describedby"?: string;
}

export default function Button({
  icon: Icon,
  label,
  type = "button",
  variant = "primary",
  loading = false,
  disabled = false,
  onClick,
  "aria-disabled": ariaDisabled,
  "aria-describedby": ariaDescribedBy,
  ...rest
}: ButtonProps) {
  const isDisabled = loading || disabled;

  const baseStyles =
    "w-full flex items-center justify-center gap-2 border rounded-lg border-border p-3 outline-none shadow-sm transition-all duration-150 focus:ring-2 focus:ring-primary focus:ring-offset-2";

  const activeStyles = !isDisabled
    ? "active:opacity-80 active:scale-[0.98] cursor-pointer hover:shadow-lg"
    : "opacity-50 cursor-not-allowed";

  const variantStyles =
    variant === "primary"
      ? "bg-primary text-white hover:bg-primary/90"
      : "bg-transparent hover:bg-gray-50 dark:hover:bg-white/10";

  return (
    <button
      {...rest}
      type={type}
      disabled={isDisabled}
      onClick={!isDisabled ? onClick : undefined}
      aria-disabled={ariaDisabled || isDisabled}
      aria-describedby={ariaDescribedBy}
      aria-label={!label ? "button" : undefined}
      className={`${baseStyles} ${variantStyles} ${activeStyles}`}
    >
      {loading ? (
        <>
          <div
            className="w-5 h-5 border-2 border-t-transparent border-current rounded-full animate-spin"
            aria-hidden="true"
          />
          <span className="sr-only">Please wait</span>
        </>
      ) : (
        <>
          {Icon && <Icon size={18} className="shrink-0" aria-hidden="true" />}
          <span className="text-sm font-semibold line-clamp-1">{label}</span>
        </>
      )}
    </button>
  );
}
