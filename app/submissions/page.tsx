import type { Metadata } from "next";
import { SubmissionsDashboard } from "@/components/lead/SubmissionsDashboard";

export const metadata: Metadata = {
  title: "Enquiry Submissions | Global Navi Mumbai",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SubmissionsPage() {
  return <SubmissionsDashboard />;
}
