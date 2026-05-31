const Box = ({ label }: { label?: string }) => (
  <div className="shrink-0 w-full p-2 bg-neutral-300 dark:bg-neutral-500 text-[#4A4A4A] dark:text-[#D6D6D6] rounded-lg flex items-center justify-center text-center text-base font-semibold cursor-pointer">
    {label}
  </div>
);

export default function SidebarQuestions() {
  return (
    <div className="w-full grid grid-cols-4 gap-2">
      {Array.from({ length: 25 }).map((_, index) => (
        <Box key={index} label="01" />
      ))}
    </div>
  );
}
