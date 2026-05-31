"use client";

import { IoAddCircleOutline } from "react-icons/io5";
// Components
import Input from "../ui/Input";

const Box = ({ label }: { label?: string }) => (
  <div className="shrink-0 w-full p-2 bg-neutral-300 dark:bg-neutral-500 text-[#4A4A4A] dark:text-[#D6D6D6] rounded-lg flex items-center justify-center text-center text-base font-semibold cursor-pointer">
    {label}
  </div>
);

export default function SidebarAddQuestions() {
  return (
    <>
      <div className="w-full flex flex-col gap-2">
        <Input label="Subject" />
        <Input label="Title" />
        <Input type="number" label="Duration (In Minutes)" />
      </div>
      <div className="w-full grid grid-cols-4 gap-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <Box key={index} label="01" />
        ))}
        <div className="shrink-0 w-full p-2 bg-neutral-300 dark:bg-neutral-500 text-[#4A4A4A] dark:text-[#D6D6D6] rounded-lg flex items-center justify-center text-center cursor-pointer">
          <IoAddCircleOutline size={22} className="shrink-0" />
        </div>
      </div>
    </>
  );
}
