import React from "react";

interface Props {
  category: string[];
  populareTitels: string[];
  bannerImg: string[];
}

const NavHiddenMenu: React.FC<Props> = ({
  category,
  populareTitels,
  bannerImg,
}) => {
  return (
    <section className="absolute top-full -left-20 h-[50vh] w-[80vw] p-4 flex items-center bg-white dark:bg-[#1b1b1b] rounded-lg border border-gray-300 dark:border-gray-900 text-sm font-normal">
      <ul className="h-full w-[20%] flex flex-col items-center">
        <li className="text-base text-violet-800 dark:text-violet-600 font-semibold mb-2">
          Genres
        </li>
        {category.map((genre, i) => (
          <li className="hover:font-semibold truncate" key={i}>
            {genre}
          </li>
        ))}
      </ul>

      <ul className="h-full w-[20%] flex flex-col items-center">
        <li className="text-base text-violet-800 dark:text-violet-600 font-semibold mb-2">
          Popular Titles
        </li>
        {populareTitels.map((name, i) => (
          <li className="hover:font-semibold truncate" key={i}>
            {name}
          </li>
        ))}
      </ul>

      <div className="h-full w-[60%] flex flex-col items-center">
        <div className="h-[80%] my-2 flex -space-x-8">
          <img
            className=" h-full [clip-path:polygon(25%_0%,100%_0%,75%_100%,0%_100%)]"
            src={bannerImg[0]}
            alt="ProductImages"
          />
          <img
            className=" h-full [clip-path:polygon(25%_0%,100%_0%,75%_100%,0%_100%)]"
            src={bannerImg[1]}
            alt="ProductImages"
          />
          <img
            className=" h-full [clip-path:polygon(25%_0%,100%_0%,75%_100%,0%_100%)]"
            src={bannerImg[2]}
            alt="productImg"
          />
        </div>

        <button
          className="py-1 px-6 bg-gray-100 border border-gray-400 hover:bg-violet-500 text-violet-800 hover:text-white rounded-full font-semibold"
          type="button"
        >
          View All
        </button>
      </div>
    </section>
  );
};

export default NavHiddenMenu;
