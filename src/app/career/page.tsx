import CareerPageClient from "@/components/CareerPageClient";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Careers: Join Our Engineering Team",
  description: "We're not hiring for specific roles right now, but we'd still like to hear from good engineers and designers.",
  alternates: {
    canonical: "https://codeloom.in/career",
  },
};

export default function CareerPage() {
  return <CareerPageClient />;
}
