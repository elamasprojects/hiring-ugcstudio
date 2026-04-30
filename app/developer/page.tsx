import type { Metadata } from "next";
import { ApplicationForm } from "@/components/application-form";

export const metadata: Metadata = {
  title: "UGC Studio · Hiring · Full-stack developer",
  description:
    "Postulate como dev full-stack en UGC Studio. Te tomará ~15-20 minutos.",
  robots: { index: false, follow: false },
};

export default function DeveloperHiringPage() {
  return <ApplicationForm />;
}
