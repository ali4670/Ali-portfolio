"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import SplitType from "split-type";

interface KineticTextProps {
  text: string;
  className?: string;
  type?: "chars" | "words" | "lines";
  stagger?: number;
  delay?: number;
}

export function KineticText({
  text,
  className = "",
  type = "chars",
  stagger = 0.02,
  delay = 0,
}: KineticTextProps) {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const split = new SplitType(textRef.current, { types: type });
    const elements = type === "chars" ? split.chars : type === "words" ? split.words : split.lines;

    gsap.set(elements, {
      y: "110%",
      opacity: 0,
      rotateX: -90, // More aggressive rotation
      scale: 0.8, // Add scale
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: textRef.current,
        start: "top 90%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    });

    tl.to(elements, {
      y: "0%",
      opacity: 1,
      rotateX: 0,
      scale: 1, // Reset scale
      duration: 1.5, // Increase duration for more impact
      stagger: stagger,
      delay: delay,
      ease: "power4.out",
    });

    return () => {
      split.revert();
    };
  }, [text, type, stagger, delay]);

  return (
    <div ref={textRef} className={`kinetic-text-container ${className}`}>
      {text}
    </div>
  );
}
