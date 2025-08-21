import { useMemo, useState } from "react";
import WishListCards from "../Compunents/WishListCards";
import { motion } from "motion/react";

const WishlistPage = () => {
  const [filterBtnValue, setFilterBtnValue] = useState<
    "All" | "Light Novel" | "Manga" | "Comics"
  >("All");
  const [products] = useState<Iproduct[]>([
    {
      id: "3",
      seriesName: "Jujutsu Kaisen",
      title: "Jujutsu Kaisen Vol. 10",
      description:
        "Yuji Itadori and his allies face deadly curses in an ever-escalating conflict.",
      genres: "Supernatural",
      category: "manga",
      vol: 10,
      image: "https://cdn.myanimelist.net/images/manga/2/253146.jpg",
      review: "4.7/5 - Dark, intense, and full of action.",
      sellers: [
        { sellerId: "s1", stock: 8, price: 995, discount: 10 },
        { sellerId: "s2", stock: 0, price: 1020, discount: 5 },
      ],
    },
    {
      id: "4",
      seriesName: "Demon Slayer",
      title: "Demon Slayer: Kimetsu no Yaiba Vol. 8",
      description:
        "Tanjiro faces powerful demons while protecting his sister Nezuko.",
      genres: "Action",
      category: "manga",
      vol: 8,
      image: "https://cdn.myanimelist.net/images/anime/1704/106947.jpg",
      review: "4.8/5 - Beautifully drawn and emotionally gripping.",
      sellers: [
        { sellerId: "s1", stock: 10, price: 912, discount: 5 },
        { sellerId: "s2", stock: 0, price: 940, discount: 5 },
      ],
    },
    {
      id: "1",
      seriesName: "Re:Zero - Starting Life in Another World",
      vol: 1,
      title: "The End of the Beginning, and the Beginning of the End",
      description:
        "Subaru Natsuki is transported to a fantasy world where he discovers he can rewind time upon death, but at a painful cost.",
      category: "light novel",
      genres: "Fantasy",
      image: "https://cdn.myanimelist.net/images/anime/1522/128039.jpg",
      review: "4.8/5 - Emotional and suspenseful isekai masterpiece.",
      sellers: [
        { sellerId: "s1", stock: 10, price: 700, discount: 10 },
        { sellerId: "s2", stock: 4, price: 720, discount: 8 },
      ],
    },
    {
      id: "2",
      seriesName: "Sword Art Online",
      vol: 1,
      title: "Aincrad",
      description:
        "Players trapped in a virtual reality MMORPG must clear the game to escape, but death in-game means death in real life.",
      category: "light novel",
      genres: "Action",
      image: "https://cdn.myanimelist.net/images/anime/11/39717.jpg",
      review: "4.6/5 - Iconic VRMMORPG adventure.",
      sellers: [
        { sellerId: "s1", stock: 12, price: 650, discount: 12 },
        { sellerId: "s2", stock: 6, price: 670, discount: 10 },
      ],
    },
    {
      id: "1",
      seriesName: "Naruto",
      title: "Naruto: Shippuden Vol. 1",
      description:
        "Follow Naruto Uzumaki as he trains to protect his friends and fulfill his dream of becoming Hokage.",
      genres: "Action",
      category: "manga",
      vol: 1,
      image: "https://cdn.myanimelist.net/images/manga/3/117681.jpg",
      review: "4.8/5 - A legendary shounen adventure.",
      sellers: [
        { sellerId: "s1", stock: 12, price: 1078, discount: 15 },
        { sellerId: "s2", stock: 0, price: 1100, discount: 10 },
      ],
    },
    {
      id: "2",
      seriesName: "Attack on Titan",
      title: "Attack on Titan: Final Season Vol. 1",
      description:
        "The battle between humanity and titans intensifies as secrets are revealed.",
      genres: "Action",
      category: "manga",
      vol: 29,
      image: "https://cdn.myanimelist.net/images/manga/2/37846.jpg",
      review: "4.9/5 - A thrilling and emotional masterpiece.",
      sellers: [
        { sellerId: "s1", stock: 5, price: 1110, discount: 20 },
        { sellerId: "s2", stock: 0, price: 1150, discount: 15 },
      ],
    },
    {
      id: "1",
      seriesName: "Batman",
      title: "Batman: The Killing Joke",
      description:
        "A dark and gritty exploration of the Joker's origins and his twisted relationship with Batman.",
      genres: "Superhero",
      category: "comics",
      vol: 1,
      image: "https://m.media-amazon.com/images/I/91OjBx3hSNL._SY425_.jpg",
      review: "4.9/5 - A masterpiece of comic storytelling.",
      sellers: [
        { sellerId: "s1", stock: 8, price: 899, discount: 10 },
        { sellerId: "s2", stock: 0, price: 920, discount: 5 },
      ],
    },
    {
      id: "2",
      seriesName: "Spider-Man",
      title: "Spider-Man: Into the Spider-Verse",
      description:
        "Peter Parker meets alternate universe Spider-People in a multiverse-spanning adventure.",
      genres: "Superhero",
      category: "comics",
      vol: 1,
      image:
        "https://cdn.marvel.com/u/prod/marvel/i/mg/d/90/55b6423472961/clean.jpg",
      review: "4.7/5 - Fun, vibrant, and full of heart.",
      sellers: [
        { sellerId: "s1", stock: 5, price: 799, discount: 15 },
        { sellerId: "s2", stock: 3, price: 820, discount: 10 },
      ],
    },
  ]);
  const filteredProducts = useMemo(() => {
    return filterBtnValue === "All"
      ? products
      : products.filter(
          (obj) =>
            obj.category.trim().toLocaleLowerCase() ===
            filterBtnValue.trim().toLocaleLowerCase()
        );
  }, [filterBtnValue]);
  return (
    <motion.main
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeIn" }}
      className="py-6 px-10 space-y-4"
    >
      <motion.h1
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeIn" }}
        className="text-xl text-violet-800 font-bold"
      >
        YOUR WISHLIST
      </motion.h1>
      {/* filter Con */}
      <motion.section
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 0.7,
          ease: "easeIn",
        }}
        className="space-x-4 font-semibold text-white flex items-center"
      >
        filter :-
        <motion.button
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
          className={`ml-2 text-sm font-normal p-2 rounded-full  backdrop-blur-sm ${
            filterBtnValue === "Light Novel"
              ? "bg-violet-800 text-white"
              : " bg-white/25 border border-gray-400 hover:bg-violet-700 hover:text-white active:bg-violet-950 hover:border-violet-700"
          }`}
          disabled={filterBtnValue === "Light Novel"}
          onClick={() => setFilterBtnValue("Light Novel")}
        >
          Light Novels
        </motion.button>
        <motion.button
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
          className={`text-sm font-normal p-2 rounded-full backdrop-blur-sm ${
            filterBtnValue === "Manga"
              ? "bg-violet-700 text-white"
              : " bg-white/25 border border-gray-400 hover:bg-violet-700 hover:text-white active:bg-violet-950 hover:border-violet-700"
          }`}
          disabled={filterBtnValue === "Manga"}
          onClick={() => setFilterBtnValue("Manga")}
        >
          Manga
        </motion.button>
        <motion.button
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
          className={`text-sm font-normal p-2 rounded-full backdrop-blur-sm ${
            filterBtnValue === "Comics"
              ? "bg-violet-700 text-white"
              : "bg-white/25 border border-gray-400 hover:bg-violet-700 hover:text-white active:bg-violet-950 hover:border-violet-700"
          }`}
          disabled={filterBtnValue === "Comics"}
          onClick={() => setFilterBtnValue("Comics")}
        >
          Comics
        </motion.button>
        <motion.button
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
          className={`text-sm font-normal p-2 rounded-full backdrop-blur-sm ${
            filterBtnValue === "All"
              ? "bg-violet-700 text-white"
              : "bg-white/25 border border-gray-400 hover:bg-violet-700 hover:text-white active:bg-violet-950 hover:border-violet-700"
          }`}
          disabled={filterBtnValue === "All"}
          onClick={() => setFilterBtnValue("All")}
        >
          All
        </motion.button>
      </motion.section>
      {/* display product cards */}
      <section className="py-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.length > 0 &&
          filteredProducts.map((obj, i) => (
            <WishListCards key={i} product={obj} />
          ))}
      </section>
    </motion.main>
  );
};

export default WishlistPage;
