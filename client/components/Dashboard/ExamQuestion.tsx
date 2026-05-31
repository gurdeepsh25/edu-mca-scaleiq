import { RiCheckboxBlankCircleLine } from "react-icons/ri";

const Option = ({ label }: { label?: string }) => (
  <div className="w-full border border-border rounded-lg p-2 text-base font-semibold text-muted flex items-center gap-4 cursor-pointer hover:bg-border transition ease-in duration-300">
    <RiCheckboxBlankCircleLine size={16} className="shrink-0" />
    {label}
  </div>
);

export default function ExamQuestion() {
  return (
    <div className="w-full flex flex-col items-start gap-1">
      <span className="text-lg font-semibold">Question 01</span>
      <span className="text-base font-semibold">
        How many kinds of sentences are there in English grammar according to
        the structure or function? How many kinds of sentences are there in
        English grammar according to the structure or function? How many kinds
        of sentences are there in English grammar according to the structure or
        function?
      </span>
      <div className="w-full flex flex-col gap-3 mt-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Option
            key={index}
            label="exclamatory sentence exclamatory sentence exclamatory sentence exclamatory sentence exclamatory sentence exclamatory sentence exclamatory sentence exclamatory sentence exclamatory sentence"
          />
        ))}
      </div>
    </div>
  );
}
