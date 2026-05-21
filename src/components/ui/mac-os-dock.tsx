"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  Pencil,
  Mail,
  Sun,
  Moon,
  Linkedin,
  Github,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

// X (Twitter) icon — not in lucide, inline SVG
const XIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2H21l-6.52 7.451L22 22h-6.84l-4.79-6.27L4.8 22H2l7.02-8.02L2 2h6.92l4.33 5.74L18.244 2Zm-1.2 18.4h1.62L7.04 3.5H5.32l11.724 16.9Z" />
  </svg>
);

interface DockItemData {
  href: string;
  label: string;
  icon: LucideIcon | React.FC<{ className?: string }>;
}

const NAV_ITEMS: DockItemData[] = [
  { href: "#hero", icon: Home, label: "Home" },
  { href: "#projects", icon: Pencil, label: "Projects" },
];

const SOCIAL_ITEMS: DockItemData[] = [
  { href: "https://github.com/ali4670", icon: Github, label: "GitHub" },
  { href: "#", icon: Linkedin, label: "LinkedIn" },
  { href: "#", icon: XIcon, label: "X" },
  { href: "mailto:hello@example.com", icon: Mail, label: "Email" },
];

function Tooltip({
  children,
  content,
}: {
  children: React.ReactNode;
  content: string;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div
      className="relative flex items-center"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs font-medium text-background shadow-lg"
        >
          {content}
        </motion.span>
      )}
    </div>
  );
}

function DockButton({
  children,
  onClick,
  href,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
}) {
  const cls =
    "flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-foreground/80 backdrop-blur transition-all hover:bg-white/15 hover:text-foreground hover:scale-110";
  if (href) {
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

function Separator() {
  return <div className="mx-1 h-8 w-px bg-white/15" />;
}

export function DockTheme() {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", next);
    }
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "pointer-events-auto flex items-center gap-1 rounded-full border border-white/10 bg-black/40 px-2 py-2 shadow-2xl backdrop-blur-xl",
        )}
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Tooltip key={item.label} content={item.label}>
              <DockButton href={item.href}>
                <Icon className="h-5 w-5" />
              </DockButton>
            </Tooltip>
          );
        })}

        <Separator />

        {SOCIAL_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Tooltip key={item.label} content={item.label}>
              <DockButton href={item.href}>
                <Icon className="h-5 w-5" />
              </DockButton>
            </Tooltip>
          );
        })}

        <Separator />

        <Tooltip content={isDark ? "Light mode" : "Dark mode"}>
          <DockButton onClick={toggleTheme}>
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </DockButton>
        </Tooltip>
      </motion.div>
    </div>
  );
}

export default DockTheme;
