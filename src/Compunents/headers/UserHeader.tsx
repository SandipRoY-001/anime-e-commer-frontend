import { lazy, useState } from "react";
import { Link, useLocation } from "react-router";
const NavHiddenMenu = lazy(() => import("./NavHiddenMenu"));
import UserDropdown from "../UserDropdown";
import {
  Menu,
  Heart,
  Handbag,
  BookOpenText,
  CircleX,
  ArrowUpDown,
  UserPen,
  LogOut,
} from "lucide-react";
import { SignedIn, SignedOut, useClerk, useUser } from "@clerk/clerk-react";
import SearchBar from "../SearchBar";
import ThemeButton from "../ThemeButton";
import { useGetHomeProductsQuery } from "../../services/backendProducts";
import { motion } from "motion/react";

type IBurgerSubMenu = "light Novals" | "Manga" | "Comics" | "";

const MotionLink = motion.create(Link);

const UserHeader = () => {
  const [showBurgerMenu, setBurgerMenu] = useState<boolean>(false);
  const [showBgrSubMenu, setBgrSubMenu] = useState<IBurgerSubMenu>("");
  const [showProfile, setShowProfile] = useState<boolean>(false);

  const { signOut } = useClerk();
  const { user } = useUser();
  const { data } = useGetHomeProductsQuery();
  const location = useLocation();
  const handleBurgerMenu = () => {
    setBurgerMenu(!showBurgerMenu);
    document.body.style.overflowY =
      document.body.style.overflowY === "hidden" ? "" : "hidden";
  };

  return (
    <motion.header
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ ease: "easeOut", duration: 0.2 }}
      className={`h-[4.5rem] w-full flex items-center justify-between xl:justify-evenly px-4 shadow-md 
      ${
        location.pathname === "/"
          ? "fixed bg-transparent"
          : "sticky bg-[#f9fafb]  dark:bg-[#1b1b1b]"
      } top-0 right-0 z-50 
         text-texts dark:text-white`}
    >
      {/* burger menu */}
      <nav className="flex-shrink-0 xl:hidden" aria-label="Mobile Navigation">
        <button
          className="cursor-pointer"
          aria-label="Open mobile menu"
          onClick={handleBurgerMenu}
        >
          <Menu strokeWidth={1.5} />
        </button>

        <div
          className={`h-[89dvh] w-full absolute z-50 top-0 ${
            showBurgerMenu ? "left-0" : "-left-full"
          } bg-black/50 h-[100dvh] w-full transition-all duration-300`}
          aria-hidden={!showBurgerMenu}
        >
          <aside className="h-full w-[70%] rounded-r-xl bg-white/60 dark:bg-black/60 backdrop-blur-md overflow-hidden overflow-y-auto">
            {/* header */}
            <header className="h-[15%] w-full flex justify-between px-4 items-center bg-[#6366f1]">
              <SignedOut>
                <button
                  className="m-2 p-1.5 font-semibold text-white text-sm border-2 border-white outline-none"
                  type="button"
                >
                  Login / SignUp
                </button>
              </SignedOut>
              <SignedIn>
                <p className="text-white text-xl font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
                  Welcome {user?.username}
                </p>
              </SignedIn>
              <button
                className="cursor-pointer text-white"
                onClick={handleBurgerMenu}
                aria-label="Close mobile menu"
              >
                <CircleX size={28} />
              </button>
            </header>

            {/* light novels */}
            <section className="my-4 p-2 border-b border-gray-400">
              <div className="space-x-2">
                <BookOpenText className="inline" size={20} />
                <button
                  className="font-bold text-violet-800 dark:text-violet-600 cursor-pointer"
                  onClick={() =>
                    setBgrSubMenu((prev) =>
                      prev === "light Novals" ? "" : "light Novals"
                    )
                  }
                  aria-expanded={showBgrSubMenu === "light Novals"}
                >
                  Light Novels
                </button>
              </div>

              {showBgrSubMenu === "light Novals" && (
                <ul
                  className="text-sm my-2 px-2 space-y-1.5"
                  aria-label="Light Novels genres"
                >
                  <li className="font-semibold text-violet-800 dark:text-violet-600">
                    Genres
                  </li>
                  {data?.topLightNovels &&
                    [...new Set(data.topLightNovels.map((e) => e.genres))].map(
                      (e, i) => (
                        <li
                          key={i}
                          className="hover:font-semibold cursor-pointer"
                        >
                          <Link
                            to={`/products/light-novel?genre=${e}`}
                            onClick={handleBurgerMenu}
                          >
                            {e}
                          </Link>
                        </li>
                      )
                    )}
                  <button
                    className="my-2 text-violet-800 dark:text-violet-600 font-semibold underline outline-none"
                    type="button"
                  >
                    View All
                  </button>
                </ul>
              )}
            </section>

            {/* manga */}
            <section className="my-4 p-2 border-b border-gray-400">
              <div className="space-x-2">
                <BookOpenText className="inline" size={20} />
                <button
                  className="font-bold text-violet-800 dark:text-violet-600 cursor-pointer"
                  onClick={() =>
                    setBgrSubMenu((prev) => (prev === "Manga" ? "" : "Manga"))
                  }
                  aria-expanded={showBgrSubMenu === "Manga"}
                >
                  Manga
                </button>
              </div>

              {showBgrSubMenu === "Manga" && (
                <ul
                  className="text-sm my-2 px-2 space-y-1.5"
                  aria-label="Manga genres"
                >
                  <li className="font-semibold text-violet-800 dark:text-violet-600">
                    Genres
                  </li>
                  {data?.topManga &&
                    [...new Set(data.topManga.map((e) => e.genres))].map(
                      (e, i) => (
                        <li
                          key={i}
                          className="hover:font-semibold cursor-pointer"
                        >
                          <Link
                            to={`/products/light-novel?genre=${e}`}
                            onClick={handleBurgerMenu}
                          >
                            {e}
                          </Link>
                        </li>
                      )
                    )}
                  <button
                    className="my-2 text-violet-800 dark:text-violet-600 font-semibold underline outline-none"
                    type="button"
                  >
                    View All
                  </button>
                </ul>
              )}
            </section>

            {/* comics */}
            <section className="my-4 p-2 border-b border-gray-400">
              <div className="space-x-2">
                <BookOpenText className="inline" size={20} />
                <button
                  className="font-bold text-violet-800 dark:text-violet-600 cursor-pointer"
                  onClick={() =>
                    setBgrSubMenu((prev) => (prev === "Comics" ? "" : "Comics"))
                  }
                  aria-expanded={showBgrSubMenu === "Comics"}
                >
                  Comics
                </button>
              </div>

              {showBgrSubMenu === "Comics" && (
                <ul
                  className="text-sm my-2 px-2 space-y-1.5"
                  aria-label="Comics genres"
                >
                  <li className="font-semibold text-violet-800 dark:text-violet-600">
                    Genres
                  </li>
                  {data?.topComics &&
                    [...new Set(data.topComics.map((e) => e.genres))].map(
                      (e, i) => (
                        <li
                          key={i}
                          className="hover:font-semibold cursor-pointer"
                        >
                          <Link
                            to={`/products/light-novel?genre=${e}`}
                            onClick={handleBurgerMenu}
                          >
                            {e}
                          </Link>
                        </li>
                      )
                    )}
                  <button
                    className="my-2 text-violet-800 dark:text-violet-600 font-semibold underline outline-none"
                    type="button"
                  >
                    View All
                  </button>
                </ul>
              )}
            </section>

            <SignedIn>
              <nav className="m-4 space-y-2" aria-label="User menu">
                <button className="w-full flex items-center justify-between hover:font-medium hover:text-violet-600 cursor-pointer">
                  <span className="text-sm font-semibold">My Orders</span>
                  <ArrowUpDown size={16} />
                </button>

                <button className="w-full flex items-center justify-between hover:font-medium hover:text-violet-600 cursor-pointer">
                  <span className="text-sm font-semibold">My Profile</span>
                  <UserPen size={16} />
                </button>

                <button
                  className="w-full flex items-center justify-between font-medium text-violet-600 cursor-pointer"
                  onClick={() => signOut()}
                >
                  <span className="font-semibold">Logout</span>
                  <LogOut size={16} />
                </button>
              </nav>
            </SignedIn>
          </aside>
        </div>
      </nav>

      {/* logo */}
      <MotionLink
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        to={"/"}
        className="mx-6 text-primaryColor font-extrabold text-3xl whitespace-nowrap"
      >
        Story Pixel
      </MotionLink>

      {/* Desktop navbar */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [-8, 8, -6, 6, -2, 0] }}
        transition={{
          duration: 0.7,
          delay: 0.5,
          ease: "easeOut",
        }}
        className="relative hidden xl:flex items-center justify-evenly h-full w-max text-nowrap space-x-8 text-sm font-semibold"
        aria-label="Main navigation"
      >
        {/* light Novel */}
        <div className="h-full flex flex-col justify-center cursor-pointer group">
          <Link
            to="/products/light-novel"
            className="font-bold text-sm relative after:content-[''] after:absolute after:left-0 after:-bottom-full after:h-[2px] after:w-full after:scale-x-0 after:origin-center after:transition-transform after:duration-300
            group-hover:text-secondaryColor group-hover:after:bg-[#f43f5e] group-hover:dark:after:bg-[#f43f5e] group-hover:after:scale-x-100"
          >
            Light Novels
          </Link>
          {data?.topLightNovels && (
            <NavHiddenMenu
              category="light-novel"
              geners={[
                ...new Set(data.topLightNovels.map((e) => e.genres)),
              ].slice(0, 10)}
              populareTitels={[
                ...new Set(data.topLightNovels.map((e) => e.title)),
              ].slice(0, 10)}
              bannerImg={[
                "https://m.media-amazon.com/images/I/81zNudF+N6L._UF894,1000_QL80_.jpg",
                "https://m.media-amazon.com/images/I/91m+Gr6ddbL.jpg",
                "https://m.media-amazon.com/images/I/81lxotAeXfL._UF1000,1000_QL80_.jpg",
              ]}
            />
          )}
        </div>

        {/* manga */}
        <div className="h-full flex flex-col justify-center cursor-pointer group">
          <Link
            to={"products/manga"}
            className="font-bold text-sm relative after:content-[''] after:absolute after:left-0 after:-bottom-full after:h-[2px] after:w-full after:scale-x-0 after:origin-center after:transition-transform after:duration-300
            group-hover:text-secondaryColor group-hover:after:bg-[#f43f5e] group-hover:dark:after:bg-[#f43f5e] group-hover:after:scale-x-100"
          >
            Manga
          </Link>
          {data?.topManga && (
            <NavHiddenMenu
              category="manga"
              geners={[...new Set(data.topManga.map((e) => e.genres))].slice(
                0,
                10
              )}
              populareTitels={[
                ...new Set(data.topManga.map((e) => e.title)),
              ].slice(0, 10)}
              bannerImg={[
                "https://m.media-amazon.com/images/I/81zNudF+N6L._UF894,1000_QL80_.jpg",
                "https://m.media-amazon.com/images/I/91m+Gr6ddbL.jpg",
                "https://m.media-amazon.com/images/I/81lxotAeXfL._UF1000,1000_QL80_.jpg",
              ]}
            />
          )}
        </div>

        {/* comics */}
        <div className="h-full flex flex-col justify-center cursor-pointer group">
          <Link
            to={"products/comics"}
            className="font-bold text-sm relative after:content-[''] after:absolute after:left-0 after:-bottom-full after:h-[2px] after:w-full after:scale-x-0 after:origin-center after:transition-transform after:duration-300
            group-hover:text-secondaryColor group-hover:after:bg-[#f43f5e] group-hover:dark:after:bg-[#f43f5e] group-hover:after:scale-x-100"
          >
            Comics
          </Link>
          {data?.topComics && (
            <NavHiddenMenu
              category="comics"
              geners={[...new Set(data.topComics.map((e) => e.genres))].slice(
                0,
                10
              )}
              populareTitels={[
                ...new Set(data.topComics.map((e) => e.title)),
              ].slice(0, 10)}
              bannerImg={[
                "https://m.media-amazon.com/images/I/81zNudF+N6L._UF894,1000_QL80_.jpg",
                "https://m.media-amazon.com/images/I/91m+Gr6ddbL.jpg",
                "https://m.media-amazon.com/images/I/81lxotAeXfL._UF1000,1000_QL80_.jpg",
              ]}
            />
          )}
        </div>
      </motion.nav>

      {/* searchbar */}
      <SearchBar className="max-md:hidden ml-auto h-3/5 w-full min-w-52 max-w-[380px] flex rounded-full" />

      {/* Actionbar */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="h-full w-max ml-[2%] mr-5 flex items-center gap-3 sm:gap-6 shrink-0"
      >
        <Link
          to={"/products/wishlist"}
          className="relative h-full flex items-center"
          aria-label="Wishlist"
        >
          {(user?.unsafeMetadata?.wishlist as string[])?.length > 0 && (
            <span className="absolute top-[17px] left-[17px] h-[17px] w-[17px] text-center text-xs font-semibold rounded-full text-white bg-accent backdrop-blur-sm">
              {(user?.unsafeMetadata?.wishlist as string[])?.length}
            </span>
          )}

          <Heart className="text-primaryColor" />
        </Link>
        <Link
          to={"/checkout/bag"}
          className="relative h-full flex items-center"
          aria-label="Shopping Bag"
        >
          {(user?.unsafeMetadata?.bagitems as string[])?.length > 0 && (
            <span className="absolute top-[17px] left-[17px] h-[17px] w-[17px] text-center text-xs font-semibold rounded-full text-white bg-accent backdrop-blur-sm">
              {(user?.unsafeMetadata?.bagitems as string[])?.length}
            </span>
          )}

          <Handbag className="text-primaryColor" />
        </Link>

        <hr className="rotate-180 border border-gray-300 h-[60%]" />

        <SignedOut>
          <Link
            to={"/Login"}
            className="hidden xl:block px-1 py-2 text-xs font-semibold outline-none border-2 border-primaryColor text-primaryColor"
          >
            logIn / SignUp
          </Link>
        </SignedOut>

        <SignedIn>
          <div className="hidden xl:block relative h-max">
            <button
              className="h-[40px] w-[40px] rounded-full bg-primaryColor text-white text-center"
              type="button"
              onClick={() => setShowProfile((prev) => !prev)}
              aria-label="User menu"
            >
              {user?.username?.[0]?.toUpperCase()}
            </button>
            {showProfile && <UserDropdown setShowProfile={setShowProfile} />}
          </div>
        </SignedIn>

        <ThemeButton />
      </motion.div>
    </motion.header>
  );
};

export default UserHeader;
