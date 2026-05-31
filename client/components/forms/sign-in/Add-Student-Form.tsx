"use client";

import axios from "axios";
import api from "@/lib/axios";

import { API_CONFIG } from "@/lib/api-config";
import { ChangeEvent, useState } from "react";
import { AddUserSchema } from "@/schemas/user.schema";
import { AddUserData, AddUserErrors } from "@/types/user.types";

// Components
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Selector from "@/components/ui/Selector";

// React Icons
import { LuAtSign, LuLockKeyhole } from "react-icons/lu";

export default function AddStudentForm() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<AddUserErrors>({});
  const [data, setData] = useState<AddUserData>({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name as keyof AddUserData]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
      general: undefined,
    }));
  };

  const validateForm = (): boolean => {
    const result = AddUserSchema.safeParse(data);

    if (!result.success) {
      const fieldErrors: AddUserErrors = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof AddUserErrors;

        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });

      setErrors(fieldErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setErrors({});

    try {
      await api.post(API_CONFIG.ENDPOINTS.REGISTER, {
        firstName: data.firstName,
        middleName: data.middleName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
        role: data.role,
      });
      window.location.reload();
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const backendError = error.response?.data?.error;
        if (typeof backendError === "string") {
          setErrors({
            general: backendError,
          });
        } else if (backendError && typeof backendError === "object") {
          setErrors({
            email: backendError.email,
            password: backendError.password,
          });
        } else {
          setErrors({
            general: "Something went wrong",
          });
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="add-admin-form-title"
      className="w-full grid grid-cols-2 gap-3"
    >
      <div className="w-full col-span-2">
        <Input
          required
          label="First Name"
          name="firstName"
          error={errors.firstName}
          value={data.firstName}
          onChange={handleChange}
        />
      </div>
      <Input
        label="Middle Name"
        name="middleName"
        error={errors.middleName}
        value={data.middleName}
        onChange={handleChange}
      />
      <Input
        label="Last Name"
        name="lastName"
        error={errors.lastName}
        value={data.lastName}
        onChange={handleChange}
      />
      <div className="w-full col-span-2">
        <Input
          required
          icon={LuAtSign}
          label="Email Address"
          name="email"
          type="email"
          autoComplete="email"
          error={errors.email}
          value={data.email}
          onChange={handleChange}
        />
      </div>
      <Input
        required
        icon={LuLockKeyhole}
        label="Password"
        name="password"
        type="password"
        error={errors.password}
        value={data.password}
        onChange={handleChange}
      />
      <Input
        required
        icon={LuLockKeyhole}
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        error={errors.confirmPassword}
        value={data.confirmPassword}
        onChange={handleChange}
      />
      <div className="w-full col-span-2">
        <Selector
          required
          disabled
          label="Selected Role"
          options={[{ label: "admin" }, { label: "user" }]}
          value={data.role}
          onChange={(value) => {
            setData((prev) => ({
              ...prev,
              role: value as "admin" | "user",
            }));

            setErrors((prev) => ({
              ...prev,
              role: undefined,
              general: undefined,
            }));
          }}
        />
      </div>
      <div className="w-full col-span-2">
        {errors.general && (
          <span
            role="alert"
            className="text-sm text-danger font-medium"
            aria-live="assertive"
          >
            {errors.general}
          </span>
        )}
      </div>
      <div></div>
      <Button
        type="submit"
        label="Add Student"
        loading={loading}
        disabled={loading}
        aria-disabled={loading}
      />
    </form>
  );
}
