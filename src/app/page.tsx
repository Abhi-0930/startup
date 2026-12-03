import { Metadata } from "next";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Challenges from "@/components/Challenges";
import WhatMakesUsDifferent from "@/components/WhatMakesUsDifferent";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import { faqs } from "@/data/site";

export const metadata: Metadata = {
  title: "Code Loom | Software Development & AI Company",
  description:
    "Code Loom is a software development and AI company. We build websites, mobile apps, SaaS platforms, AI agents and automation, ERP systems, cloud infrastructure, cybersecurity and blockchain solutions.",
  alternates: {
    canonical: "https://codeloom.in",
  },
};

export default function Home() {
  return (
    <main className="flex-1 bg-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />
      <Hero />
      <Intro />
      <Services />
      <Projects />
      <Challenges />
      <WhatMakesUsDifferent />
      <Process />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
