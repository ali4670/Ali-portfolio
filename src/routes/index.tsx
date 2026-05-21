import { createFileRoute } from "@tanstack/react-router";
import { Preloader } from "@/components/Preloader";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Cursor } from "@/components/Cursor";
import { VisualOrchestrator } from "@/components/VisualOrchestrator";
import { FallingPattern } from "@/components/ui/falling-pattern";
import { DockTheme } from "@/components/ui/mac-os-dock";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Ali Ahmed — Principal Creative Technologist · Cairo" },
      {
        name: "description",
        content:
          "Portfolio of Ali Ahmed, Principal Creative Technologist. Expert in Full-stack, 3D Design (Spline/R3F), and Motion Architecture.",
      },
    ],
  }),
});

function Index() {
  return (
    <VisualOrchestrator>
      <FallingPattern className="fixed inset-0 z-0" />
      <main className="relative z-10 bg-transparent text-foreground selection:bg-accent selection:text-accent-foreground">
        <div className="noise-overlay" />
        <Cursor />
        <Preloader />
        <Hero />
        <Marquee />
        <Projects />
        <About />
        <Contact />
      </main>
      <DockTheme />
    </VisualOrchestrator>
  );
}
