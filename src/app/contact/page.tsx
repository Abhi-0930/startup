import ContactPageClient from "@/components/ContactPageClient";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Contact Us: Start Your Project",
  description: "Tell us about your project, whether it's web, mobile, SaaS, AI, automation, ERP, cloud, security or blockchain. We reply within 24 hours.",
  alternates: {
    canonical: "https://codeloom.in/contact",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
