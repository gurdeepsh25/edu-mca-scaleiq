import { HeaderOption } from "../header/Header";

// React Icons
import { TbBookmarkEdit } from "react-icons/tb";
import { RiRestartLine } from "react-icons/ri";
import { IoCloudDoneOutline } from "react-icons/io5";
import {
  MdOutlineDelete,
  MdOutlineDoneAll,
  MdOutlineReportProblem,
} from "react-icons/md";

const Option = ({ label }: { label?: string }) => (
  <div className="bg-border max-w-full line-clamp-1 px-3 py-1 rounded-lg border border-border text-[12px] font-semibold text-[#4A4A4A] dark:text-[#D6D6D6]">
    {label}
  </div>
);

export default function ExamCard({
  id,
  subject,
  title,
  duration,
  type,
  marks,
  questions,
  date,
  time,
}: {
  id?: string;
  subject?: string;
  title?: string;
  duration?: string;
  type?: string;
  marks?: string;
  questions?: string;
  date?: string;
  time?: string;
}) {
  return (
    <div className="w-full grid grid-cols-3 gap-2 border p-3 rounded-lg border-border shadow-sm">
      <div className="w-full min-h-full col-span-2 border-r border-border flex flex-col items-center justify-between">
        <span
          title={title}
          className="text-sm font-semibold text-muted w-full line-clamp-1"
        >
          {id} - {title}
        </span>
        <span
          title={title}
          className="text-base font-semibold w-full line-clamp-1"
        >
          {subject}
        </span>
        <span className="text-[12px] font-semibold text-muted w-full line-clamp-1">
          {marks} Marks | {questions} Questions
        </span>
        <div className="w-full flex items-center gap-2">
          <Option label={duration} />
          <Option label={type} />
        </div>
        <div className="w-full flex items-center gap-2">
          <Option label={date} />
          <Option label={time} />
        </div>
      </div>
      <div className="w-full min-h-full flex flex-col">
        <div className="w-full flex flex-col items-start justify-start gap-1">
          <HeaderOption icon={IoCloudDoneOutline} title="Resume Test" />
          <HeaderOption icon={RiRestartLine} title="Start Test" />
          <HeaderOption icon={MdOutlineReportProblem} title="Report an Issue" />
          <HeaderOption icon={MdOutlineDoneAll} title="Publish" />
          <HeaderOption icon={TbBookmarkEdit} title="Edit" />
          <div className="text-danger">
            <HeaderOption icon={MdOutlineDelete} title="Delete" />
          </div>
        </div>
      </div>
    </div>
  );
}
