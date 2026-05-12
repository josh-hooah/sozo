import React, { useEffect, useState } from "react";
import Navbar from "../navbar";
import Footer  from "../footer";  

export default function MainLayout({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("sozo_theme") || "light";
  });

  useEffect(() => {
    document.body.classList.toggle("light-theme", theme === "light");
    document.body.classList.toggle("dark-theme", theme === "dark");
    localStorage.setItem("sozo_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <div className="max-w-6xl mx-auto p-4">{children}</div>
      <Footer />
    </div>
  );
}