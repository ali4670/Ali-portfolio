import { useEffect, useState } from "react";

export function Preloader() {
  const [n, setN] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const dur = 2200;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setGone(true), 350);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (gone) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col justify-between p-6 md:p-10 bg-background text-foreground"
      style={{ transition: "opacity 350ms ease", opacity: n >= 100 ? 0 : 1 }}
    >
      <div className="flex items-start justify-between">
        <span className="text-label">{"{ ali_ahmed / portfolio }"}</span>
        <span className="text-label">v01 — 2026</span>
      </div>

      <div className="font-mono text-[18vw] leading-none tracking-tighter md:text-[14vw]">
        {String(n).padStart(3, "0")}
        <span className="text-muted-foreground">%</span>
      </div>

      <div>
        <div className="hairline mb-3" />
        <div className="flex items-end justify-between font-mono text-xs text-muted-foreground">
          <span>loading assets · three.js · spline · type</span>
          <span>cairo / eg</span>
        </div>
      </div>
    </div>
  );
}
