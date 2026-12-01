import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-40 pb-0 flex flex-col min-h-0 overflow-hidden">
      {/* Premium Cyberpunk Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Soft Neon Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full motion-safe:animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full motion-safe:animate-pulse" style={{ animationDuration: '12s' }} />

        {/* Dot Grid with Gradient Mask */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
            backgroundSize: '32px 32px',
            maskImage: 'radial-gradient(circle at center, black 0%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black 0%, transparent 80%)'
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center animate-slide-up-fade">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-[#09090b] mb-4 max-w-4xl mx-auto leading-[1.05] font-heading">
          Code Loom | Web Development <br /> &amp; AI Agency
        </h1>

        <p className="text-base md:text-lg text-zinc-500 mb-8 max-w-2xl mx-auto leading-relaxed">
          Code Loom is a web development and AI agency that builds conversion-driven websites and high-performance AI applications for ambitious founders.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <Link
            href="/book"
            className="group/btn h-[52px] sm:h-[56px] flex items-center bg-[#09090b] text-white pl-7 pr-2 py-2 sm:pl-8 sm:pr-2.5 sm:py-2.5 rounded-full font-bold text-[15px] sm:text-[16px] hover:bg-black transition-all w-full sm:w-auto justify-center sm:justify-start ring-offset-4 hover:ring-2 ring-black/5 relative overflow-hidden group"
          >
            {/* Subtle Inner Glow on Hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="flex items-center gap-4 relative z-10">
              <span>Book a 30-Min call</span>
              <div className="bg-white/10 w-8 h-8 sm:w-10 sm:h-10 rounded-full transition-all flex items-center justify-center group-hover/btn:w-[42px] sm:group-hover/btn:w-[50px] group-hover/btn:bg-white/20">
                <ArrowRight size={20} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
              </div>
            </div>
          </Link>

          <Link href="/#work" className="group/btn h-[52px] sm:h-[56px] w-full sm:w-auto flex items-center justify-center gap-4 px-6 rounded-full bg-white border border-zinc-200 text-zinc-900 font-bold text-[15px] sm:text-[16px] hover:bg-zinc-50 hover:border-zinc-300 transition-all shadow-sm">
            <span>View Projects</span>
            <div className="bg-zinc-100 w-7 h-7 rounded-full flex items-center justify-center group-hover/btn:bg-zinc-200 transition-colors">
              <ArrowRight size={16} className="transition-transform duration-300 group-hover/btn:-rotate-45" />
            </div>
          </Link>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-5 bg-white/40 backdrop-blur-sm border border-black/[0.03] pl-2 pr-6 py-2 rounded-full shadow-sm">
            <div className="flex -space-x-3.5 rtl:space-x-reverse">
              {[1, 2, 3, 4].map((i) => (
                <Image
                  key={i}
                  width={44}
                  height={44}
                  className="w-11 h-11 border-[2.5px] border-white rounded-full object-cover shadow-sm bg-zinc-100"
                  src={`/avatars/avatar-${i}.png`}
                  alt=""
                  priority
                />
              ))}
            </div>

            <div className="flex flex-col items-start gap-0.5">
              <div className="flex gap-0.5 text-amber-500" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-4 h-4 fill-current drop-shadow-[0_0_2px_rgba(245,158,11,0.3)]" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-[13px] font-bold text-zinc-900 tracking-tight">Loved by founders we build for</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
