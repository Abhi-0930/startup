import BookPageClient from "@/components/BookPageClient";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Book a Strategy Session",
  description: "Book a free 30-minute call with Code Loom to talk through your project, tech stack and timeline.",
  alternates: {
    canonical: "https://codeloom.in/book",
  },
};

export default function BookPage() {
  return <BookPageClient />;
}
