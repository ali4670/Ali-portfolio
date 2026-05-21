"use client";
import { useState, useRef, useEffect } from "react";
import { VideoPreview, VideoPreviewHandle } from "./VideoPreview";
import { KineticText } from "./KineticText";
import gsap from "gsap";

const PROJECTS = [
  {
    n: "01",
    title: "Project Atlas",
    role: "Full‑stack Engineering",
    video: "https://v.ftcdn.net/05/20/71/84/700_F_520718449_ZAnjKIsC70D0E1U1G1O1I1X1R1V1Z1.mp4",
  },
  {
    n: "02",
    title: "Lumen Studio",
    role: "Interface & Motion",
    video: "https://v.ftcdn.net/04/95/96/93/700_F_495969372_ZAnjKIsC70D0E1U1G1O1I1X1R1V1Z1.mp4",
  },
  {
    n: "03",
    title: "Northwind OS",
    role: "Web App Architecture",
    video: "https://v.ftcdn.net/05/18/84/82/700_F_518848227_ZAnjKIsC70D0E1U1G1O1I1X1R1V1Z1.mp4",
  },
  {
    n: "04",
    title: "Spline Field",
    role: "3D Creative Dev",
    video: "https://v.ftcdn.net/04/87/46/44/700_F_487464426_ZAnjKIsC70D0E1U1G1O1I1X1R1V1Z1.mp4",
  },
];

export function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const videoRefs = useRef<(VideoPreviewHandle | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const items = containerRef.current.querySelectorAll(".project-item");
    items.forEach((item) => {
      gsap.fromTo(item, 
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });
  }, []);

  return (
    <section id="work" className="px-6 md:px-10 py-48 border-t border-white/5 bg-transparent">
      <div className="mb-32 flex flex-col md:flex-row justify-between items-end gap-12">
        <div className="max-w-2xl">
          <p className="text-label mb-6 opacity-40 tracking-[0.4em]">
            <span className="text-accent mr-3">●</span>
            002 / SELECTED WORK
          </p>
          <h2 className="font-heading text-5xl md:text-[8vw] leading-[0.8] tracking-tight uppercase">
            <KineticText text="Crafting" className="block" />
            <KineticText text="Impact" className="block text-accent" delay={0.1} />
          </h2>
        </div>
        <div className="md:text-right">
          <p className="font-mono text-[11px] opacity-40 uppercase tracking-widest leading-loose">
            A selection of projects where <br/> code meets immersive design.
          </p>
        </div>
      </div>

      <div className="flex flex-col" ref={containerRef}>
        {PROJECTS.map((p, i) => (
          <div
            key={p.n}
            onMouseEnter={() => {
              setHoveredIndex(i);
              videoRefs.current[i]?.play();
            }}
            onMouseLeave={() => {
              setHoveredIndex(null);
              videoRefs.current[i]?.pause();
            }}
            className="project-item group relative py-20 border-b border-white/5 cursor-none flex flex-col md:flex-row md:items-center justify-between transition-all duration-700 hover:px-8"
          >
            <div className="flex items-center gap-12 z-10">
              <span className="font-mono text-xs opacity-20 group-hover:opacity-100 transition-opacity">
                {p.n}
              </span>
              <h3 className="font-heading text-5xl md:text-[8vw] leading-none tracking-tighter transition-all duration-700 group-hover:text-accent group-hover:translate-x-4">
                {p.title}
              </h3>
            </div>

            <div className="mt-8 md:mt-0 z-10 opacity-40 group-hover:opacity-100 transition-opacity">
              <p className="font-mono text-[10px] uppercase tracking-[0.5em]">
                {p.role}
              </p>
            </div>

            {/* Floating Image Reveal - Immersive Style */}
            <div
              className={`fixed top-0 left-0 w-[40vw] aspect-video pointer-events-none z-50 overflow-hidden rounded-sm transition-all duration-700 ease-[cubic-bezier(0.215,0.61,0.355,1)] ${hoveredIndex === i ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
              style={{
                transform: `translate(calc(var(--mouse-x, 0) - 20vw), calc(var(--mouse-y, 0) - 10vw)) rotate(calc(var(--mouse-v-x, 0) * 0.1deg))`,
              }}
            >
              <VideoPreview
                ref={(el) => { videoRefs.current[i] = el; }}
                src={p.video}
                className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
