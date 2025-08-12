import React from "react";
import { Outlet, Link } from "react-router";
import { Search } from "lucide-react";
import UserHeader from "../Compunents/headers/UserHeader";
import Footer from "../Compunents/footers/Footer";

const ProductLayout = () => {
  // const linkCommenStyle = ""
  return (
    <>
      <UserHeader />
      <section className="lg:hidden flex flex-col h-max w-full p-2 justify-center bg-white  dark:bg-[#1b1b1b]">
        <div className=" md:hidden mb-2 h-[2rem] w-full flex rounded-full border border-gray-300 dark:border-none">
          <input
            className="h-full w-[80%] px-4 outline-none border-none rounded-l-full text-gray-700"
            type="text"
            placeholder="Search..."
          />
          <button className="w-[20%] border-none outline-none" type="button">
            <Search
              className="h-full w-full p-1 text-center bg-purple-800 outline-none border-none rounded-r-full"
              color="white"
            />
          </button>
        </div>

        <nav className="lg:hidden flex h-[2.5rem] text-nowrap w-full max-md:justify-center items-center gap-2 px-4">
          <Link
            className="px-2 py-1 border border-violet-800 rounded-full text-xs font-semibold text-violet-800 hover:text-violet-600 inline-block hover:scale-105 transition-all"
            to={"/products/manga"}
          >
            Light Novels
          </Link>

          <Link
            className="px-2 py-1 border border-violet-800 rounded-full text-xs font-semibold text-violet-800 hover:text-violet-600 inline-block hover:scale-105 transition-all"
            to={"/products/manga"}
          >
            Manga
          </Link>
          <Link
            className="px-2 py-1 border border-violet-800 rounded-full text-xs font-semibold text-violet-800 hover:text-violet-600 inline-block hover:scale-105 transition-all"
            to={"/products/manga"}
          >
            Comics
          </Link>
        </nav>
      </section>

      <Outlet />
      <Footer />
    </>
  );
};

export default ProductLayout;
