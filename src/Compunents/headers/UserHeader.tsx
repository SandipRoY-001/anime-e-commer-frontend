import { useEffect, useState } from "react";
import { Link } from "react-router";
import NavHiddenMenu from "./NavHiddenMenu";
import {
  Menu,
  Heart,
  Handbag,
  Sun,
  MoonStar,
  BookOpenText,
  CircleX,
  ArrowUpDown,
  UserPen,
  LogOut,
} from "lucide-react";
import { SignedIn, SignedOut, useClerk } from "@clerk/clerk-react";
import SearchBar from "../SearchBar";

export interface Imenu {
  catagory: string[];
  list: string[];
}

export interface IMenuOptions {
  manga: Imenu;
  lightNovals: Imenu;
  comics: Imenu;
}

type IBurgerSubMenu = "light Novals" | "Manga" | "Comics" | "";

const UserHeader = () => {
  const { user, signOut } = useClerk();
  const [showBurgerMenu, setBurgerMenu] = useState<boolean>(false);
  const [showBgrSubMenu, setBgrSubMenu] = useState<IBurgerSubMenu>("");
  const [showMenu, SetShowMenu] = useState<
    "manga" | "lightNovals" | "comics" | ""
  >("");
  const [category] = useState<IMenuOptions>({
    manga: {
      catagory: [
        "Action",
        "Romance",
        "Comedy",
        "Fantasy",
        "Slice of Life",
        "Isekai",
        "Horror",
        "Sports",
      ],
      list: [
        "One Piece",
        "Attack on Titan",
        "My Hero Academia",
        "Bleach",
        "Kaguya-sama",
        "Fairy Tail",
        "Black Clover",
        "Arifureta",
        "That Time I Got Reincarnated as a Slime",
        "Uzumaki",
        "Tokyo Ghoul",
        "Haikyuu!!",
      ],
    },
    lightNovals: {
      catagory: [
        "Action",
        "Romance",
        "Comedy",
        "Fantasy",
        "Isekai",
        "Mystery",
        "Sci-Fi",
        "Drama",
      ],
      list: [
        "Sword Art Online",
        "The Devil is a Part-Timer!",
        "Torture Princess",
        "How Not to Summon a Demon Lord",
        "Re:Zero",
        "No Game No Life",
        "The Saga of Tanya the Evil",
        "Hyouka",
        "Another",
        "All You Need Is Kill",
        "Violet Evergarden",
        "I Want to Eat Your Pancreas",
      ],
    },
    comics: {
      catagory: [
        "Superhero",
        "Sci-Fi",
        "Fantasy",
        "Crime",
        "Horror",
        "Romance",
        "Coming of Age",
        "Adventure",
      ],
      list: [
        "Batman: The Long Halloween",
        "Watchmen",
        "Invincible",
        "Daredevil: Born Again",
        "Saga",
        "Paper Girls",
        "Sandman",
        "Criminal",
        "100 Bullets",
        "Locke & Key",
        "The Walking Dead",
        "American Vampire",
        "Blankets",
      ],
    },
  });
  const [showProfile, setShowProfile] = useState<boolean>(false);
  const [isDark, setIsDark] = useState<boolean>(
    () => localStorage.getItem("theme") === "dark"
  );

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

  const handleBurgerMenu = () => {
    setBurgerMenu(!showBurgerMenu);
    document.body.style.overflowY =
      document.body.style.overflowY === "hidden" ? "" : "hidden";
  };

  return (
    <header className="h-[4rem] w-full flex items-center justify-between xl:justify-evenly px-4 shadow-md sticky top-0 z-40 bg-white dark:bg-[#1b1b1b]">
      {/* burger menu */}
      <section className="flex-shrink-0 xl:hidden">
        <Menu
          className="cursor-pointer"
          strokeWidth={1.5}
          onClick={handleBurgerMenu}
        />
        <div
          className={`[h-100dvh] w-full absolute z-50 top-full ${
            showBurgerMenu ? "left-0" : "-left-full"
          } bg-black/50 dark:bg-white/50 h-[100dvh] w-[99dvw] transition-all duration-300`}
        >
          <section className="h-full w-[60%] rounded-r-xl bg-[#f3f3f3] dark:bg-[#1b1b1b]">
            {/* header */}
            <div className="h-[10%] w-full flex justify-between px-4 items-center bg-violet-800 ">
              <SignedOut>
                {" "}
                <button
                  className="m-2 p-1.5 font-semibold text-white text-sm border-2 border-white outline-none"
                  type="button"
                >
                  Login / SignUp
                </button>
              </SignedOut>
              <SignedIn>
                <p className="text-white text-xl font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
                  {" "}
                  Welcome {user?.username}
                </p>
              </SignedIn>
              <CircleX
                className="cursor-pointer text-white"
                onClick={handleBurgerMenu}
                size={28}
              />
            </div>
            {/* light novels */}
            <div className="my-4 p-2 border-b border-gray-400">
              <div className="space-x-2">
                <BookOpenText className="inline" size={20} />{" "}
                <span
                  className="font-bold text-violet-800 dark:text-violet-600 cursor-pointer"
                  onClick={() =>
                    setBgrSubMenu((prev) =>
                      prev === "light Novals" ? "" : "light Novals"
                    )
                  }
                >
                  Light Novels
                </span>
              </div>

              {showBgrSubMenu === "light Novals" && (
                <ul className="text-sm my-2 px-2 space-y-1.5">
                  <li className="font-semibold text-violet-800  dark:text-violet-600">
                    Genres
                  </li>
                  {category.lightNovals.catagory.map((e, i) => (
                    <li className="hover:font-semibold cursor-pointer" key={i}>
                      <Link to={"/"}>{e}</Link>
                    </li>
                  ))}
                  <button
                    className="my-2 text-violet-800  dark:text-violet-600 font-semibold underline outline-none"
                    type="button"
                  >
                    View All
                  </button>
                </ul>
              )}
            </div>

            {/* manga*/}
            <div className="my-4 p-2 border-b border-gray-400">
              <div className="space-x-2">
                <BookOpenText className="inline" size={20} />{" "}
                <span
                  className="font-bold text-violet-800 dark:text-violet-600 cursor-pointer"
                  onClick={() =>
                    setBgrSubMenu((prev) => (prev === "Manga" ? "" : "Manga"))
                  }
                >
                  Manga
                </span>
              </div>

              {showBgrSubMenu === "Manga" && (
                <ul className="text-sm my-2 px-2 space-y-1.5">
                  <li className="font-semibold text-violet-800  dark:text-violet-600">
                    Genres
                  </li>
                  {category.manga.catagory.map((e, i) => (
                    <li className="hover:font-semibold cursor-pointer" key={i}>
                      <Link to={"/"}>{e}</Link>
                    </li>
                  ))}
                  <button
                    className="my-2 text-violet-800  dark:text-violet-600 font-semibold underline outline-none"
                    type="button"
                  >
                    View All
                  </button>
                </ul>
              )}
            </div>

            {/*comics*/}
            <div className="my-4 p-2 border-b border-gray-400">
              <div className="space-x-2">
                <BookOpenText className="inline" size={20} />{" "}
                <span
                  className="font-bold text-violet-800 dark:text-violet-600 cursor-pointer"
                  onClick={() =>
                    setBgrSubMenu((prev) => (prev === "Comics" ? "" : "Comics"))
                  }
                >
                  Comics
                </span>
              </div>

              {showBgrSubMenu === "Comics" && (
                <ul className="text-sm my-2 px-2 space-y-1.5">
                  <li className="font-semibold text-violet-800  dark:text-violet-600">
                    Genres
                  </li>
                  {category.comics.catagory.map((e, i) => (
                    <li className="hover:font-semibold cursor-pointer" key={i}>
                      <Link to={"/"}>{e}</Link>
                    </li>
                  ))}
                  <button
                    className="my-2 text-violet-800  dark:text-violet-600 font-semibold underline outline-none"
                    type="button"
                  >
                    View All
                  </button>
                </ul>
              )}
            </div>
            <SignedIn>
              <div className="m-4 space-y-2">
                <div className="w-full flex items-center justify-between hover:font-medium  hover:text-violet-600 cursor-pointer">
                  <p className="text-sm font-semibold">My Orders</p>
                  <ArrowUpDown className="" size={16} />
                </div>

                <div className="w-full flex items-center justify-between hover:font-medium  hover:text-violet-600 cursor-pointer">
                  <p className="text-sm font-semibold">My Profile</p>
                  <UserPen size={16} />
                </div>

                <div
                  className="w-full  flex items-center justify-between font-medium text-violet-600 cursor-pointer"
                  onClick={() => signOut()}
                >
                  <p className="font-semibold">longout</p>
                  <LogOut size={16} />
                </div>
              </div>
            </SignedIn>
          </section>
        </div>
      </section>
      {/* logo */}
      <Link
        to={"/"}
        className="mx-6 font-extrabold text-3xl text-transparent bg-clip-text whitespace-nowrap bg-gradient-to-r from-violet-600 to-indigo-600"
      >
        Story Pixel
      </Link>

      {/* Navbar */}
      <nav className="relative hidden xl:flex items-center justify-evenly h-full w-max text-nowrap space-x-8 text-sm font-semibold">
        {/* light Novel */}
        <div
          className="h-full flex flex-col justify-center cursor-pointer"
          onMouseEnter={() => setTimeout(() => SetShowMenu("lightNovals"), 300)}
          onMouseLeave={() => setTimeout(() => SetShowMenu(""), 300)}
        >
          <Link
            to="/Light Novels"
            className={`relative after:content-[''] after:absolute after:left-0 after:-bottom-full after:h-[2px] after:w-full after:scale-x-0 after:origin-center after:transition-transform after:duration-300  ${
              showMenu === "lightNovals"
                ? "text-violet-800 dark:text-violet-600 after:bg-violet-800 dark:after:bg-violet-600 after:scale-x-100"
                : ""
            }`}
          >
            Light Novels
          </Link>
          {showMenu === "lightNovals" && (
            <NavHiddenMenu
              category={category.lightNovals.catagory}
              populareTitels={category.lightNovals.list}
              bannerImg={[
                "https://m.media-amazon.com/images/I/81zNudF+N6L._UF894,1000_QL80_.jpg",
                "https://m.media-amazon.com/images/I/91m+Gr6ddbL.jpg",
                "https://m.media-amazon.com/images/I/81lxotAeXfL._UF1000,1000_QL80_.jpg",
              ]}
            />
          )}
        </div>

        {/* mange */}
        <div
          className="h-full flex flex-col justify-center cursor-pointer"
          onMouseEnter={() => setTimeout(() => SetShowMenu("manga"), 300)}
          onMouseLeave={() => setTimeout(() => SetShowMenu(""), 300)}
        >
          <Link
            className={`relative after:content-[''] after:absolute after:left-0 after:-bottom-full after:h-[2px] after:w-full after:bg-violet-800
             after:scale-x-0 after:origin-center after:transition-transform after:duration-300 ${
               showMenu === "manga"
                 ? "text-violet-800 dark:text-violet-600 after:bg-violet-800 dark:after:bg-violet-600 after:scale-x-100"
                 : ""
             }`}
            to={"/Manga"}
          >
            Manga
          </Link>
          {showMenu === "manga" && (
            <NavHiddenMenu
              category={category.manga.catagory}
              populareTitels={category.manga.list}
              bannerImg={[
                "https://d28hgpri8am2if.cloudfront.net/book_images/cvr9781591161844_9781591161844_hr.jpg",
                "https://m.media-amazon.com/images/I/71W9NGZ27qL.jpg",
                "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1564946465i/43909382.jpg",
              ]}
            />
          )}
        </div>
        {/* comics */}
        <div
          className="h-full flex flex-col justify-center cursor-pointer"
          onMouseEnter={() => setTimeout(() => SetShowMenu("comics"), 300)}
          onMouseLeave={() => setTimeout(() => SetShowMenu(""), 300)}
        >
          <Link
            className={`relative after:content-[''] after:absolute after:left-0 after:-bottom-full after:h-[2px] after:w-full after:bg-violet-800
             after:scale-x-0 hover:after:scale-x-100 after:origin-center after:transition-transform after:duration-300
              ${
                showMenu === "comics"
                  ? "text-violet-800 dark:text-violet-600 after:bg-violet-800 dark:after:bg-violet-600 after:scale-x-100"
                  : ""
              }`}
            to={"/Graphic Novels"}
          >
            Comics
          </Link>
          {showMenu === "comics" && (
            <NavHiddenMenu
              category={category.comics.catagory}
              populareTitels={category.comics.list}
              bannerImg={[
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKjqUWLNTs6b0Ic-P3QonM8hOZ3Qi68u40pA&s",
                "https://m.media-amazon.com/images/I/61BvMZbTw9L._UF1000,1000_QL80_.jpg",
                "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1318609346i/236557.jpg",
              ]}
            />
          )}
        </div>
      </nav>

      {/* searchbar */}
      <SearchBar className="max-md:hidden ml-auto h-3/5 w-full min-w-52 max-w-[380px] flex rounded-full border border-gray-300 dark:border-none" />

      {/* Actionbar */}
      <div className="h-full w-max ml-[2%] mr-5 flex items-center gap-6 shrink-0">
        <Link
          to={"/products/wishlist"}
          className="relative h-full flex items-center"
        >
          <span className="absolute top-[14px] right-[-9px] h-[17px] w-[17px] text-center text-xs font-semibold rounded-full text-white bg-violet-800">
            2
          </span>
          <Heart className="text-gray-600 block dark:text-gray-300" />
        </Link>
        <Link
          to={"/products/bag"}
          className="relative h-full flex items-center"
        >
          <span className="absolute top-[14px] right-[-8px] h-[17px] w-[17px] text-center text-xs font-semibold rounded-full text-white bg-violet-800">
            3
          </span>
          <Handbag className="text-gray-600 dark:text-gray-300" />
        </Link>

        <hr className="rotate-180 border border-gray-300 h-[60%]" />

        <SignedOut>
          <Link
            to={"/Login"}
            className="hidden xl:block px-1 py-2 text-xs font-semibold outline-none border-2 border-violet-800 dark:border-violet-500  text-violet-800 dark:text-violet-500"
          >
            logIn / SignUp
          </Link>
        </SignedOut>
        <SignedIn>
          <div className="hidden xl:block relative h-max">
            <button
              className="h-[40px] w-[40px] rounded-full bg-violet-800 text-white text-center"
              type="button"
              onClick={() => setShowProfile((prev) => !prev)}
            >
              {user?.username?.[0]?.toUpperCase()}
            </button>
            {showProfile && (
              <div
                className=" absolute top-full right-0 h-max w-max my-3 text-sm font-light bg-white dark:bg-[#1b1b1b] border border-gray-300 rounded-xl"
                onMouseLeave={() => setShowProfile(false)}
              >
                <div className="bg-violet-800 p-4 rounded-t-xl text-center">
                  <p className="text-base text-white font-medium cursor-default overflow-hidden whitespace-nowrap text-ellipsis">
                    Welcome {user?.username}
                  </p>
                </div>
                <div className="m-4 space-y-2">
                  <div className="w-full flex items-center justify-between hover:font-medium  hover:text-violet-500 cursor-pointer">
                    <p className="">My Orders</p>
                    <ArrowUpDown className="" size={16} />
                  </div>

                  <div className="w-full flex items-center justify-between hover:font-medium  hover:text-violet-500 cursor-pointer">
                    <p>My Profile</p>
                    <UserPen size={16} />
                  </div>

                  <div
                    className="w-full  flex items-center justify-between font-medium text-violet-500 cursor-pointer"
                    onClick={() => signOut()}
                  >
                    <p>longout</p>
                    <LogOut size={16} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </SignedIn>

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

export default UserHeader;
