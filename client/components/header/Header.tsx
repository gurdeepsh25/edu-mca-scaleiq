"use client";

import Link from "next/link";

import { useAuth } from "@/lib/auth-context";
import { usePathname } from "next/navigation";

// Components
import HeaderDropdown from "./header-dropdown";
import ThemeToggle from "../theme/theme-toggle";
import HeaderExamTimer from "./header-exam-timer";

// React Icons
import { RiUserSmileLine } from "react-icons/ri";
import { HiOutlineLogout } from "react-icons/hi";

const Divider = () => <div className="h-8 border border-border" />;

export const HeaderOption = ({
  icon: Icon,
  title,
  badge,
  link,
  onClick,
}: {
  icon?: React.ElementType;
  title?: string;
  badge?: string;
  link?: string;
  onClick?: () => void;
}) => (
  <Link
    href={link || "#"}
    prefetch={false}
    onClick={onClick}
    className="flex items-center justify-start gap-1 cursor-pointer select-none"
  >
    <div className="relative">
      {Icon && <Icon size={22} />}
      {badge && (
        <div className="absolute -right-1 -top-1 px-1.5 bg-primary text-white rounded-full text-[10px] font-semibold select-none">
          {badge}
        </div>
      )}
    </div>
    {title && <span className="text-sm">{title}</span>}
  </Link>
);

export default function Header() {
  const pathname = usePathname();

  const { logout } = useAuth();

  const isLiveExamPage =
    pathname.startsWith("/live-exams/") && pathname !== "/live-exams";

  return (
    <>
      <div className="bg-background sticky top-0 w-full h-16 border-b border-border flex items-center justify-center px-4 lg:px-8">
        <div className="w-full flex items-center justify-between gap-4">
          <div className="hidden lg:flex items-center justify-center gap-4">
            {isLiveExamPage && (
              <>
                <HeaderExamTimer />
                <span className="text-sm font-semibold">
                  EXM-2026-001 - Cloud Computing
                </span>
              </>
            )}
          </div>
          <div className="flex items-center justify-center gap-4">
            <HeaderDropdown
              mode="click"
              icon={RiUserSmileLine}
              title="Gurdeep Singh"
            >
              <div className="w-full flex flex-col gap-3">
                <span className="text-sm font-semibold">Your Account</span>
                <HeaderOption
                  icon={HiOutlineLogout}
                  title="Log Out"
                  onClick={logout}
                />
              </div>
            </HeaderDropdown>
            <Divider />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </>
  );
}
