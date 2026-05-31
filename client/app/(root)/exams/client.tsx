"use client";

import { useRouter } from "next/navigation";

// Components
import Button from "@/components/ui/Button";
import ExamCard from "@/components/Dashboard/ExamCard";

// React Icons
import { IoMdAdd } from "react-icons/io";

export default function Client() {
  const router = useRouter();

  return (
    <>
      <div className="w-full flex flex-col gap-6">
        <div className="w-full flex items-center justify-between gap-4">
          <span className="w-full text-xl font-semibold">Exams (5)</span>
          <div className="w-40">
            <Button
              icon={IoMdAdd}
              label="Add Exam"
              onClick={() => router.push("/exams/add-exam")}
            />
          </div>
        </div>
        <div className="w-full grid lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <ExamCard
              key={index}
              id="EXM-2026-001"
              subject="Cloud Computing"
              title="Cloud Computing Mid-Term Examination"
              duration="90 Min"
              type="MCQ + Descriptive"
              marks="100"
              questions="70"
              date="2026-05-28"
              time="9:30 - 11:00 AM"
            />
          ))}
        </div>
      </div>
    </>
  );
}
