"use client";

import Logo from "../Logo";

import { usePathname } from "next/navigation";

// Components
import SidebarCamera from "./sidebar-camera";
import SidebarOption from "./sidebar-option";
import SidebarContainer from "./sidebar-container";
import SidebarQuestions from "./sidebar-questions";
import SidebarAddQuestions from "./sidebar-add-questions";

// React Icons
import {
  MdOutlineAdminPanelSettings,
  MdOutlineCreateNewFolder,
} from "react-icons/md";
import { PiExam, PiNotebookDuotone, PiStudentDuotone } from "react-icons/pi";
import { TbHelpSquareRounded } from "react-icons/tb";
import { HiOutlineLogout } from "react-icons/hi";

export default function Sidebar() {
  const pathname = usePathname();

  const isLiveExamPage =
    pathname.startsWith("/exams/") && pathname !== "/exams";
  const isAddExamPage = pathname === "/exams/add-exam";

  return (
    <div className="shrink-0 w-72 h-screen bg-border fixed flex flex-col gap-5 p-5 pb-10 overflow-y-scroll scrollbar-hidden">
      <Logo />
      {!isLiveExamPage && (
        <>
          <SidebarContainer heading="Administration">
            <SidebarOption
              icon={MdOutlineAdminPanelSettings}
              label="Admins"
              link="/admins"
            />
            <SidebarOption
              icon={PiStudentDuotone}
              label="Students"
              link="/students"
            />
            <SidebarOption
              icon={MdOutlineCreateNewFolder}
              label="Create Exam"
            />
          </SidebarContainer>

          <SidebarContainer heading="Examinations">
            <SidebarOption
              icon={PiNotebookDuotone}
              label="Exams"
              link="/exams"
            />
          </SidebarContainer>

          <SidebarContainer heading="Results & Performance">
            <SidebarOption icon={PiExam} label="Results" link="/results" />
          </SidebarContainer>

          {/* <SidebarContainer heading="Cloud Infrastructure">
            <SidebarOption label="Load Balancer Status" />
            <SidebarOption label="Auto Scaling" />
            <SidebarOption label="Server Health" />
            <SidebarOption label="Traffic Analytics" />
            <SidebarOption label="System Monitoring" />
          </SidebarContainer> */}

          <SidebarContainer heading="Account">
            <SidebarOption icon={TbHelpSquareRounded} label="Help & Support" />
            <SidebarOption icon={HiOutlineLogout} label="Logout" />
          </SidebarContainer>
        </>
      )}
      {isLiveExamPage && !isAddExamPage && (
        <>
          <SidebarCamera />
          <SidebarQuestions />
        </>
      )}
      {isAddExamPage && (
        <>
          <SidebarAddQuestions />
        </>
      )}
    </div>
  );
}
