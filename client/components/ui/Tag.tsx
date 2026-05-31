import { GoDotFill } from "react-icons/go";

export default function Tag({ label }: { label?: string }) {
  return (
    <div className="shrik-0 p-1 pr-1.5 rounded-lg text-primary bg-primary/15 flex items-center gap-1 shadow-sm">
      <GoDotFill size={12} />
      <span className="text-[12px] font-semibold">{label}</span>
    </div>
  );
}
