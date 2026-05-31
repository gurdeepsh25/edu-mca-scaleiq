import Link from "next/link";
import Image from "next/image";
import img from "@/public/logo.svg";

export default function Logo() {
  return (
    <Link href="/" aria-label="ScaleIQ" className="flex items-center gap-2 select-none">
      <Image src={img} alt="ScaleIQ" className="h-8 w-8" />
      <span className="font-semibold text-base">ScaleIQ</span>
    </Link>
  );
}
