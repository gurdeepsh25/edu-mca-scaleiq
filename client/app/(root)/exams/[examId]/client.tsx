"use client";

// Components
import Button from "@/components/ui/Button";
import ExamQuestion from "@/components/Dashboard/ExamQuestion";

export default function Client() {
  return (
    <>
      <div className="max-w-4xl flex flex-col gap-8">
        <ExamQuestion />
        <div className="w-2/3 flex items-center justify-start gap-2">
          <Button variant="default" label="Skip this Question" />
          <Button variant="default" label="Previous" />
          <Button label="Next" />
          <Button label="Submit" />
        </div>
      </div>
    </>
  );
}
