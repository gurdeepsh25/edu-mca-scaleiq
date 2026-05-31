"use client";

import Logo from "@/components/Logo";
import Link from "next/link";
// import Image from "next/image";
// import img from "@/public/bgs/3.png";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="w-full h-screen flex items-center justify-center sm:bg-border">
        <div className="w-full h-full hidden lg:flex bg-border">
          {/* <Image
            src={img}
            alt="img1"
            loading="eager"
            className="object-cover"
          /> */}
        </div>
        <main className="lg:border-l border-border sm:bg-background sm:rounded-lg sm:shadow-sm w-full max-w-md p-8 flex flex-col justify-between gap-6">
          <div className="w-full flex flex-col gap-6">
            {/* <Link
              href="/"
              prefetch={false}
              className="flex items-center justify-start gap-1 cursor-pointer select-none"
            >
              <IoIosArrowBack size={16} />
              <span className="font-semibold text-sm">Back to home</span>
            </Link> */}
            <Logo />
            <span className="text-sm text-muted font-semibold">
              Sign in to securely access your examinations and results.
            </span>
            {children}
          </div>
          <footer className="w-full flex flex-col">
            <span className="text-[12px] text-muted text-center">
              By signing in to ScaleIQ, you agree to our{" "}
            </span>
            <span className="text-[12px] text-muted text-center">
              <Link
                href="/terms-of-service"
                prefetch={false}
                className="underline"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy-policy"
                prefetch={false}
                className="underline"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </footer>
        </main>
        <div className="w-full h-full hidden lg:flex bg-border">
          {/* <Image
            src={img}
            alt="img1"
            loading="eager"
            className="object-cover"
          /> */}
        </div>
      </div>
    </>
  );
}
