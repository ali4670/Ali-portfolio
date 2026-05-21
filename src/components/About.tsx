import { KineticText } from "./KineticText";

export function About() {
  return (
    <section id="about" className="border-t border-white/5 px-6 py-48 md:px-10 bg-transparent">
      <div className="grid-12 gap-y-24">
        <div className="col-span-12 md:col-span-4">
          <p className="text-label opacity-40 tracking-[0.4em]">
            <span className="text-accent mr-3">●</span>
            003 / THE PHILOSOPHY
          </p>
        </div>
        
        <div className="col-span-12 md:col-span-8">
          <h2 className="font-heading text-6xl md:text-[10vw] leading-[0.8] tracking-tighter uppercase mb-20">
            <KineticText text="Code" className="block" />
            <KineticText text="meets" className="block opacity-40" delay={0.1} />
            <KineticText text="Emotion" className="block text-accent" delay={0.2} />
          </h2>

          <p className="max-w-[28ch] font-serif text-3xl md:text-5xl leading-[1.1] tracking-tight opacity-70 italic">
            I build the front, the back, and the small details—the ones nobody asks for, but everyone feels.
          </p>

          <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-16 border-t border-white/5 pt-16">
            <div>
              <p className="text-label text-accent mb-6">CORE STACK</p>
              <ul className="space-y-3 font-mono text-[11px] uppercase tracking-widest opacity-60">
                <li>React / Next.js</li>
                <li>TypeScript</li>
                <li>WebGL / Three.js</li>
                <li>Tailwind / GSAP</li>
              </ul>
            </div>
            <div>
              <p className="text-label text-accent mb-6">BACKEND</p>
              <ul className="space-y-3 font-mono text-[11px] uppercase tracking-widest opacity-60">
                <li>Node.js / NestJS</li>
                <li>PostgreSQL / Prisma</li>
                <li>Cloudflare Workers</li>
                <li>AWS Systems</li>
              </ul>
            </div>
            <div>
              <p className="text-label text-accent mb-6">EXPERIENCE</p>
              <p className="font-mono text-[11px] uppercase tracking-widest leading-loose opacity-60">
                4+ YEARS SHIPPING <br/> PRODUCTION GRADE APPS <br/> BASED IN CAIRO, EG
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
