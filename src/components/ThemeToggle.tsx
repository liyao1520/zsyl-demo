import React from "react";
import { useTheme } from "../contexts/ThemeContext";

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="
        fixed top-4 right-4 z-50
        p-3 rounded-full
        bg-[var(--color-bg-primary)]
        border border-[var(--color-border)]
        shadow-[var(--shadow-lg)] hover:shadow-[var(--shadow-xl)]
        transition-all duration-300
        hover:scale-105 active:scale-95
        hover:border-[var(--color-border-hover)]
        focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2
        focus:ring-offset-[var(--color-bg-primary)]
      "
      aria-label={`切换到${theme === "theme-light" ? "暗色" : "亮色"}主题`}
      title={`当前主题：${theme === "theme-light" ? "亮色" : "暗色"}，点击切换`}
    >
      {theme === "theme-light" ? (
        // 月亮图标 - 暗色模式
        <svg
          className="w-5 h-5 text-[var(--color-text-secondary)]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
        </svg>
      ) : (
        // 太阳图标 - 亮色模式
        <svg
          className="w-5 h-5 text-[var(--color-text-secondary)]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
          />
        </svg>
      )}
    </button>
  );
};

export default ThemeToggle;
