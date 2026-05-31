import type { Metadata } from "next";
import SignInForm from "@/components/forms/sign-in/Sign-In-Form";

export const metadata: Metadata = {
  title: "Sign In | ScaleIQ",
  description:
    "Securely sign in to ScaleIQ to access examinations, results, analytics, and cloud-based assessment services.",
};

export default function Page() {
  return <SignInForm />;
}
