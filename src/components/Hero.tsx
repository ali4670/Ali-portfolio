"use client";
import { useState, useRef, useEffect } from "react";
import { KineticText } from "./KineticText";
import { useStore } from "@/lib/store";
import { useAudio } from "@/hooks/use-audio";
import { useMagnetic } from "@/hooks/use-magnetic";

export function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    setMousePos({ x, y });
  };

  useEffect(() => {
    // Animation deferred for debugging SSR conflict
    /*
    if (typeof window !== 'undefined' && containerRef.current) {
      setTimeout(() => {
        gsap.fromTo(containerRef.current.querySelectorAll(".reveal"), 
          { y: 100, opacity: 0, rotateX: -20 },
          { y: 0, opacity: 1, rotateX: 0, duration: 1.5, stagger: 0.1, ease: "power4.out", delay: 0.5 }
        );
      }, 0);
    }
    */
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen px-6 pt-32 pb-16 md:px-10 flex flex-col justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePos({ x: 0, y: 0 });
      }}
    >
      {/* Full-screen Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-60 pointer-events-none"
        src="/hero-background.mp4"
      />
      {/* Background Accent Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] opacity-20 transition-transform duration-1000 ease-out"
          style={{ 
            transform: `translate(-50%, -50%) translate(${mousePos.x * 40}px, ${mousePos.y * 40}px)`,
            background: "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
            filter: "blur(120px)"
          }}
        />
      </div>

      <div className="fixed top-0 inset-x-0 z-40 px-6 py-6 flex items-center justify-between text-label backdrop-blur-md bg-background/20 border-b border-white/5 md:px-10">
        <span className="font-bold tracking-tighter text-lg reveal">ALI AHMED</span>
        <div className="hidden md:flex gap-8 reveal">
          <MagneticLink href="#work">WORK</MagneticLink>
          <MagneticLink href="#about">ABOUT</MagneticLink>
          <MagneticLink href="#contact">CONTACT</MagneticLink>
        </div>
        <span className="reveal">CAIRO, EG</span>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto grid-12 items-center">
        <div className="col-span-12">
          <h1 className="font-heading text-[15vw] lg:text-[13vw] leading-[0.8] tracking-tight uppercase reveal">
            <KineticText text="Digital" className="block" stagger={0.06} />
            <KineticText text="Artisan" className="block text-accent" stagger={0.06} delay={0.2} />
          </h1>
          
          <div className="mt-12 flex flex-col md:flex-row md:items-center gap-8 reveal">
            <div className="w-16 h-px bg-accent/50 hidden md:block" />
            <p className="font-mono text-sm tracking-[0.3em] text-muted-foreground uppercase">
              Principal Creative Technologist
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 inset-x-6 md:inset-x-10 z-10 flex flex-col md:flex-row justify-between items-end gap-12 reveal">
        <div className="flex gap-16">
          <div>
            <p className="text-label opacity-30 mb-4 tracking-widest">SERVICES</p>
            <p className="font-mono text-[11px] leading-loose opacity-70">
              3D DESIGN & WEBGL <br/> FULL-STACK ARCHITECTURE <br/> MOTION SYSTEMS
            </p>
          </div>
          <div>
            <p className="text-label opacity-30 mb-4 tracking-widest">INFO</p>
            <p className="font-mono text-[11px] leading-loose opacity-70">
              BASED IN CAIRO <br/> AVAILABLE FOR FREELANCE <br/> © 2026
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end">
          <div className="flex items-center gap-6 group cursor-pointer mb-12">
            <span className="text-label group-hover:text-accent transition-colors tracking-[0.5em]">EXPLORE</span>
            <div className="w-24 h-px bg-white/20 group-hover:bg-accent group-hover:w-32 transition-all duration-500" />
          </div>
        </div>
      </div>
    </section>
  );
}

function MagneticLink({ href, children }: { href: string; children: React.ReactNode }) {
  const magneticRef = useMagnetic();
  return (
    <div ref={magneticRef as any} className="p-2">
      <a href={href} className="hover:text-accent transition-colors block">
        {children}
      </a>
    </div>
  );
}

function CenterMark() {
  const magneticRef = useMagnetic();
  const setShattered = useStore((state) => state.setShattered);
  const isShattered = useStore((state) => state.isShattered);
  const { play } = useAudio();

  const handleClick = (e: React.MouseEvent) => {
    if (isShattered) return;
    play("break");
    setShattered(true, { x: e.clientX, y: e.clientY });
    setTimeout(() => setShattered(false), 4000);
  };

  return (
    <div ref={magneticRef as any} className="p-12">
      <div
        onClick={handleClick}
        className={`relative w-32 h-32 md:w-48 md:h-48 border border-accent/30 rounded-full flex items-center justify-center transition-all duration-700 hover:border-accent group ${isShattered ? "opacity-0 scale-150 pointer-events-none" : "opacity-100 scale-100"}`}
      >
        <div className="absolute inset-2 border border-accent/10 rounded-full animate-[spin_10s_linear_infinite]" />
        <div className="w-2 h-2 bg-accent rounded-full shadow-[0_0_20px_var(--color-accent)] group-hover:scale-150 transition-transform" />
        <span className="absolute font-mono text-[8px] tracking-[0.3em] text-accent opacity-0 group-hover:opacity-100 transition-opacity translate-y-8">
          EXPLORE
        </span>
      </div>
    </div>
  );
}
