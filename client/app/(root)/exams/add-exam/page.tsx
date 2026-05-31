import Client from "./client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Exam | ScaleIQ",
  description: "",
};

export default function Page() {
  return <Client />;
}
