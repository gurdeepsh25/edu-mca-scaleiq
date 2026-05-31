import Client from "./client";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ examId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { examId } = await params;

  return {
    title: `🟢 ${examId} - Live Examination | ScaleIQ`,
    description:
      "Participate in secure live online examinations with real-time monitoring, auto-save, timer tracking, and proctored assessment features on ScaleIQ.",
  };
}

export default async function Page({ params }: Props) {
  const { examId } = await params;

  return (
    <>
      <Client />
      {/* {examId} */}
    </>
  );
}
