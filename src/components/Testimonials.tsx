import React from "react";
import { Quote, Activity, Sparkles, BarChart3, GraduationCap, Cookie } from "lucide-react";

const testimonials = [
  {
    id: 1,
    stat: "45s",
    statLabel: "Checkout Speed",
    text: "Code Loom took our vision for Malnadu Kitchen and made it real in record time. The platform handles our 1,500+ peak hour orders with absolute stability. It’s been a game-changer for our digital growth.",
    author: "Nabin",
    role: "Senior Staff, Malnadu Kitchen",
    CompanyIcon: Activity,
  },
  {
    id: 2,
    stat: "94%",
    statLabel: "AI Assessment Accuracy",
    text: "The AI sentiment engine developed by Code Loom is incredible. It provides an empathetic first touchpoint for our patients, making them feel heard and understood before their clinical session even begins.",
    author: "Dr. Ajay Kumar",
    role: "Founder, Mind Matters with Ajay",
    CompanyIcon: Sparkles,
  },
  {
    id: 3,
    stat: "+60%",
    statLabel: "Ops Efficiency Increase",
    text: "The new dashboard transformed how we track training projects. We now have real-time visibility into profit margins and trainer assignments across multiple cities. Truly world-class operational intelligence.",
    author: "Srivardhan",
    role: "Founder, EDRLEAM",
    CompanyIcon: BarChart3,
  },
  {
    id: 4,
    stat: "+85%",
    statLabel: "Student Engagement",
    text: "Smart Quiz JR has completely revolutionized our assessment workflow. The AI-generated questions are academically rigorous, and the zero-latency competitive environment keeps our students fully engaged.",
    author: "Rajendran Padmanabhan",
    role: "Sunrise International School, Abu Dhabi",
    CompanyIcon: GraduationCap,
  },
  {
    id: 5,
    stat: "Custom",
    statLabel: "Orders Simplified",
    text: "Code Loom captured the essence of Bake To Cherriish perfectly. The platform handles our complex custom cake orders seamlessly, allowing me to focus on baking rather than logistics.",
    author: "Shravani",
    role: "Founder & Lead Pâtissier, Bake To Cherriish",
    CompanyIcon: Cookie,
  }
];

function initials(name: string) {
  return name
    .replace(/^Dr\.\s*/, "")
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function TestimonialCard({ item }: { item: (typeof testimonials)[number] }) {
  return (
    <figure className="w-[280px] md:w-[350px] bg-white rounded-[24px] md:rounded-[32px] p-4 md:p-5 border border-black/[0.03] shadow-[0_10px_40px_rgba(0,0,0,0.03)] shrink-0 flex flex-col group hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] hover:border-black/[0.06] hover:-translate-y-1 transition-all duration-500 relative overflow-hidden">
      {/* Subtle Internal Glow */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-zinc-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      <div className="relative z-10">
        <p className="text-[24px] md:text-[28px] leading-tight font-bold text-zinc-900 tracking-tighter font-heading">
          {item.stat}
        </p>
        <p className="text-zinc-500 font-bold text-[10px] md:text-[11px] mt-0.5 uppercase tracking-wider">
          {item.statLabel}
        </p>
      </div>

      <div className="mt-5 mb-4 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center group-hover:bg-black group-hover:border-black transition-colors duration-500">
          <Quote size={20} className="text-[#e25a48] group-hover:text-white transition-colors duration-500" />
        </div>
      </div>

      <blockquote className="text-zinc-600 text-[14px] md:text-[15px] leading-[1.6] flex-grow font-medium relative z-10">
        &ldquo;{item.text}&rdquo;
      </blockquote>

      <figcaption className="flex items-center justify-between mt-6 pt-5 border-t border-zinc-100 relative z-10">
        <div className="flex items-center gap-4">
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-full border-[2px] border-white shadow-md shrink-0 bg-zinc-900 text-white text-[13px] font-bold flex items-center justify-center transition-transform duration-500 group-hover:scale-110"
          >
            {initials(item.author)}
          </div>
          <div>
            <p className="font-bold text-zinc-900 text-[15px] md:text-[16px] tracking-tight">{item.author}</p>
            <p className="text-zinc-400 font-medium text-[12px] md:text-[13px]">{item.role}</p>
          </div>
        </div>
        <div className="text-zinc-200 group-hover:text-zinc-800 transition-all duration-500 transform group-hover:rotate-12">
          <item.CompanyIcon size={24} strokeWidth={1.5} aria-hidden="true" />
        </div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  return (
    <section className="relative pt-8 pb-12 -mt-16 md:-mt-32 overflow-hidden min-h-0 flex flex-col">
      {/* Testimonials Backdrop - Layered & Sophisticated */}
      <div className="absolute inset-0 bg-[#fafafa] pointer-events-none -z-10" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-200 to-transparent opacity-50" />

      <style>{`
        @keyframes scrollLeftSlow {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.3333%); }
        }
        .animate-scroll-slow {
          animation: scrollLeftSlow 50s linear infinite;
        }
        .animate-scroll-slow:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-scroll-slow { animation: none; }
        }
      `}</style>

      <div className="max-w-[1050px] mx-auto px-4 md:px-8 mb-12 relative z-10 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 tracking-tight max-w-2xl mx-auto leading-[1.1]">
          What our clients say
          <span className="block text-zinc-400 mt-1 font-medium text-lg md:text-xl">after working with us.</span>
        </h2>
      </div>

      {/* Marquee Viewport */}
      <div className="relative flex items-center w-full">
        {/* Superior Edge Masks */}
        <div className="absolute inset-y-0 left-0 w-16 md:w-48 bg-gradient-to-r from-[#fafafa] via-[#fafafa]/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 md:w-48 bg-gradient-to-l from-[#fafafa] via-[#fafafa]/80 to-transparent z-10 pointer-events-none" />

        <div className="flex w-max animate-scroll-slow items-center gap-6 md:gap-8 px-4">
          {[0, 1, 2].map((groupIndex) => (
            // Only the first copy is exposed to assistive tech; the others exist for the seamless loop.
            <div
              key={`group-${groupIndex}`}
              className="flex items-stretch gap-6 md:gap-8"
              aria-hidden={groupIndex > 0 ? true : undefined}
            >
              {testimonials.map((item) => (
                <TestimonialCard key={`${groupIndex}-${item.id}`} item={item} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
