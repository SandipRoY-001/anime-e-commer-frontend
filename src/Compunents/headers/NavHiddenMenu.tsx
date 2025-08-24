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
    <section className="absolute top-full cursor-default -left-20 h-[50vh] w-[80vw] p-4 items-center hidden group-hover:flex group-cl  bg-white/60 dark:bg-black/60 backdrop-blur-md rounded-lg text-sm font-normal transition-all ">
      {/* genres */}
      <ul className="h-full w-[20%] flex flex-col items-center">
        <li className="text-base text-violet-700 dark:text-violet-600 font-semibold mb-2">
          Genres
        </li>
        {geners.map((genre, i) => (
          <Link
            to={`/products/${category.toLocaleLowerCase()}?genres=${genre.toLowerCase()}`}
            className="hover:font-semibold truncate"
            key={i}
          >
            {genre}
          </Link>
        ))}
      </ul>
      {/* populer Titeles */}
      <ul className="h-full w-[30%] flex flex-col items-center ">
        <li className="text-base text-violet-700 dark:text-violet-600 font-semibold mb-2 ">
          Popular Titles
        </li>
        {populareTitels.map((name, i) => (
          <Link
            to={`/products/${category.toLocaleLowerCase()}?name=${name}`}
            className="hover:font-semibold "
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
          className="py-2 px-6 bg-violet-800 text-white font-semibold hover:bg-violet-700 active:bg-violet-950 rounded-full "
          type="button"
        >
          View All
        </Link>
      </div>
    </section>
  );
};

export default NavHiddenMenu;
