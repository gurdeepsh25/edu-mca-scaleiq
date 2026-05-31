"use client";

import api from "@/lib/axios";

import { useEffect, useState } from "react";
import { API_CONFIG } from "@/lib/api-config";

// Components
import Tag from "@/components/ui/Tag";
import Modal from "@/components/ui/Modal";
import Table from "@/components/ui/Table";
import Button from "@/components/ui/Button";
import AddAdminForm from "@/components/forms/sign-in/Add-Admin-Form";

import { HeaderOption } from "@/components/header/Header";

// React Icons
import { IoMdAdd } from "react-icons/io";
import { TbUserEdit } from "react-icons/tb";
import { MdOutlineAdminPanelSettings, MdOutlineDelete } from "react-icons/md";

type Admin = {
  _id: string;
  email: string;
  firstName: string;
  middleName?: string;
  lastName: string;
};

export default function Client() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddAdminModalOpen, setIsAddAdminModalOpen] = useState(false);

  useEffect(() => {
    const fetchAdmins = async () => {
      try {
        const res = await api.get(API_CONFIG.ENDPOINTS.GET_ADMINS);
        setAdmins(res.data.data);
      } catch (err) {
        console.error("Failed to fetch admins", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdmins();
  }, []);

  const fullName = (a: Admin) =>
    `${a.firstName} ${a.middleName || ""} ${a.lastName}`
      .replace(/\s+/g, " ")
      .trim();

  return (
    <div className="w-full flex flex-col gap-6">
      <div className="w-full flex items-center justify-between gap-4">
        <span className="w-full text-xl font-semibold">
          Admins ({admins.length})
        </span>
        <div className="w-40">
          <Button
            icon={IoMdAdd}
            label="Add Admin"
            onClick={() => setIsAddAdminModalOpen(true)}
          />
        </div>
      </div>
      <Table
        headers={["NAME", "EMAIL ADDRESS", "ROLE", "ACTIONS"]}
        rows={
          loading
            ? []
            : admins.map((admin) => [
                <HeaderOption
                  key={`${admin._id}-name`}
                  icon={MdOutlineAdminPanelSettings}
                  title={fullName(admin)}
                />,
                <span key={`${admin._id}-email`}>{admin.email}</span>,
                <Tag key={`${admin._id}-role`} label="Admin" />,
                <div
                  key={`${admin._id}-actions`}
                  className="w-full flex items-center justify-start gap-4"
                >
                  <HeaderOption
                    key={`${admin._id}-edit`}
                    icon={TbUserEdit}
                    title="Edit"
                  />
                  <div className="text-danger">
                    <HeaderOption
                      key={`${admin._id}-delete`}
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
        heading="Add Admin"
        isOpen={isAddAdminModalOpen}
        onClose={() => setIsAddAdminModalOpen(false)}
      >
        <AddAdminForm />
      </Modal>
    </div>
  );
}
