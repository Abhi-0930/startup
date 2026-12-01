"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { projectsData, type ProjectData } from "@/data/projects";

function ProjectCard({ project, index }: { project: ProjectData, index: number }) {
  const [currentImg, setCurrentImg] = useState(0);
  
  const carouselImages = [project.heroImage, ...project.gallery.map((g) => g.src)];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % carouselImages.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [carouselImages.length]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.1,
        ease: [0.21, 0.47, 0.32, 0.98] 
      }}
      className="flex flex-col gap-6 col-span-1"
    >
      <Link 
        href={`/projects/${project.slug}`}
        className="block relative overflow-hidden rounded-[32px] shadow-sm bg-neutral-900 group/image cursor-pointer"
        style={{ 
          aspectRatio: '4/3' 
        }}
      >
        {carouselImages.map((src, idx) => {
          const isCurrent = idx === currentImg;
          const isPrev = idx === (currentImg - 1 + carouselImages.length) % carouselImages.length;
          const isActive = isCurrent || isPrev;

          return (
            <div 
              key={src} 
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            >
              <Image
                src={src}
                alt={`${project.title} Image ${idx + 1}`}
                fill
                className={`object-cover transition-transform duration-700 group-hover/image:scale-[1.05] ${isActive ? 'active-zoom' : 'scale-[1.15]'}`}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
          );
        })}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none z-10" />
      </Link>

      <div className="flex items-center justify-between px-2">
        <div className="flex flex-col gap-1">
          <h3 className="text-[17px] md:text-[18px] font-semibold tracking-tight text-zinc-900">{project.title}</h3>
          <span className="text-[14px] font-medium text-zinc-500">{project.category}</span>
        </div>
        
        <Link 
          href={`/projects/${project.slug}`}
          className="group w-12 h-12 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center transition-all duration-300 hover:w-[58px] overflow-hidden"
        >
          <ArrowRight 
            size={20} 
            className="text-zinc-900 transition-transform duration-300 group-hover:translate-x-1.5" 
          />
        </Link>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="pb-24 md:pb-32 pt-8 md:pt-12 px-4 md:px-8 max-w-[950px] mx-auto min-h-[600px] -mt-10 md:-mt-16 relative z-20 scroll-mt-24">
      <div className="flex flex-col items-center justify-center mb-16 text-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900">
          Selected Work
        </h2>
        <p className="text-lg md:text-xl text-zinc-400 font-medium max-w-2xl leading-relaxed">
          Words Are Easy. Here Is Our Work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {projectsData.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
