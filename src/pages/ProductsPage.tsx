import { useRef, useState, type ChangeEvent } from "react";
import { useParams, useSearchParams } from "react-router";
import {
  ListFilter,
  ChevronDown,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ProductCards from "../Compunents/ProductCards";

const Products = () => {
  const [sortBy, setSortBy] = useState<{ showMenu: boolean; value: string }>({
    showMenu: false,
    value: "",
  });
  const [products, setProducts] = useState<Iproduct[]>([
    {
      id: "1",
      seriesName: "Naruto",
      vol: 1,
      title: "Uzumaki Naruto",
      description:
        "Follow Naruto Uzumaki, a young ninja striving to become the Hokage of his village.",
      genres: "Action, Adventure",
      category: "manga",
      image:
        "https://upload.wikimedia.org/wikipedia/en/9/94/NarutoCoverTankobon1.jpg",
      review: "4.8/5 - Classic shounen with heart.",
      sellers: [
        { sellerId: "s1", stock: 12, price: 450, discount: 10 },
        { sellerId: "s2", stock: 0, price: 470, discount: 5 },
      ],
    },
    {
      id: "2",
      seriesName: "Naruto",
      vol: 2,
      title: "The Worst Client",
      description:
        "Naruto teams up with Sakura and Sasuke on their first real mission.",
      genres: "Action, Adventure",
      category: "manga",
      image: "https://upload.wikimedia.org/wikipedia/en/3/36/NarutoCover2.jpg",
      review: "4.7/5 - Teamwork and danger collide.",
      sellers: [
        { sellerId: "s1", stock: 8, price: 460, discount: 5 },
        { sellerId: "s2", stock: 3, price: 455, discount: 8 },
      ],
    },
    {
      id: "3",
      seriesName: "One Piece",
      vol: 1,
      title: "Romance Dawn",
      description: "Monkey D. Luffy sets out to become the Pirate King.",
      genres: "Action, Adventure, Comedy",
      category: "manga",
      image:
        "https://upload.wikimedia.org/wikipedia/en/2/29/OnePieceVol1Cover.jpg",
      review: "4.9/5 - Epic start to a grand journey.",
      sellers: [
        { sellerId: "s1", stock: 15, price: 500, discount: 10 },
        { sellerId: "s2", stock: 0, price: 510, discount: 5 },
      ],
    },
    {
      id: "4",
      seriesName: "One Piece",
      vol: 2,
      title: "Buggy the Clown",
      description: "Luffy faces his first major pirate opponent.",
      genres: "Action, Adventure, Comedy",
      category: "manga",
      image:
        "https://upload.wikimedia.org/wikipedia/en/5/5a/OnePieceVol2Cover.jpg",
      review: "4.8/5 - Fun and chaotic battles.",
      sellers: [
        { sellerId: "s1", stock: 10, price: 505, discount: 7 },
        { sellerId: "s2", stock: 2, price: 500, discount: 10 },
      ],
    },
    {
      id: "5",
      seriesName: "Attack on Titan",
      vol: 1,
      title: "To You, in 2000 Years",
      description:
        "The Titans breach Wall Maria, changing humanity's fate forever.",
      genres: "Action, Drama, Fantasy",
      category: "manga",
      image:
        "https://upload.wikimedia.org/wikipedia/en/8/8a/Attack_on_Titan_volume_1_cover.jpg",
      review: "4.9/5 - Intense and gripping.",
      sellers: [
        { sellerId: "s1", stock: 5, price: 600, discount: 15 },
        { sellerId: "s2", stock: 0, price: 620, discount: 5 },
      ],
    },
    {
      id: "6",
      seriesName: "Attack on Titan",
      vol: 2,
      title: "That Day",
      description: "Eren and friends join the Survey Corps.",
      genres: "Action, Drama, Fantasy",
      category: "manga",
      image:
        "https://upload.wikimedia.org/wikipedia/en/5/50/Attack_on_Titan_volume_2_cover.jpg",
      review: "4.8/5 - Building the suspense.",
      sellers: [
        { sellerId: "s1", stock: 9, price: 605, discount: 12 },
        { sellerId: "s2", stock: 3, price: 600, discount: 8 },
      ],
    },
    {
      id: "7",
      seriesName: "Batman",
      vol: 1,
      title: "Year One",
      description: "Bruce Wayne returns to Gotham to begin his war on crime.",
      genres: "Action, Crime",
      category: "comics",
      image:
        "https://upload.wikimedia.org/wikipedia/en/5/5f/Batman_Year_One.jpg",
      review: "4.9/5 - The definitive Batman origin.",
      sellers: [
        { sellerId: "s1", stock: 7, price: 700, discount: 10 },
        { sellerId: "s2", stock: 1, price: 710, discount: 5 },
      ],
    },
    {
      id: "8",
      seriesName: "Batman",
      vol: 2,
      title: "The Long Halloween",
      description: "Batman hunts a mysterious holiday-themed killer.",
      genres: "Action, Crime, Mystery",
      category: "comics",
      image:
        "https://upload.wikimedia.org/wikipedia/en/e/e4/Batman_the_Long_Halloween.jpg",
      review: "4.8/5 - Dark and captivating.",
      sellers: [
        { sellerId: "s1", stock: 4, price: 720, discount: 12 },
        { sellerId: "s2", stock: 0, price: 730, discount: 8 },
      ],
    },
    {
      id: "9",
      seriesName: "Spider-Man",
      vol: 1,
      title: "With Great Power...",
      description:
        "Peter Parker becomes Spider-Man and learns a valuable lesson.",
      genres: "Action, Superhero",
      category: "comics",
      image:
        "https://upload.wikimedia.org/wikipedia/en/0/0c/Amazing_Fantasy_15.jpg",
      review: "4.9/5 - Timeless superhero debut.",
      sellers: [
        { sellerId: "s1", stock: 6, price: 650, discount: 10 },
        { sellerId: "s2", stock: 2, price: 660, discount: 6 },
      ],
    },
    {
      id: "10",
      seriesName: "Spider-Man",
      vol: 2,
      title: "The Master Planner",
      description: "Spider-Man battles Doctor Octopus in a desperate struggle.",
      genres: "Action, Superhero",
      category: "comics",
      image:
        "https://upload.wikimedia.org/wikipedia/en/1/1f/Amazing_Spider-Man_31.jpg",
      review: "4.8/5 - A test of will and strength.",
      sellers: [
        { sellerId: "s1", stock: 3, price: 655, discount: 8 },
        { sellerId: "s2", stock: 1, price: 660, discount: 5 },
      ],
    },
    {
      id: "11",
      seriesName: "Solo Leveling",
      vol: 1,
      title: "The Weakest Hunter",
      description: "Sung Jin-Woo begins his journey from the bottom.",
      genres: "Action, Fantasy",
      category: "light novels",
      image:
        "https://upload.wikimedia.org/wikipedia/en/8/8f/Solo_Leveling_Volume_1.jpg",
      review: "4.9/5 - Engaging and thrilling.",
      sellers: [
        { sellerId: "s1", stock: 10, price: 550, discount: 15 },
        { sellerId: "s2", stock: 0, price: 560, discount: 5 },
      ],
    },
    {
      id: "12",
      seriesName: "Solo Leveling",
      vol: 2,
      title: "Arise",
      description: "Jin-Woo awakens to his new powers.",
      genres: "Action, Fantasy",
      category: "light novels",
      image:
        "https://upload.wikimedia.org/wikipedia/en/f/fc/Solo_Leveling_Volume_2.jpg",
      review: "4.8/5 - Power and intrigue build.",
      sellers: [
        { sellerId: "s1", stock: 8, price: 555, discount: 10 },
        { sellerId: "s2", stock: 3, price: 560, discount: 6 },
      ],
    },
    {
      id: "13",
      seriesName: "Death Note",
      vol: 1,
      title: "Boredom",
      description: "Light Yagami discovers the Death Note.",
      genres: "Thriller, Mystery, Supernatural",
      category: "manga",
      image:
        "https://upload.wikimedia.org/wikipedia/en/c/cf/Death_Note_Vol_1.jpg",
      review: "4.9/5 - Dark and intelligent.",
      sellers: [
        { sellerId: "s1", stock: 12, price: 480, discount: 10 },
        { sellerId: "s2", stock: 0, price: 490, discount: 5 },
      ],
    },
    {
      id: "14",
      seriesName: "Death Note",
      vol: 2,
      title: "Confluence",
      description: "The cat-and-mouse game between Light and L begins.",
      genres: "Thriller, Mystery, Supernatural",
      category: "manga",
      image:
        "https://upload.wikimedia.org/wikipedia/en/8/80/Death_Note_Vol_2.jpg",
      review: "4.8/5 - Mind games at their finest.",
      sellers: [
        { sellerId: "s1", stock: 9, price: 485, discount: 7 },
        { sellerId: "s2", stock: 4, price: 490, discount: 6 },
      ],
    },
    {
      id: "15",
      seriesName: "Bleach",
      vol: 1,
      title: "Death and the Strawberry",
      description: "Ichigo Kurosaki gains the powers of a Soul Reaper.",
      genres: "Action, Supernatural",
      category: "manga",
      image:
        "https://upload.wikimedia.org/wikipedia/en/3/3e/Bleach_vol01_cover.jpg",
      review: "4.7/5 - Stylish action.",
      sellers: [
        { sellerId: "s1", stock: 11, price: 470, discount: 10 },
        { sellerId: "s2", stock: 0, price: 480, discount: 5 },
      ],
    },
    {
      id: "16",
      seriesName: "Bleach",
      vol: 2,
      title: "Goodbye Parakeet, Good Night My Sista",
      description: "Ichigo faces off against a deadly Hollow.",
      genres: "Action, Supernatural",
      category: "manga",
      image:
        "https://upload.wikimedia.org/wikipedia/en/1/10/Bleach_vol02_cover.jpg",
      review: "4.6/5 - More spirits, more danger.",
      sellers: [
        { sellerId: "s1", stock: 7, price: 475, discount: 8 },
        { sellerId: "s2", stock: 3, price: 480, discount: 5 },
      ],
    },
    {
      id: "17",
      seriesName: "Fullmetal Alchemist",
      vol: 1,
      title: "The Two Alchemists",
      description: "Edward and Alphonse Elric begin their quest.",
      genres: "Action, Adventure, Fantasy",
      category: "manga",
      image:
        "https://upload.wikimedia.org/wikipedia/en/9/9d/Fullmetal_Alchemist_Volume_1.jpg",
      review: "4.9/5 - Rich world and characters.",
      sellers: [
        { sellerId: "s1", stock: 13, price: 490, discount: 12 },
        { sellerId: "s2", stock: 0, price: 500, discount: 6 },
      ],
    },
    {
      id: "18",
      seriesName: "Fullmetal Alchemist",
      vol: 2,
      title: "The Road of Hope",
      description: "The brothers travel in search of the Philosopher's Stone.",
      genres: "Action, Adventure, Fantasy",
      category: "manga",
      image:
        "https://upload.wikimedia.org/wikipedia/en/b/bb/Fullmetal_Alchemist_Volume_2.jpg",
      review: "4.8/5 - Emotional and thrilling.",
      sellers: [
        { sellerId: "s1", stock: 10, price: 495, discount: 10 },
        { sellerId: "s2", stock: 5, price: 500, discount: 5 },
      ],
    },
    {
      id: "19",
      seriesName: "My Hero Academia",
      vol: 1,
      title: "Izuku Midoriya: Origin",
      description: "A boy born without powers dreams of becoming a hero.",
      genres: "Action, Superhero",
      category: "manga",
      image:
        "https://upload.wikimedia.org/wikipedia/en/a/a3/My_Hero_Academia_Volume_1.png",
      review: "4.8/5 - Heartwarming and inspiring.",
      sellers: [
        { sellerId: "s1", stock: 9, price: 460, discount: 12 },
        { sellerId: "s2", stock: 0, price: 470, discount: 5 },
      ],
    },
    {
      id: "20",
      seriesName: "My Hero Academia",
      vol: 2,
      title: "Rage, You Damned Nerd",
      description: "Deku faces his first villain as a student.",
      genres: "Action, Superhero",
      category: "manga",
      image:
        "https://upload.wikimedia.org/wikipedia/en/3/3c/My_Hero_Academia_Volume_2.png",
      review: "4.7/5 - Big fights, big heart.",
      sellers: [
        { sellerId: "s1", stock: 6, price: 465, discount: 10 },
        { sellerId: "s2", stock: 2, price: 470, discount: 6 },
      ],
    },
  ]);

  const params = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page") || 1);
  const urlGenersQuery = useRef<string[] | []>(
    searchParams.get("geners")?.split(",") || []
  );

  const handleGenresCheckBox = (e: ChangeEvent<HTMLInputElement>) => {
    let updateGeners: string[];
    if (e.target.checked) {
      updateGeners = [...new Set([...urlGenersQuery.current, e.target.value])];
    } else {
      updateGeners = urlGenersQuery.current.filter(
        (string) => string !== e.target.value
      );
    }

    urlGenersQuery.current = updateGeners;

    if (urlGenersQuery.current.length > 0) {
      searchParams.set("geners", urlGenersQuery.current.join(","));
    } else {
      searchParams.delete("geners");
    }
    setSearchParams(searchParams);
  };

  return (
    <main className="h-max">
      {/* display navigation */}
      <section className="my-4 px-6 text-gray-800">
        <p className="text-sm">
          <span>Home /</span>{" "}
          {params.category ? (
            <span
              className={`${
                !params.geners ? "font-semibold text-violet-800" : ""
              }`}
            >
              {params.category} {params.geners && "/"}
            </span>
          ) : null}{" "}
          {params.geners ? (
            <span className="font-bold  text-violet-800">{params.geners}</span>
          ) : null}
        </p>
      </section>
      {/* display numbers of products found  */}
      <section>
        <p className="my-4 px-6 text-sm text-gray-500">
          {params.geners ? (
            <span className="font-bold text-base text-violet-800">
              {params.geners}
            </span>
          ) : (
            <span className="font-bold text-base text-violet-800">
              {params.category}
            </span>
          )}{" "}
          - 50 items
        </p>
      </section>
      {/*filter con and products display con */}
      <section className="flex">
        {/* filter Con */}
        <aside className=" w-[20%]">
          <h2 className="font-semibold text-lg text-violet-700 px-6 py-[0.8rem] border-b border-gray-300">
            Filters
          </h2>
          {/* genres filter con */}
          <section className="px-6 pb-2 text-xs font-semibold text-gray-600 border-b border-r border-gray-300">
            <h3 className="p-2 text-sm font-semibold text-violet-700">
              Genres
            </h3>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  value={"Action"}
                  className="mr-2 accent-violet-800 w-4 h-4 outline-none"
                  type="checkbox"
                  onChange={handleGenresCheckBox}
                />
                Action
              </label>
              <label className="flex items-center">
                <input
                  value={"romince"}
                  className="mr-2 accent-violet-800 w-4 h-4 outline-none"
                  type="checkbox"
                  onChange={handleGenresCheckBox}
                />
                Romance
              </label>
            </div>
          </section>
          {/* price range */}
          <section className="px-6 pb-2 text-sm border-b border-r border-gray-300">
            <h3 className="p-2 font-semibold text-violet-700">Price Range</h3>
            <div className="h-[5px] my-4 rounded-md bg-gray-400">
              <div className="h-full bg-violet-500 rounded-md"></div>
            </div>
          </section>
        </aside>
        {/* products Con */}
        <section className="w-[80%]">
          {/* products display header con */}
          <section className="flex items-center justify-between px-8 py-2 border-b border-gray-300">
            {/* remove filter con */}
            <section>
              <span className="font-medium text-sm text-gray-500">
                Remove Filters :
              </span>
            </section>
            {/* custom sort by button, list  */}
            <div
              className="relative min-w-[12rem] py-2 px-4 text-sm border border-gray-300 text-white bg-violet-800 hover:cursor-pointer"
              onClick={() =>
                setSortBy((prev) => ({ ...prev, showMenu: !prev.showMenu }))
              }
              onMouseLeave={() =>
                setSortBy((prev) => ({ ...prev, showMenu: false }))
              }
            >
              <button className="w-full flex items-center" type="button">
                <ListFilter
                  className="inline-block mr-1"
                  size={15}
                  strokeWidth={2.5}
                />{" "}
                sort by :
                <span className="ml-1 font-semibold">
                  {sortBy.value !== "" ? sortBy.value : "none"}
                </span>
                <ChevronDown
                  className="inline-block ml-auto"
                  strokeWidth={2.5}
                  size={16}
                />
              </button>
              {sortBy.showMenu && (
                <div
                  className="w-full flex flex-col absolute top-full right-0 whitespace-nowrap text-gray-900 bg-white border border-gray-400"
                  onMouseLeave={() =>
                    setSortBy((prev) => ({ ...prev, showMenu: !prev.showMenu }))
                  }
                >
                  {" "}
                  <span
                    className={`p-2 hover:bg-violet-500 hover:text-white hover:font-semibold ${
                      sortBy.value === "" ? "font-semibold" : ""
                    }`}
                    onClick={() =>
                      setSortBy((prev) => ({ ...prev, value: "" }))
                    }
                  >
                    none
                  </span>
                  <span
                    className={`p-2 hover:bg-violet-500 hover:text-white hover:font-semibold ${
                      sortBy.value === "Popular Series" ? "font-semibold" : ""
                    }`}
                    defaultValue={"Popular Series"}
                    onClick={(e) =>
                      setSortBy((prev) => ({
                        ...prev,
                        value: "Popular Series",
                      }))
                    }
                  >
                    Popular Series
                  </span>
                  <span
                    className={`p-2 hover:bg-violet-500 hover:text-white hover:font-semibold ${
                      sortBy.value === "low to high" ? "font-semibold" : ""
                    }`}
                    onClick={() =>
                      setSortBy((prev) => ({ ...prev, value: "low to high" }))
                    }
                  >
                    low to high
                  </span>
                  <span
                    className={`p-2 hover:bg-violet-500 hover:text-white hover:font-semibold ${
                      sortBy.value === "high to low" ? "font-semibold" : ""
                    }`}
                    onClick={() =>
                      setSortBy((prev) => ({ ...prev, value: "high to low" }))
                    }
                  >
                    high to low
                  </span>
                </div>
              )}
            </div>
          </section>
          {/* display Products Cards Con */}
          <section className="p-8 grid grid-cols-4 gap-6">
            {products.map((e, i) => (
              <ProductCards key={i} product={e} />
            ))}
          </section>
          {/* pagination */}
          <section className="flex items-center justify-center py-10 border-t border-gray-300 gap-8 ">
            <button
              className="p-2 disabled:text-gray-500 flex items-center"
              disabled={currentPage <= 1}
              onClick={() => {
                if (currentPage > 1) {
                  const newPramas = searchParams;
                  console.log(alert(newPramas));
                  newPramas.set("page", String(1));
                  setSearchParams(newPramas);
                }
              }}
            >
              <ChevronsLeft className="inline-block" />
              Page 1
            </button>
            <button
              className="p-2  disabled:text-gray-500 font-semibold  flex items-center border border-gray-300"
              disabled={currentPage <= 1}
              onClick={() => {
                if (currentPage > 1) {
                  const newPramas = searchParams;
                  newPramas.set("page", String(currentPage - 1));
                  setSearchParams(newPramas);
                }
              }}
            >
              <ChevronLeft className="inline-block" />
              Previous
            </button>
            <span className="text-xs font-semibold mx-8">
              {currentPage} of 1000
            </span>
            <button className="p-2 flex items-center border border-gray-300 font-bold">
              Next <ChevronRight className="inline-block " />
            </button>
          </section>
        </section>
      </section>
    </main>
  );
};

export default Products;
