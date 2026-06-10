import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import FadeIn from "./FadeIn";
import LiveProjectButton from "./LiveProjectButton";
import { Project } from "../types";

const projectsData: Project[] = [
  {
    id: "p1",
    number: "01",
    category: "Client Project",
    name: "Nextlevel Studio",
    col1Image1:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
    col1Image2:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
    col2Image:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
  },
  {
    id: "p2",
    number: "02",
    category: "Personal Brand",
    name: "Aura Brand Identity",
    col1Image1:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
    col1Image2:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
    col2Image:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
  },
  {
    id: "p3",
    number: "03",
    category: "Client Project",
    name: "Solaris Digital",
    col1Image1:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
    col1Image2:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
    col2Image:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
  },
];

interface CardProps {
  project: Project;
  index: number;
  totalCards: number;
  onLiveProjectClick: (name: string) => void;
  key?: string;
}

function ProjectCard({ project, index, totalCards, onLiveProjectClick }: CardProps) {
  const cardContainerRef = useRef<HTMLDivElement>(null);

  // Measure progress of this card's section viewport scroll range
  const { scrollYProgress } = useScroll({
    target: cardContainerRef,
    offset: ["start start", "end start"],
  });

  // Scale down the card systematically based on card position index
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  // Smoothly tint card on stacking active offset
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.85]);

  return (
    <div
      ref={cardContainerRef}
      className="h-[105vh] sm:h-[115vh] md:h-[125vh] w-full flex justify-center sticky top-20 sm:top-24 md:top-32 select-none"
    >
      <motion.div
        style={{
          scale,
          opacity,
          y: index * 24, // Cascading top index offsets
        }}
        className="w-full max-w-6xl bg-[#0C0C0C] border-2 border-[#D7E2EA] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] p-5 sm:p-7 md:p-10 flex flex-col justify-between h-[85vh] sm:h-[90vh] md:h-[92vh] shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden"
      >
        {/* Top bar Layout Row */}
        <div className="flex flex-col gap-3 sm:gap-0 sm:flex-row sm:items-center sm:justify-between border-b border-[#D7E2EA]/15 pb-4 md:pb-6">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span
              className="font-black text-[#D7E2EA] shrink-0 leading-none"
              style={{ fontSize: "clamp(2rem, 6vw, 5rem)" }}
            >
              {project.number}
            </span>
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-light">
                {project.category}
              </span>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#D7E2EA] tracking-tight">
                {project.name}
              </h3>
            </div>
          </div>
          <div className="self-start sm:self-center">
            <LiveProjectButton onClick={() => onLiveProjectClick(project.name)} />
          </div>
        </div>

        {/* Bottom bar Layout Row: Image Grid */}
        <div className="flex-grow grid grid-cols-10 gap-3 sm:gap-4 md:gap-6 pt-5 md:pt-8 h-px min-h-[50vh] sm:min-h-0">
          {/* Col 1 (40% width): Stacked Images */}
          <div className="col-span-10 sm:col-span-4 flex flex-col gap-3 sm:gap-4 md:gap-6 justify-between h-full">
            <div
              className="w-full overflow-hidden bg-neutral-900 shadow-md border border-white/5 rounded-[24px] sm:rounded-[36px] md:rounded-[40px]"
              style={{ height: "clamp(120px, 16vw, 230px)" }}
            >
              <img
                src={project.col1Image1}
                alt={`${project.name} detail 1`}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover select-none pointer-events-none hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <div
              className="w-full overflow-hidden flex-grow bg-neutral-900 shadow-md border border-white/5 rounded-[24px] sm:rounded-[36px] md:rounded-[40px]"
              style={{ height: "clamp(150px, 22vw, 340px)" }}
            >
              <img
                src={project.col1Image2}
                alt={`${project.name} detail 2`}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover select-none pointer-events-none hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>

          {/* Col 2 (60% width): Tall Showcase Illustration */}
          <div className="col-span-10 sm:col-span-6 h-full overflow-hidden bg-neutral-900 shadow-md border border-white/5 rounded-[32px] sm:rounded-[44px] md:rounded-[50px]">
            <img
              src={project.col2Image}
              alt={`${project.name} full render`}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover select-none pointer-events-none hover:scale-105 transition-transform duration-700 ease-out"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

interface ProjectsSectionProps {
  onLiveProjectClick: (name: string) => void;
}

export default function ProjectsSection({ onLiveProjectClick }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 pb-12Relative z-35 -mt-10 sm:-mt-12 md:-mt-14 overflow-hidden"
      style={{ contentVisibility: "auto" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Sticky Header Section */}
        <div className="mb-14 sm:mb-20 md:mb-24 text-center">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase tracking-tight leading-none text-center select-none"
              style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
            >
              Project
            </h2>
          </FadeIn>
        </div>

        {/* Project Stacking list */}
        <div className="flex flex-col gap-0 w-full relative">
          {projectsData.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              totalCards={projectsData.length}
              onLiveProjectClick={onLiveProjectClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
