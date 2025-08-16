import { useRef, useState, type ChangeEvent } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router";
import {
  ListFilterPlus,
  FunnelPlus,
  ChevronDown,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  CircleOff,
  PartyPopper,
  ArrowDownNarrowWide,
  ArrowUpWideNarrow,
  Check,
} from "lucide-react";
import ProductCards from "../Compunents/ProductCards";

const Products = () => {
  const [sortBy, setSortBy] = useState<{
    showMenu: boolean;
    value: "" | "populerSeries" | "lowToHigh" | "highToLow";
  }>({
    showMenu: false,
    value: "",
  });

  const [filter, setFilter] = useState<{
    showMenu: boolean;
    value: "category" | "geners" | "price";
  }>({
    showMenu: false,
    value: "category",
  });
  const [products, setProducts] = useState<Iproduct[]>([
    {
      id: "1",
      seriesName: "Attack on Titan",
      vol: 34,
      title: "Attack on Titan Complete Box Set",
      description:
        "In a world where humanity lives in cities surrounded by enormous walls to protect themselves from giant humanoid Titans, young Eren Yeager joins the military to fight the Titans after his mother is killed and his hometown is destroyed.",
      category: "Manga",
      genres: "Dark Fantasy, Action, Post-Apocalyptic",
      image:
        "https://m.media-amazon.com/images/M/MV5BZjliODY5MzQtMmViZC00MTZmLWFhMWMtMjMwM2I3OGY1MTRiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      review: "8900",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 6500,
          discount: 15,
        },
      ],
    },
    {
      id: "2",
      seriesName: "Death Note",
      vol: 12,
      title: "Death Note Black Edition Complete",
      description:
        "Light Yagami finds a supernatural notebook that allows him to kill anyone by writing their name while picturing their face. He begins a secret crusade to eliminate criminals, pursued by the mysterious detective L.",
      category: "Manga",
      genres: "Psychological Thriller, Supernatural, Crime",
      image:
        "https://upload.wikimedia.org/wikipedia/en/thumb/7/72/Death_Note_Characters.jpg/250px-Death_Note_Characters.jpg",
      review: "7200",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 3200,
          discount: 10,
        },
      ],
    },
    {
      id: "3",
      seriesName: "Fullmetal Alchemist",
      vol: 27,
      title: "Fullmetal Alchemist Complete Box Set",
      description:
        "Two brothers search for the Philosopher's Stone after an attempt to revive their deceased mother goes horribly wrong, leaving one with a mechanical body and the other missing limbs.",
      category: "Manga",
      genres: "Adventure, Steampunk, Fantasy",
      image:
        "https://m.media-amazon.com/images/M/MV5BNDczZWMyMjEtZDI0ZS00YThjLWE2MjEtNTIxNmVmZDhkNDg5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      review: "6800",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 5400,
          discount: 20,
        },
      ],
    },
    {
      id: "4",
      seriesName: "Naruto",
      vol: 72,
      title: "Naruto Complete Series",
      description:
        "Naruto Uzumaki, a young ninja who seeks recognition from his peers and dreams of becoming the Hokage, the leader of his village. The story follows his growth from a mischievous orphan to a powerful ninja.",
      category: "Manga",
      genres: "Adventure, Martial Arts, Fantasy",
      image:
        "https://m.media-amazon.com/images/M/MV5BZTNjOWI0ZTAtOGY1OS00ZGU0LWEyOWYtMjhkYjdlYmVjMDk2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      review: "15300",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 10500,
          discount: 25,
        },
      ],
    },
    {
      id: "5",
      seriesName: "Demon Slayer",
      vol: 23,
      title: "Demon Slayer Complete Set",
      description:
        "After his family is slaughtered and his sister turned into a demon, Tanjiro Kamado becomes a demon slayer to find a cure for his sister and avenge his family.",
      category: "Manga",
      genres: "Dark Fantasy, Martial Arts, Supernatural",
      image:
        "https://m.media-amazon.com/images/M/MV5BMWU1OGEwNmQtNGM3MS00YTYyLThmYmMtN2FjYzQzNzNmNTE0XkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg",
      review: "9700",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 4600,
          discount: 18,
        },
      ],
    },
    {
      id: "6",
      seriesName: "Tokyo Ghoul",
      vol: 30,
      title: "Tokyo Ghoul + Tokyo Ghoul:re Complete",
      description:
        "Ken Kaneki, a college student, becomes a half-ghoul after an encounter with one. He must now navigate the dangerous world of ghouls while trying to retain his humanity.",
      category: "Manga",
      genres: "Dark Fantasy, Horror, Psychological",
      image:
        "https://m.media-amazon.com/images/M/MV5BZWI2NzZhMTItOTM3OS00NjcyLThmN2EtZGZjMjlhYWMwODMzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      review: "8400",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 5900,
          discount: 15,
        },
      ],
    },
    {
      id: "7",
      seriesName: "One Piece",
      vol: 100,
      title: "One Piece Vol. 1-100 Box Collection",
      description:
        "Monkey D. Luffy and his pirate crew explore the Grand Line in search of the world's ultimate treasure, the One Piece, to become the next Pirate King.",
      category: "Manga",
      genres: "Adventure, Fantasy, Comedy",
      image:
        "https://upload.wikimedia.org/wikipedia/en/9/90/One_Piece%2C_Volume_61_Cover_%28Japanese%29.jpg",
      review: "22300",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 15000,
          discount: 10,
        },
      ],
    },
    {
      id: "8",
      seriesName: "Bleach",
      vol: 74,
      title: "Bleach Complete Box Set",
      description:
        "Ichigo Kurosaki gains the powers of a Soul Reaper and must protect humans from evil spirits and guide departed souls to the afterlife.",
      category: "Manga",
      genres: "Supernatural, Action, Adventure",
      image:
        "https://upload.wikimedia.org/wikipedia/en/thumb/7/72/Bleachanime.png/250px-Bleachanime.png",
      review: "10100",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 11000,
          discount: 22,
        },
      ],
    },
    {
      id: "9",
      seriesName: "Dragon Ball Z",
      vol: 26,
      title: "Dragon Ball Z Complete Edition",
      description:
        "Goku and his friends defend Earth against extraterrestrial enemies including powerful Saiyans, androids, and magical creatures.",
      category: "Manga",
      genres: "Martial Arts, Adventure, Science Fiction",
      image:
        "https://m.media-amazon.com/images/M/MV5BN2VlNTdlMzQtYzE5OC00YmYwLTgyZTItYjEzMWY0ZDNjMTJhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      review: "7600",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 5200,
          discount: 12,
        },
      ],
    },
    {
      id: "10",
      seriesName: "Spy x Family",
      vol: 12,
      title: "Spy x Family Complete Vol. 1–12",
      description:
        "A spy forms a fake family to complete a mission, unaware that his 'wife' is an assassin and 'daughter' is a telepath in this action-comedy series.",
      category: "Manga",
      genres: "Action, Comedy, Slice of Life",
      image:
        "https://m.media-amazon.com/images/I/81eVcxUwfRL._UF1000,1000_QL80_.jpg",
      review: "4500",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 3000,
          discount: 8,
        },
      ],
    },
    {
      id: "11",
      seriesName: "No Game No Life",
      vol: 10,
      title: "No Game No Life Complete Set",
      description:
        "Two genius siblings are transported to a world where all conflicts are resolved through games, and they aim to conquer the sixteen races and challenge the god of this world.",
      category: "Light Novel",
      genres: "Fantasy, Adventure, Comedy",
      image: "https://cdn2.penguin.com.au/covers/original/9781626920798.jpg",
      review: "3200",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 2600,
          discount: 10,
        },
      ],
    },
    {
      id: "12",
      seriesName: "That Time I Got Reincarnated as a Slime",
      vol: 22,
      title: "Tensei Shitara Slime Datta Ken Complete",
      description:
        "A man is killed and reincarnated in a fantasy world as a slime with unique powers, building a nation of monsters and becoming one of the most powerful beings in the world.",
      category: "Light Novel",
      genres: "Isekai, Fantasy, Adventure",
      image:
        "https://m.media-amazon.com/images/M/MV5BOTczMjM3MDUtYmZjMC00YzZhLWE4ODQtNjg5YWU4NTJjNzY2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      review: "5600",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 4800,
          discount: 15,
        },
      ],
    },
    {
      id: "13",
      seriesName: "Konosuba: God's Blessing on This Wonderful World!",
      vol: 17,
      title: "Konosuba Complete Collection",
      description:
        "After dying a laughable death, Kazuma Sato is sent to a fantasy world where he forms a dysfunctional party with a goddess, a masochistic knight, and an explosion-obsessed mage.",
      category: "Light Novel",
      genres: "Fantasy, Comedy, Parody",
      image:
        "https://m.media-amazon.com/images/M/MV5BNTQ5NzJjMjgtNDliNC00YTdmLWJiOTQtYWRiMzY4OWU5NGQ3XkEyXkFqcGc@._V1_.jpg",
      review: "4100",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 3500,
          discount: 10,
        },
      ],
    },
    {
      id: "14",
      seriesName: "The Rising of the Shield Hero",
      vol: 22,
      title: "Shield Hero Complete Series",
      description:
        "Summoned to another world as the Shield Hero, Naofumi Iwatani is betrayed and must rise from his outcast status to save the world from waves of catastrophe.",
      category: "Light Novel",
      genres: "Isekai, Fantasy, Drama",
      image:
        "https://m.media-amazon.com/images/M/MV5BZjc4ZGZkNjMtZTRkYS00Mjk4LTgwMzAtMzg1MWZlZjcxNDRhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      review: "3700",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 4400,
          discount: 12,
        },
      ],
    },
    {
      id: "15",
      seriesName: "Re:Zero - Starting Life in Another World",
      vol: 33,
      title: "Re:Zero Complete Series",
      description:
        "Subaru Natsuki is transported to another world where he gains the ability to return from death, using this power to protect those he cares about.",
      category: "Light Novel",
      genres: "Isekai, Psychological, Dark Fantasy",
      image:
        "https://m.media-amazon.com/images/S/pv-target-images/a2e155cde2d8de89506c69a4351b93c8522b90acadafaf1406bc46cbc65fbd36.jpg",
      review: "6900",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 6200,
          discount: 8,
        },
      ],
    },
    {
      id: "16",
      seriesName: "Overlord",
      vol: 18,
      title: "Overlord Complete Collection",
      description:
        "A veteran MMORPG player finds himself trapped in the game world as his powerful skeletal avatar, ruling over the NPCs who have gained sentience.",
      category: "Light Novel",
      genres: "Dark Fantasy, Isekai, Adventure",
      image:
        "https://m.media-amazon.com/images/I/81cI9woulbL._UF1000,1000_QL80_.jpg",
      review: "5200",
      sellers: [
        {
          sellerId: "seller1",
          stock: 100,
          price: 3900,
          discount: 10,
        },
      ],
    },
  ]);

  const params = useParams();
  const navigate = useNavigate();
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
        <p className="text-sm dark:text-white">
          <span>Home /</span>{" "}
          {params.category ? (
            <span
              className={`${
                !params.geners ? "font-semibold text-violet-600" : ""
              }`}
            >
              {params.category} {params.geners && "/"}
            </span>
          ) : null}{" "}
          {params.geners ? (
            <span className="font-bold  text-violet-600">{params.geners}</span>
          ) : null}
        </p>
      </section>
      {/* display numbers of products found  */}
      <section>
        <p className="my-4 px-6 text-sm text-gray-500 dark:text-white">
          {params.geners ? (
            <span className="font-bold text-base text-violet-600">
              {params.geners}
            </span>
          ) : (
            <span className="font-bold text-base text-violet-600">
              {params.category}
            </span>
          )}{" "}
          - 50 items
        </p>
      </section>
      {/*filter con and products display con */}
      <section className="flex max-xl:flex-col">
        {/* filter Con */}
        <aside className=" w-[20%] hidden xl:block ">
          <h2 className="font-semibold text-lg text-violet-600 px-6 py-[0.8rem] border-b border-gray-300 dark:border-gray-500">
            Filters
          </h2>
          {/* genres filter con */}
          <section className="px-6 pb-2 text-xs font-semibold text-gray-600 dark:text-white border-b border-r border-gray-300 dark:border-gray-500">
            <h3 className="p-2 text-sm font-semibold text-violet-600">
              Genres
            </h3>
            <div className="space-y-3">
              <label className="flex items-center">
                <input
                  value={"action"}
                  checked={urlGenersQuery.current.some(
                    (value) => value === "action"
                  )}
                  className="mr-2 accent-violet-800 w-4 h-4 outline-none"
                  type="checkbox"
                  onChange={handleGenresCheckBox}
                />
                Action
              </label>
              <label className="flex items-center">
                <input
                  value={"comedy"}
                  checked={urlGenersQuery.current.some(
                    (value) => value === "comedy"
                  )}
                  className="mr-2 accent-violet-800 w-4 h-4 outline-none"
                  type="checkbox"
                  onChange={handleGenresCheckBox}
                />
                Comedy
              </label>
            </div>
          </section>
          {/* price range */}
          <section className="px-6 pb-2 text-sm border-b border-r border-gray-300  dark:border-gray-500">
            <h3 className="p-2 font-semibold text-violet-600">Price Range</h3>
            <div className="h-[5px] my-4 rounded-md bg-gray-400">
              <div className="h-full bg-violet-500 rounded-md"></div>
            </div>
          </section>
        </aside>
        {/* mobile filter Con */}
        <aside className="xl:hidden sticky top-[93.5%] bg-white dark:bg-[#1b1b1b] w-full">
          {/* hidden Con visible on onclick */}
          {/* sortby Con */}
          {sortBy.showMenu && (
            <section
              className="h-[100dvh] w-full absolute bottom-0 bg-black/50"
              onClick={() =>
                setSortBy((prev) => ({ ...prev, showMenu: !prev.showMenu }))
              }
            >
              <div className=" h-full relative top-[50%] bg-white dark:bg-[#1b1b1b]">
                <h4 className="flex items-center gap-2 p-2 text-sm text-violet-600 font-semibold border-b border-gray-400 dark:border-gray-500">
                  <ListFilterPlus />
                  Sort By
                </h4>
                <ul className="p-2 text-sm space-y-4 grid w-max">
                  <li
                    className={`${
                      sortBy.value === ""
                        ? "text-violet-600 font-semibold "
                        : ""
                    } hover:text-violet-600 hover:font-semibold cursor-pointer flex items-center gap-2`}
                    onClick={() =>
                      setSortBy((prev) => ({ ...prev, value: "" }))
                    }
                  >
                    <CircleOff size={16} />
                    None
                  </li>
                  <li
                    className={`${
                      sortBy.value === "populerSeries"
                        ? "text-violet-600 font-semibold "
                        : ""
                    } hover:text-violet-600 hover:font-semibold cursor-pointer flex items-center gap-2`}
                    onClick={() =>
                      setSortBy((prev) => ({
                        ...prev,
                        value: "populerSeries",
                      }))
                    }
                  >
                    <PartyPopper size={16} />
                    Populer serices
                  </li>
                  <li
                    className={`${
                      sortBy.value === "lowToHigh"
                        ? "text-violet-600 font-semibold "
                        : ""
                    } hover:text-violet-600 hover:font-semibold  cursor-pointer flex items-center gap-2`}
                    onClick={() =>
                      setSortBy((prev) => ({ ...prev, value: "lowToHigh" }))
                    }
                  >
                    <ArrowDownNarrowWide size={16} />
                    Low to High
                  </li>
                  <li
                    className={`${
                      sortBy.value === "highToLow"
                        ? "text-violet-600 font-semibold "
                        : ""
                    } hover:text-violet-600 hover:font-semibold  cursor-pointer flex items-center gap-2`}
                    onClick={() =>
                      setSortBy((prev) => ({ ...prev, value: "highToLow" }))
                    }
                  >
                    <ArrowUpWideNarrow size={16} />
                    High to Low
                  </li>
                </ul>
              </div>
            </section>
          )}
          {/* filter Con */}
          {filter.showMenu && (
            <section
              className="h-[100dvh] w-full absolute bottom-0 bg-black/50"
              onClick={() =>
                setFilter((prev) => ({ ...prev, showMenu: !prev.showMenu }))
              }
            >
              <div className=" h-[50%] relative top-[50%] bg-white dark:bg-[#1b1b1b]">
                <h4 className="flex items-center gap-2 p-2 text-violet-600 font-semibold border-b border-gray-400 dark:border-gray-500">
                  <FunnelPlus />
                  Filter
                </h4>
                <section className="h-[90%] w-full grid gap-0 grid-cols-[30%_70%]">
                  <ul
                    className="text-sm space-y-1 grid grid-rows-3 bg-black/30 border-gray-200"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <li
                      className={`${
                        filter.value === "category"
                          ? "bg-white dark:bg-[#1b1b1b] text-violet-600 font-semibold "
                          : ""
                      } hover:text-violet-600 hover:font-semibold cursor-pointer flex items-center justify-center`}
                      onClick={() =>
                        setFilter((prev) => ({ ...prev, value: "category" }))
                      }
                    >
                      Category
                    </li>
                    <li
                      className={`${
                        filter.value === "geners"
                          ? "bg-white dark:bg-[#1b1b1b] text-violet-600 font-semibold "
                          : ""
                      } hover:text-violet-600 hover:font-semibold cursor-pointer flex items-center justify-center gap-2`}
                      onClick={() =>
                        setFilter((prev) => ({
                          ...prev,
                          value: "geners",
                        }))
                      }
                    >
                      geners
                    </li>
                    <li
                      className={`${
                        filter.value === "price"
                          ? "bg-white dark:bg-[#1b1b1b] text-violet-600 font-semibold "
                          : ""
                      } hover:text-violet-600 hover:font-semibold  cursor-pointer flex items-center justify-center gap-2`}
                      onClick={() =>
                        setFilter((prev) => ({ ...prev, value: "price" }))
                      }
                    >
                      price
                    </li>
                  </ul>
                  {filter.value === "category" && (
                    <div
                      className="text-sm p-6 space-y-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <p
                        className={`${
                          params.category === "lightnoval"
                            ? "text-violet-600 font-semibold"
                            : ""
                        } flex items-center justify-between px-16 cursor-pointer hover:font-semibold`}
                        onClick={() => navigate("/products/lightnoval")}
                      >
                        <Check size={16} />
                        Light Novels
                      </p>
                      <p
                        className={`${
                          params.category === "manga"
                            ? "text-violet-600 font-semibold"
                            : ""
                        } flex items-center justify-between px-16 cursor-pointer hover:font-semibold`}
                        onClick={() => navigate("/products/manga")}
                      >
                        <Check size={16} /> Manga
                      </p>
                      <p
                        className={`${
                          params.category === "comics"
                            ? "text-violet-600 font-semibold"
                            : ""
                        } flex items-center justify-between px-16 cursor-pointer hover:font-semibold`}
                        onClick={() => navigate("/products/comics")}
                      >
                        <Check size={16} />
                        Comices
                      </p>
                    </div>
                  )}
                  {filter.value === "geners" && (
                    <div
                      className="text-sm py-6 px-4 space-y-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <label
                        className={`${
                          urlGenersQuery.current.some(
                            (value) => value === "action"
                          )
                            ? "text-violet-600 font-semibold"
                            : ""
                        } flex items-center justify-between px-16 cursor-pointer hover:font-semibold`}
                        onClick={() => navigate("/products/lightnoval")}
                      >
                        <input
                          className="h-4 w-4 accent-violet-800 border-none"
                          type="checkbox"
                          value={"action"}
                          checked={urlGenersQuery.current.some(
                            (value) => value === "action"
                          )}
                          onChange={handleGenresCheckBox}
                        />
                        Action
                      </label>

                      <label
                        className={`${
                          urlGenersQuery.current.some(
                            (value) => value === "comedy"
                          )
                            ? "text-violet-600 font-semibold"
                            : ""
                        } flex items-center justify-between px-16 cursor-pointer hover:font-semibold`}
                        onClick={() => navigate("/products/manga")}
                      >
                        <input
                          className="h-4 w-4 accent-violet-800 border-none"
                          type="checkbox"
                          value={"comedy"}
                          checked={urlGenersQuery.current.some(
                            (value) => value === "comedy"
                          )}
                          onChange={handleGenresCheckBox}
                        />
                        Comedy
                      </label>
                      <label
                        className={`${
                          urlGenersQuery.current.some(
                            (value) => value === "sliceoflife"
                          )
                            ? "text-violet-600 font-semibold"
                            : ""
                        } flex items-center justify-between px-16 cursor-pointer hover:font-semibold`}
                        onClick={() => {}}
                      >
                        <input
                          className="h-4 w-4 accent-violet-800 border-none"
                          type="checkbox"
                          value={"sliceoflife"}
                          checked={urlGenersQuery.current.some(
                            (value) => value === "sliceoflife"
                          )}
                          onChange={handleGenresCheckBox}
                        />
                        Slice of Life
                      </label>
                    </div>
                  )}
                </section>
              </div>
            </section>
          )}

          <div className="grid grid-cols-2">
            <button
              className="outline-none flex items-center justify-center gap-2 p-2 text-violet-600 dark:text-violet-500 text-center font-bold border border-r-0 border-gray-400 dark:border-gray-500"
              onClick={() => setSortBy((prev) => ({ ...prev, showMenu: true }))}
            >
              Sort
              <ListFilterPlus size={17} />
            </button>
            <button
              className="outline-none flex items-center justify-center gap-2 p-2 text-violet-600 dark:text-violet-500 text-center font-bold border border-gray-400 dark:border-gray-500"
              onClick={() => setFilter((prev) => ({ ...prev, showMenu: true }))}
            >
              Filter
              <FunnelPlus size={16} />
            </button>
          </div>
        </aside>

        {/* products Con */}
        <section className="w-full xl:w-[80%]">
          {/* filter buttons & sortby button con */}
          <section className="hidden xl:flex items-center justify-between px-8 py-2 border-b border-gray-300 dark:border-gray-500">
            {/* remove filter con */}
            <div>
              <span className="font-medium text-sm text-gray-500">
                Remove Filters :
              </span>
            </div>
            {/* custom sort by button, list  */}
            <div
              className="relative min-w-[12rem] py-2 px-4 text-sm border border-gray-300 dark:border-violet-800 text-white bg-violet-800 hover:cursor-pointer"
              onClick={() =>
                setSortBy((prev) => ({ ...prev, showMenu: !prev.showMenu }))
              }
              onMouseLeave={() =>
                setSortBy((prev) => ({ ...prev, showMenu: false }))
              }
            >
              <button className="w-full flex items-center" type="button">
                <ListFilterPlus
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
                  className="w-full flex flex-col absolute top-full right-0 whitespace-nowrap text-gray-900 dark:text-gray-400 bg-white dark:bg-[#1b1b1b] border border-gray-400 dark:border-[#1b1b1b]"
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
                      sortBy.value === "populerSeries" ? "font-semibold" : ""
                    }`}
                    defaultValue={"Popular Series"}
                    onClick={() =>
                      setSortBy((prev) => ({
                        ...prev,
                        value: "populerSeries",
                      }))
                    }
                  >
                    Popular Series
                  </span>
                  <span
                    className={`p-2 hover:bg-violet-500 hover:text-white hover:font-semibold ${
                      sortBy.value === "lowToHigh" ? "font-semibold" : ""
                    }`}
                    onClick={() =>
                      setSortBy((prev) => ({ ...prev, value: "lowToHigh" }))
                    }
                  >
                    low to high
                  </span>
                  <span
                    className={`p-2 hover:bg-violet-500 hover:text-white hover:font-semibold ${
                      sortBy.value === "highToLow" ? "font-semibold" : ""
                    }`}
                    onClick={() =>
                      setSortBy((prev) => ({ ...prev, value: "highToLow" }))
                    }
                  >
                    high to low
                  </span>
                </div>
              )}
            </div>
          </section>
          {/* display Products Cards Con */}
          <section className="xl:p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
            {products.map((e, i) => (
              <ProductCards key={i} product={e} />
            ))}
          </section>

          {/* pagination */}
          <section className="hidden xl:flex items-center justify-center py-10 border-t border-gray-300 dark:border-gray-500 gap-8 ">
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
              className="p-2  disabled:text-gray-500 font-semibold  flex items-center border border-gray-300 dark:border-gray-500"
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
            <button className="p-2 flex items-center border border-gray-300 dark:border-gray-500 font-bold">
              Next <ChevronRight className="inline-block " />
            </button>
          </section>
        </section>
      </section>
    </main>
  );
};

export default Products;
