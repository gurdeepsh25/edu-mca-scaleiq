"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SidebarOption({
  icon: Icon,
  label,
  link,
}: {
  icon?: React.ElementType;
  label?: string;
  link?: string;
}) {
  const pathname = usePathname();

  return (
    <Link
      href={link || "#"}
      prefetch={false}
      className={`w-full flex items-center justify-start gap-2 ${pathname === link ? "text-primary" : "text-[#4A4A4A] dark:text-[#D6D6D6]"}`}
    >
      {Icon && <Icon size={22} className="shrink-0" aria-hidden="true" />}
      <span className="text-base w-full line-clamp-1 font-semibold">
        {label}
      </span>
      {pathname === link && (
        <div className="shrink-0 w-2 h-2 bg-primary rounded-full"></div>
      )}
    </Link>
  );
}
