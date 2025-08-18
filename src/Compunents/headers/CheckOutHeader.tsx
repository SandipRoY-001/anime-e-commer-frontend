import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { Sun, MoonStar, ArrowLeft } from "lucide-react";

const CheckoutHeader = () => {
  const [isDark, setIsDark] = useState<boolean>(
    () => localStorage.getItem("theme") === "dark"
  );

  const pathName = useLocation().pathname;
  // inislise handle dark mode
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

  const handleDarkMode = () => {
    if (isDark) {
      localStorage.setItem("theme", "light");
      setIsDark(false);
      document.body.classList.remove("dark");
    } else {
      localStorage.setItem("theme", "dark");
      setIsDark(true);
      document.body.classList.add("dark");
    }
  };

  return (
    <header className="h-[4rem] w-full flex items-center justify-between xl:justify-evenly px-4 shadow-md sticky top-0 z-40 bg-white dark:bg-[#1b1b1b]">
      {/* logo */}
      <Link
        to={"/"}
        className="flex md:hidden items-center text-sm text-gray-500 font-semibold cursor-default"
      >
        <ArrowLeft className="text-violet-600 mx-2 cursor-pointer" />
        SHOPPING BAGS
      </Link>

      <Link
        to={"/"}
        className="hidden md:block ml-6 mr-auto font-extrabold text-3xl text-transparent bg-clip-text whitespace-nowrap bg-gradient-to-r from-violet-600 to-indigo-600"
      >
        Story Pixel
      </Link>
      {/* display status */}
      <section className="hidden  md:flex  items-center text-sm font-semibold md:space-x-1">
        <span
          className={`${
            pathName === "/checkout/bag" ? "text-violet-600" : "text-gray-500"
          } mx-1`}
        >
          Bag
        </span>
        <hr className="hidden md:block w-1 border-t border-gray-400" />
        <hr className="hidden md:block w-1 border-t border-gray-400" />
        <hr className="hidden md:block w-1 border-t border-gray-400" />
        <hr className="hidden md:block w-1 border-t border-gray-400" />
        <hr className="hidden md:block w-1 border-t border-gray-400" />

        <span
          className={`${
            pathName === "/checkout/address"
              ? "text-violet-600"
              : "text-gray-500"
          } mx-1`}
        >
          Address
        </span>
        <hr className="hidden md:block w-1 border-t border-gray-400" />
        <hr className="hidden md:block w-1 border-t border-gray-400" />
        <hr className="hidden md:block w-1 border-t border-gray-400" />
        <hr className="hidden md:block w-1 border-t border-gray-400" />
        <hr className="hidden md:block w-1 border-t border-gray-400" />
        <span
          className={`${
            pathName === "/checkout/payment"
              ? "text-violet-600"
              : "text-gray-500"
          } mx-1`}
        >
          Payment
        </span>
      </section>

      {/* Actionbar */}
      <div className="h-full w-max ml-auto mr-5 flex items-center gap-6 shrink-0">
        <hr className="rotate-180 border border-gray-300 h-[60%]" />

        <button
          className="p-2 bg-gray-300 w-[80px] rounded-full text-violet-800 border-none outline-none"
          type="button"
          onClick={handleDarkMode}
        >
          {isDark ? (
            <MoonStar
              className="bg-white rounded-full p-1 ml-auto duration-300 transition-all"
              strokeWidth={1.5}
              size={30}
            />
          ) : (
            <Sun className="bg-white rounded-full p-1 mr-auto" size={30} />
          )}
        </button>
      </div>
    </header>
  );
};

export default CheckoutHeader;
