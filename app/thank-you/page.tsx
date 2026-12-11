import type { Metadata } from "next";
import { ThankYouExperience } from "./ThankYouExperience";

export const metadata: Metadata = {
  title: "Thank You | Global Navi Mumbai",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return <ThankYouExperience />;
}
