import Client from "./client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exams | ScaleIQ",
  description:
    "Access and participate in live online examinations, monitor active test sessions, and securely start your exams on ScaleIQ.",
};

export default function Page() {
  return <Client />;
}
