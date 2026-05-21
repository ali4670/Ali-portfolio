import { useEffect, useState } from "react";

export function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [targetPos, setTargetPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setTargetPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement;
      const projectItem = target.closest(".group.cursor-none");
      const link = target.closest("a, button");

      if (projectItem) {
        setIsHovering(true);
        setCursorText("VIEW");
      } else if (link) {
        setIsHovering(true);
        setCursorText("");
      } else {
        setIsHovering(false);
        setCursorText("");
      }
    };

    const animate = () => {
      setPosition((prev) => ({
        x: prev.x + (targetPos.x - prev.x) * 0.15,
        y: prev.y + (targetPos.y - prev.y) * 0.15,
      }));
      requestAnimationFrame(animate);
    };
    const raf = requestAnimationFrame(animate);

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      cancelAnimationFrame(raf);
    };
  }, [targetPos, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
      >
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent flex items-center justify-center transition-all duration-500 ease-kvs"
          style={{
            width: isHovering ? (cursorText ? "80px" : "40px") : "8px",
            height: isHovering ? (cursorText ? "80px" : "40px") : "8px",
            opacity: isHovering ? 0.9 : 1,
            mixBlendMode: cursorText ? "normal" : "difference",
          }}
        >
          {cursorText && (
            <span className="font-mono text-[10px] font-bold text-accent-foreground tracking-widest animate-in fade-in zoom-in duration-300">
              {cursorText}
            </span>
          )}
        </div>

        {/* Outer Ring */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/30 transition-all duration-700 ease-kvs"
          style={{
            width: isHovering ? (cursorText ? "100px" : "60px") : "12px",
            height: isHovering ? (cursorText ? "100px" : "60px") : "12px",
            transform: `scale(${isHovering ? 1 : 0})`,
            opacity: isHovering ? 0.5 : 0,
          }}
        />
      </div>
      <style>{`
        @media (min-width: 768px) {
          a, button, [role="button"], .cursor-none {
            cursor: none !important;
          }
        }
      `}</style>
    </>
  );
}
