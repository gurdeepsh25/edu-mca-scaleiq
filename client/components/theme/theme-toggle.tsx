"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

// React Icons
import { CiDark, CiLight } from "react-icons/ci";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // Prevent hydration mismatch
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!mounted) {
    return <div className="h-6 w-6" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <div
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex items-center justify-center gap-1 cursor-pointer"
    >
      {isDark ? <CiLight size={22} /> : <CiDark size={22} />}
    </div>
  );
}
