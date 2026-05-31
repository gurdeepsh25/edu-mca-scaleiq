export default function SidebarContainer({
  heading,
  children,
}: {
  heading?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="w-full flex flex-col gap-3 select-none">
      <span className="w-full line-clamp-1 text-sm font-semibold text-[#4A4A4A] dark:text-[#D6D6D6]">
        {heading}
      </span>
      <div className="w-full flex flex-col gap-2">{children}</div>
    </div>
  );
}
