import { useEffect, useState } from "react";

const ThemeButton = () => {
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") {
      document.body.classList.add("dark");
      setIsDark(true);
    } else {
      document.body.classList.remove("dark");
      setIsDark(false);
    }
  }, []);

  // Toggle function
  const toggleTheme = () => {
    if (isDark) {
      localStorage.setItem("theme", "light");
      document.body.classList.remove("dark");
      setIsDark(false);
    } else {
      localStorage.setItem("theme", "dark");
      document.body.classList.add("dark");
      setIsDark(true);
    }
  };

  return (
    <div
      onClick={toggleTheme}
      className="w-14 h-8 flex items-center rounded-full cursor-pointer px-1 transition-colors duration-300 bg-gray-300"
    >
      <div
        className={`w-6 h-6 rounded-full shadow-md transform transition-transform duration-300
          ${isDark ? "translate-x-6 bg-black" : "translate-x-0 bg-violet-600"}`}
      />
    </div>
  );
};

export default ThemeButton;
