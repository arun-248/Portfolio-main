import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  className?: string;
}

/** Sliding sun | moon switch. Light half on the left, night half on the right. */
export function ThemeToggle({ isDark, onToggle, className = '' }: ThemeToggleProps) {
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      title={label}
      onClick={onToggle}
      className={`relative inline-flex shrink-0 items-center w-[72px] h-9 p-1 rounded-full border transition-all duration-300
        focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-cyan-400
        bg-gradient-to-r from-white from-50% to-[#16205A] to-50% border-az-border shadow-glass
        dark:bg-none dark:bg-gray-800 dark:border-gray-700 dark:shadow-none ${className}`}
    >
      {/* Sliding knob */}
      <span
        aria-hidden="true"
        className={`absolute top-1 left-1 w-7 h-7 rounded-full transition-transform duration-300 ease-out
          bg-amber-100 ring-1 ring-amber-300/70 shadow
          dark:bg-cyan-400/20 dark:ring-cyan-400/50 dark:shadow-none
          ${isDark ? 'translate-x-[34px]' : 'translate-x-0'}`}
      />
      <span className="relative z-10 flex w-7 h-7 items-center justify-center" aria-hidden="true">
        <Sun className="w-4 h-4 text-amber-500 dark:text-gray-500" />
      </span>
      <span className="relative z-10 ml-[6px] flex w-7 h-7 items-center justify-center" aria-hidden="true">
        <Moon className="w-4 h-4 text-white/90 dark:text-cyan-300" />
      </span>
    </button>
  );
}
