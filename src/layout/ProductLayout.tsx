import { Outlet, Link } from "react-router";
import UserHeader from "../Compunents/headers/ProductHeader";
import Footer from "../Compunents/footers/Footer";
import SearchBar from "../Compunents/SearchBar";
import { useUser } from "@clerk/clerk-react";
import AnimeLoader from "../pages/LoadingPage";
import { Toaster } from "react-hot-toast";

const ProductLayout = () => {
  const { isLoaded } = useUser();
  if (!isLoaded) return <AnimeLoader />;
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { fontSize: "14px" },
        }}
      />
      <UserHeader />
      <section className="lg:hidden flex flex-col h-max w-full p-2 justify-center bg-white  dark:bg-[#1b1b1b]">
        <SearchBar className="md:hidden my-2 h-[3rem] px-4" />

        <nav className="lg:hidden flex h-[2.5rem] text-nowrap w-full max-md:justify-center items-center gap-2 px-4">
          <Link
            className="px-2 py-1 border border-primaryColor rounded-full text-xs font-semibold text-primaryColor hover:text-primaryColor inline-block hover:scale-105 transition-all"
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
