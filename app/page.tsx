import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";
import { company } from "@/data/site";

export const metadata: Metadata = {
  title: "BYTE INFOMEDIA | Cloud, DevOps, Security & Digital Marketing",
  description: company.description,
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
