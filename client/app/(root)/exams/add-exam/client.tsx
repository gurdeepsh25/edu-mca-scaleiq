"use client";

// Components
import Button from "@/components/ui/Button";
import AddQuestion from "@/components/Dashboard/AddQuestion";

export default function Client() {
  return (
    <div className="w-full flex flex-col gap-8">
      <div className="w-full sticky top-24 p-2 flex items-center justify-center gap-4">
        <div className="w-full max-w-xl flex items-center gap-2">
          <Button variant="default" label="Previous" />
          <Button label="Next" />
          <Button label="Save Draft" />
          <Button label="Publish Exam" />
        </div>
      </div>
      <AddQuestion />
    </div>
  );
}
