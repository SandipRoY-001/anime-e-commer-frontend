import { Send } from "lucide-react";
import React from "react";
import { Link } from "react-router";
interface Props {
  category: string;
  geners: string[];
  populareTitels: string[];
  bannerImg: string[];
}

const NavHiddenMenu: React.FC<Props> = ({
  category,
  geners,
  populareTitels,
  bannerImg,
}) => {
  return (
    <section className="absolute top-full z-50 cursor-default -left-20 h-[50vh] w-[80vw] p-4 items-center hidden group-hover:flex  bg-white/70 dark:bg-black/70 backdrop-blur-md rounded-lg text-sm font-normal transition-all ">
      {/* genres */}
      <ul className="h-full w-[20%] flex flex-col items-center">
        <li className="text-sm text-[#f43f5e] font-bold mb-2">Genres</li>
        {geners.map((genre, i) => (
          <Link
            to={`/products/${category.toLocaleLowerCase()}?genres=${genre.toLowerCase()}`}
            className="hover:font-bold text-[14px] truncate text-[#1e293b] dark:text-white"
            key={i}
          >
            {genre}
          </Link>
        ))}
      </ul>
      {/* populer Titeles */}
      <ul className="h-full w-[30%] flex flex-col items-center ">
        <li className="text-sm text-[#f43f5e] font-bold mb-2 ">
          Popular Titles
        </li>
        {populareTitels.map((name, i) => (
          <Link
            to={`/products/${category.toLocaleLowerCase()}?name=${name}`}
            className="hover:font-bold text-[14px] truncate text-[#1e293b] dark:text-white "
            key={i}
          >
            {name}
          </Link>
        ))}
      </ul>

      <div className="h-full w-[50%] flex flex-col items-center">
        <div className="h-[80%] my-2 flex -space-x-8">
          <img
            loading="lazy"
            className=" h-full [clip-path:polygon(25%_0%,100%_0%,75%_100%,0%_100%)]"
            src={bannerImg[0]}
            alt="ProductImages"
          />
          <img
            loading="lazy"
            className=" h-full [clip-path:polygon(25%_0%,100%_0%,75%_100%,0%_100%)]"
            src={bannerImg[1]}
            alt="ProductImages"
          />
          <img
            loading="lazy"
            className=" h-full [clip-path:polygon(25%_0%,100%_0%,75%_100%,0%_100%)]"
            src={bannerImg[2]}
            alt="productImg"
          />
        </div>

        <Link
          to={`/products/${category.toLocaleLowerCase()}`}
          className="relative mx-auto flex items-center justify-center gap-2 p-3 px-6 rounded-full bg-primaryColor cursor-pointer 
                 hover:bg-[linear-gradient(45deg,#6366f1,#f43f5e)] duration-200 group/button overflow-hidden"
          type="button"
        >
          <span className="text-white text-sm font-bold transition-transform duration-200 group-hover/button:-translate-x-[12px]">
            View All
          </span>
          <Send
            size={16}
            className="text-white absolute right-4 duration-200 transition-transform translate-x-[70px] opacity-0
                group-hover/button:opacity-100 group-hover/button:translate-x-0 group-disabled/button:opacity-0
                group-active/button:translate-x-[100px] group-active/button:-translate-y-[60px]"
            stroke="white"
            fill="white"
          />
        </Link>
      </div>
    </section>
  );
};

export default NavHiddenMenu;
