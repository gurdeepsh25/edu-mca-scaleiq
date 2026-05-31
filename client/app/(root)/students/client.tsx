"use client";

import api from "@/lib/axios";

import { useEffect, useState } from "react";
import { API_CONFIG } from "@/lib/api-config";

// Components
import Tag from "@/components/ui/Tag";
import Modal from "@/components/ui/Modal";
import Table from "@/components/ui/Table";
import Button from "@/components/ui/Button";
import AddStudentForm from "@/components/forms/sign-in/Add-Student-Form";

import { HeaderOption } from "@/components/header/Header";

// React Icons
import { IoMdAdd } from "react-icons/io";
import { TbUserEdit } from "react-icons/tb";
import { MdOutlineAdminPanelSettings, MdOutlineDelete } from "react-icons/md";

type Student = {
  _id: string;
  email: string;
  firstName: string;
  middleName?: string;
  lastName: string;
};

export default function Client() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddStudentModalOpen, setIsAddStudentModalOpen] = useState(false);

  useEffect(() => {
    const fetchAdmins = async () => {
      try {
        const res = await api.get(API_CONFIG.ENDPOINTS.GET_STUDENTS);
        setStudents(res.data.data);
      } catch (err) {
        console.error("Failed to fetch admins", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdmins();
  }, []);

  const fullName = (a: Student) =>
    `${a.firstName} ${a.middleName || ""} ${a.lastName}`
      .replace(/\s+/g, " ")
      .trim();

  return (
    <div className="w-full flex flex-col gap-6">
      <div className="w-full flex items-center justify-between gap-4">
        <span className="w-full text-xl font-semibold">
          Students ({students.length})
        </span>
        <div className="w-40">
          <Button
            icon={IoMdAdd}
            label="Add Student"
            onClick={() => setIsAddStudentModalOpen(true)}
          />
        </div>
      </div>
      <Table
        headers={["NAME", "EMAIL ADDRESS", "ROLE", "ACTIONS"]}
        rows={
          loading
            ? []
            : students.map((student) => [
                <HeaderOption
                  key={`${student._id}-name`}
                  icon={MdOutlineAdminPanelSettings}
                  title={fullName(student)}
                />,
                <span key={`${student._id}-email`}>{student.email}</span>,
                <Tag key={`${student._id}-role`} label="User" />,
                <div
                  key={`${student._id}-actions`}
                  className="w-full flex items-center justify-start gap-4"
                >
                  <HeaderOption
                    key={`${student._id}-edit`}
                    icon={TbUserEdit}
                    title="Edit"
                  />
                  <div className="text-danger">
                    <HeaderOption
                      key={`${student._id}-delete`}
                      icon={MdOutlineDelete}
                      title="Delete"
                    />
                  </div>
                </div>,
              ])
        }
      />
      <Modal
        maxWidth="max-w-md"
        heading="Add Student"
        isOpen={isAddStudentModalOpen}
        onClose={() => setIsAddStudentModalOpen(false)}
      >
        <AddStudentForm />
      </Modal>
    </div>
  );
}
