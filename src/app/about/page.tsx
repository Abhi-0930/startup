import AboutPageClient from "@/components/AboutPageClient";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "About Us: Partners for Digital Growth",
  description: "Code Loom is a software company in Bengaluru. We build websites, apps, SaaS, AI tools, automations, ERP, cloud, security and blockchain projects.",
  alternates: {
    canonical: "https://codeloom.in/about",
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
