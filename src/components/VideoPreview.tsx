"use client";
import { useRef, useEffect, useState, useImperativeHandle, forwardRef } from "react";
import gsap from "gsap";
import { Power2 } from "gsap";

interface VideoPreviewProps {
  src: string;
  poster?: string;
  className?: string;
}

export interface VideoPreviewHandle {
  play: () => void;
  pause: () => void;
}

export const VideoPreview = forwardRef<VideoPreviewHandle, VideoPreviewProps>(
  ({ src, poster, className = "" }, ref) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isInView, setIsInView] = useState(false);
    const [isHovering, setIsHovering] = useState(false);

    useImperativeHandle(ref, () => ({
      play: () => {
        if (videoRef.current && isLoaded) {
          videoRef.current.play().catch(() => {});
        }
      },
      pause: () => {
        if (videoRef.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
      },
    }));

    useEffect(() => {
      if (typeof window !== 'undefined' && containerRef.current) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            setIsInView(entry.isIntersecting);
            if (entry.isIntersecting && videoRef.current) {
              videoRef.current.load();
            }
          },
          { threshold: 0.1 },
        );

        observer.observe(containerRef.current);

        return () => observer.disconnect();
      }
    }, []);

    useEffect(() => {
      if (typeof window !== 'undefined' && containerRef.current) {
        const videoElement = containerRef.current.querySelector("video");
        if (!videoElement) return;

        const timeline = gsap.timeline({ paused: true });

        timeline.to(videoElement, {
          scale: 1.1,
          filter: "grayscale(0%)",
          duration: 0.5,
          ease: Power2.easeOut,
        });

        if (isHovering) {
          timeline.play();
        } else {
          timeline.reverse();
        }
      }
    }, [isHovering]);

    return (
      <div 
        ref={containerRef}
        className={`relative w-full h-full overflow-hidden bg-muted/20 ${className}`}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          onCanPlayThrough={() => setIsLoaded(true)}
          className={`w-full h-full object-cover transition-opacity duration-700 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
        {!isLoaded && poster && (
          <img src={poster} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
        )}
        {/* You can add a WebGL distortion effect here later if needed,
            but for now, the gsap animation provides a good visual */}
      </div>
    );
  },
);

VideoPreview.displayName = "VideoPreview";
