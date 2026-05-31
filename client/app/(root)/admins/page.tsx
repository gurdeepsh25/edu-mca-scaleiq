import Client from "./client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admins | ScaleIQ",
  description: "",
};

export default function Page() {
  return <Client />;
}
