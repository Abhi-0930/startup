import React from "react";

// Real clients featured in our case studies and testimonials.
const clients = [
  "Malnadu Kitchen",
  "Mind Matters with Ajay",
  "EDRLEAM",
  "Sunrise International School",
  "Bake To Cherriish",
];

export default function LogoTicker() {
  return (
    <>
      <style>{`
        @keyframes scrollLeftMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.3333%); }
        }
        .animate-scroll-left {
          animation: scrollLeftMarquee ${Math.max(20, clients.length * 5)}s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-scroll-left { animation: none; }
        }
      `}</style>
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex justify-center pb-8 -mt-12 md:-mt-16 relative z-10">
        <div className="flex items-center gap-4 px-6 py-3 rounded-2xl bg-zinc-50 border border-black/5 shadow-sm overflow-hidden whitespace-nowrap">
          <p className="text-zinc-500 font-medium text-[12px] sm:text-[15px] shrink-0 tracking-tight z-10">
            Trusted by founders.
          </p>

          <div className="w-px h-6 bg-black/5 hidden md:block shrink-0"></div>

          <div
            className="w-[200px] sm:w-[300px] md:w-[450px] overflow-hidden relative flex items-center"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
            }}
          >
            <ul className="sr-only">
              {clients.map((name) => <li key={name}>{name}</li>)}
            </ul>
            <div className="flex items-center gap-8 w-max animate-scroll-left" aria-hidden="true">
              {[0, 1, 2].map((group) => (
                <div key={group} className="flex items-center gap-8">
                  {clients.map((name) => (
                    <span key={`${group}-${name}`} className="font-bold text-[14px] md:text-[15px] text-zinc-600 opacity-60">
                      {name}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
