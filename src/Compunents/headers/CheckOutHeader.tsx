import { Link, useLocation } from "react-router";
import { ArrowLeft } from "lucide-react";
import ThemeButton from "../ThemeButton";

const CheckoutHeader = () => {
  const pathName = useLocation().pathname;

  return (
    <header className="h-[4rem] w-full flex items-center justify-between xl:justify-evenly px-4 shadow-md sticky top-0 z-40  bg-violet-300 dark:bg-[#1b1b1b] ">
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
            pathName === "/checkout/bag"
              ? "text-violet-800 dark:text-violet-600"
              : "text-violet-500 dark:text-gray-500"
          } mx-1`}
        >
          Bag
        </span>
        <hr className="hidden md:block w-1 border-t border-gray-500" />
        <hr className="hidden md:block w-1 border-t border-gray-500" />
        <hr className="hidden md:block w-1 border-t border-gray-500" />
        <hr className="hidden md:block w-1 border-t border-gray-500" />
        <hr className="hidden md:block w-1 border-t border-gray-500" />

        <span
          className={`${
            pathName === "/checkout/address"
              ? "text-violet-800 dark:text-violet-600"
              : "text-violet-500 dark:text-gray-500"
          } mx-1`}
        >
          Address
        </span>
        <hr className="hidden md:block w-1 border-t border-gray-500" />
        <hr className="hidden md:block w-1 border-t border-gray-500" />
        <hr className="hidden md:block w-1 border-t border-gray-500" />
        <hr className="hidden md:block w-1 border-t border-gray-500" />
        <hr className="hidden md:block w-1 border-t border-gray-500" />
        <span
          className={`${
            pathName === "/checkout/payment"
              ? "text-violet-800 dark:text-violet-600"
              : "text-violet-500 dark:text-gray-500"
          } mx-1`}
        >
          Payment
        </span>
      </section>

      {/* right side */}
      <div className="h-full w-max ml-auto mr-5 flex items-center gap-6 shrink-0">
        <hr className="rotate-180 border border-gray-300 h-[60%]" />
        <ThemeButton />
      </div>
    </header>
  );
};

export default CheckoutHeader;
