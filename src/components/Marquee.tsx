const SKILLS = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Redux",
  "Tailwind CSS",
  "GSAP",
  "Framer Motion",
  "Sass",
  "Node.js",
  "NestJS",
  "Express.js",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Prisma",
  "Git",
  "Docker",
  "AWS",
];

export function Marquee() {
  const row = [...SKILLS, ...SKILLS];
  return (
    <section className="group/marquee relative overflow-hidden border-y border-rule py-10">
      <div className="flex items-center justify-between px-6 pb-6 md:px-10 group/header">
        <span className="text-label transition-transform duration-500 group-hover/header:translate-x-2">002 / stack</span>
        <span className="text-label transition-all duration-500 group-hover/marquee:text-accent group-hover/header:-translate-x-2">
          always shipping
        </span>
      </div>
      <div className="overflow-hidden whitespace-nowrap">
        <div className="marquee-track font-serif text-[9vw] leading-none transition-[animation-duration] duration-1000 group-hover/marquee:[animation-duration:80s] md:text-[6vw]">
          {row.map((s, i) => (
            <span key={i} className="group/item inline-flex cursor-none items-center gap-12">
              <span className="transition-colors duration-500 group-hover/item:text-accent">{`{ ${s} }`}</span>
              <span className="text-accent transition-transform duration-700 group-hover/marquee:scale-150">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
