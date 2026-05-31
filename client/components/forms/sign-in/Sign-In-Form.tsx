"use client";

import axios from "axios";
import api from "@/lib/axios";

import { useRouter } from "next/navigation";
import { API_CONFIG } from "@/lib/api-config";
import { ChangeEvent, useState } from "react";
import { SignInSchema } from "@/schemas/auth.schemas";
import { SignInData, SignInErrors } from "@/types/auth.types";

// Components
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Switch from "@/components/ui/Switch";

// React Icons
import { LuAtSign, LuLockKeyhole } from "react-icons/lu";

export default function SignInForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<SignInErrors>({});
  const [data, setData] = useState<SignInData>({
    email: "",
    password: "",
    rememberMe: true,
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name as keyof SignInData]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
      general: undefined,
    }));
  };

  const validateForm = (): boolean => {
    // Email
    const emailResult = SignInSchema.shape.email.safeParse(data.email);

    if (!emailResult.success) {
      setErrors({
        email: emailResult.error.issues[0].message,
      });

      return false;
    }

    // Password
    const passwordResult = SignInSchema.shape.password.safeParse(data.password);

    if (!passwordResult.success) {
      setErrors({
        password: passwordResult.error.issues[0].message,
      });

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
      const response = await api.post(API_CONFIG.ENDPOINTS.LOGIN, {
        email: data.email,
        password: data.password,
        rememberMe: data.rememberMe,
      });

      const user = response.data?.data?.user;
      const role = user?.role;

      if (role === "admin") {
        router.push("/admins");
      } else if (role === "user") {
        router.push("/exams");
      } else {
        router.push("/help-and-support");
      }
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
      aria-labelledby="login-form-title"
      className="w-full flex flex-col gap-4"
    >
      <h2 id="login-form-title" className="sr-only">
        ScaleIQ Sign-In Form
      </h2>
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
        // onKeyDown={(e) => {
        //   if (e.key === "Enter") {
        //     e.preventDefault();

        //     // Validate current email first
        //     const emailResult = SignInSchema.shape.email.safeParse(data.email);

        //     if (!emailResult.success) {
        //       setErrors({
        //         email: emailResult.error.issues[0].message,
        //       });

        //       return;
        //     }

        //     const form = e.currentTarget.form;

        //     if (form) {
        //       const index = Array.from(form.elements).indexOf(e.currentTarget);

        //       const nextElement = form.elements[index + 1] as HTMLElement;

        //       nextElement?.focus();
        //     }
        //   }
        // }}
      />
      <Input
        required
        icon={LuLockKeyhole}
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        forgotLink={
          data.email
            ? `/forgot-password?email=${encodeURIComponent(data.email)}`
            : "/forgot-password"
        }
        error={errors.password}
        value={data.password}
        onChange={handleChange}
      />
      <div className="mt-2 w-full">
        <Button
          label="Sign-In to Dashboard"
          type="submit"
          loading={loading}
          disabled={loading}
          aria-disabled={loading}
        />
      </div>
      {errors.general && (
        <span
          role="alert"
          className="text-sm text-danger font-medium"
          aria-live="assertive"
        >
          {errors.general}
        </span>
      )}
      <div className="mt-2 w-full flex items-center justify-center gap-2">
        <span className="text-sm font-semibold text-muted">
          Keep me Signed In
        </span>
        <Switch
          checked={data.rememberMe}
          onChange={(rememberMe) => setData({ ...data, rememberMe })}
        />
      </div>
    </form>
  );
}
