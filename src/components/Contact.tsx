"use client";
import { useEffect, useRef } from "react";
import { useMagnetic } from "@/hooks/use-magnetic";
import { KineticText } from "./KineticText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!footerRef.current) return;

    gsap.fromTo(footerRef.current.querySelectorAll(".contact-item"), 
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1, 
        stagger: 0.2, 
        ease: "power4.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
        }
      }
    );
  }, []);

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="px-6 md:px-10 pt-64 pb-12 border-t border-white/5 bg-transparent"
    >
      <div className="grid-12">
        <div className="col-span-12 lg:col-span-8">
          <p className="text-label mb-12 opacity-40 tracking-[0.4em]">
            <span className="text-accent mr-3">●</span>
            004 / THE FINALE
          </p>
          <h2 className="font-heading text-6xl md:text-[12vw] leading-[0.8] tracking-tighter mb-20 uppercase">
            <KineticText text="Ready" className="block" />
            <KineticText text="to" className="block opacity-40" delay={0.1} />
            <KineticText text="Build?" className="block text-accent" delay={0.2} />
          </h2>

          <div className="flex flex-col md:flex-row gap-12 md:items-center contact-item">
            <MagneticLink href="mailto:aliahmedsabry8@gmail.com">
              <span className="font-serif text-3xl md:text-6xl hover:text-accent transition-all duration-700 italic border-b border-white/10 pb-2">
                aliahmedsabry8@gmail.com
              </span>
            </MagneticLink>
          </div>
        </div>
      </div>

      <div className="mt-64 flex flex-col md:flex-row justify-between items-end gap-12 contact-item">
        <div className="flex gap-12">
          <MagneticLink href="https://github.com/ali4670">
            <span className="text-label hover:text-accent tracking-widest">GITHUB</span>
          </MagneticLink>
          <MagneticLink href="https://wa.me/201010078490">
            <span className="text-label hover:text-accent tracking-widest">WHATSAPP</span>
          </MagneticLink>
        </div>

        <div className="text-right">
          <div className="flex flex-col items-end gap-4">
            <div className="w-24 h-px bg-white/10" />
            <p className="font-mono text-[9px] opacity-30 uppercase tracking-[0.4em] leading-loose">
              DESIGNED & ARCHITECTED BY <br/> ALI AHMED — © 2026
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function MagneticLink({ href, children }: { href: string; children: React.ReactNode }) {
  const magneticRef = useMagnetic();
  return (
    <div ref={magneticRef as any} className="p-4">
      <a href={href} target="_blank" className="block">
        {children}
      </a>
    </div>
  );
}
