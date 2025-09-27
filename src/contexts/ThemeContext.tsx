import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "theme-light" | "theme-dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    // 从localStorage获取保存的主题，默认为light
    const savedTheme = localStorage.getItem("theme") as Theme;
    return savedTheme || "theme-light";
  });

  useEffect(() => {
    // 应用主题到document
    document.documentElement.classList.remove("theme-light", "theme-dark");
    document.documentElement.classList.add(theme);

    // 设置data-theme属性以支持CSS选择器
    document.documentElement.setAttribute(
      "data-theme",
      theme.replace("theme-", "")
    );

    // 保存主题到localStorage
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme === "theme-light" ? "theme-dark" : "theme-light"
    );
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
