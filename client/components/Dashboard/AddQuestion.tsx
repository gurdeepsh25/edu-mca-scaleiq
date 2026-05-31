"use client";

import Input from "../ui/Input";

import { HeaderOption } from "../header/Header";

// React Icons
import { IoAddCircleOutline } from "react-icons/io5";
import { IoMdRemoveCircleOutline } from "react-icons/io";
import { RiCheckboxBlankFill, RiCheckboxBlankLine } from "react-icons/ri";

const Option = ({ label }: { label?: string }) => (
  <div className="w-full font-semibold flex items-center gap-4">
    <RiCheckboxBlankLine size={22} className="shrink-0 mt-5 cursor-pointer" />
    <RiCheckboxBlankFill
      size={22}
      className="shrink-0 mt-5 cursor-pointer text-primary"
    />
    <Input required label={label} />
    <div className="mt-5 text-danger">
      <HeaderOption icon={IoMdRemoveCircleOutline} title="Remove" />
    </div>
  </div>
);

export default function AddQuestion() {
  return (
    <div className="w-full max-w-4xl flex flex-col items-start gap-1">
      <span className="text-lg font-semibold">Question 01</span>
      <Input required label="(Q1) Enter Question ..." />
      <div className="w-full flex flex-col gap-3 mt-4">
        {Array.from({ length: 2 }).map((_, index) => (
          <Option key={index} label="Option 1" />
        ))}
        <div className="w-full flex items-center">
          <div className="mt-2 ml-19 w-full border-2 border-border rounded-lg p-2 text-muted shadow-sm flex items-center gap-2">
            <IoAddCircleOutline size={22} className="shrink-0" />
            <span className="text-base font-semibold">Add Option</span>
          </div>
          <div className="w-full max-w-23"></div>
        </div>
      </div>
    </div>
  );
}
