import { useEffect, useState } from "react";
import { useTheme } from "../hooks/useTheme";
import { ThemeToggle } from "./ui/ThemeToggle";

// ✅ Navbar Items
const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Certifications", href: "#certifications" },
  { name: "Highlights", href: "#highlights" }, // fixed
  { name: "Contact", href: "#contact" },
];

// Highlights the section currently in view (used for the light-theme active pill)
function useActiveSection() {
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);
    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const active = useActiveSection();

  const linkClass = (href: string) =>
    `transition ${
      active === href ? "text-violet-700 font-medium dark:font-normal" : "text-ink-soft"
    } hover:text-violet-700 dark:text-gray-300 dark:hover:text-cyan-400`;

  return (
    <nav className="fixed w-full z-50 backdrop-blur-md bg-white/70 border-b border-white shadow-[0_4px_24px_rgba(124,58,237,0.10)] dark:bg-black/70 dark:border-transparent dark:shadow-none">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo (Stylized "A") + name (name shown in light theme) */}
        <a href="#home" className="flex items-center" aria-label="Home">
          <div className="w-10 h-10 flex items-center justify-center rounded-full 
            bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-extrabold text-2xl shadow-lg">
            A
          </div>
        </a>

        {/* Desktop Menu + theme switch on the right */}
        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} className={linkClass(item.href)}>
              {item.name}
            </a>
          ))}
          <div>
            <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
          </div>
        </div>

        {/* Mobile: theme switch + menu toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="text-2xl text-ink hover:text-violet-700 dark:text-gray-300 dark:hover:text-cyan-400 focus:outline-none"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden px-4 py-2 space-y-2 bg-white/95 backdrop-blur-md border-t border-az-border dark:bg-black/90 dark:border-transparent">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`block py-1 ${
                active === item.href ? "text-violet-700 font-medium dark:font-normal" : "text-ink-soft"
              } hover:text-violet-700 dark:text-gray-300 dark:hover:text-cyan-400`}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
