import { useState } from "react";
import BagCards from "../Compunents/BagCards";
import ScrollableAutoCards from "../Compunents/ScrollableAutoCards";
import {
  addManyToSelectedBagItems,
  clearSelectedBagItems,
} from "../Features/selectedBagItems/selectedBagItemsSlice";
import { useAppDispatch, useAppSelector } from "../App/hooks";
import BagSummary from "../Compunents/BagSummary";
import { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";

const BagPage = () => {
  const [products, setProducts] = useState<Iproduct[]>([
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
  ]);

  const selectedBagItems = useAppSelector((state) => state.selectedBagItems);
  const dispatch = useAppDispatch();

  const [bestSells] = useState<Iproduct[]>([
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
      id: "3",
      seriesName: "That Time I Got Reincarnated as a Slime",
      vol: 1,
      title: "The Storm Dragon, Veldora",
      description:
        "A man reincarnates in a fantasy world as a slime with unique powers, aiming to create a peaceful monster nation.",
      category: "light novel",
      genres: "Fantasy",
      image: "https://cdn.myanimelist.net/images/anime/1069/123309.jpg",
      review: "4.7/5 - Fun mix of power fantasy and humor.",
      sellers: [
        { sellerId: "s1", stock: 15, price: 720, discount: 8 },
        { sellerId: "s2", stock: 0, price: 740, discount: 5 },
      ],
    },
    {
      id: "4",
      seriesName: "Overlord",
      vol: 1,
      title: "The Undead King",
      description:
        "A gamer finds himself trapped in his favorite MMORPG as his in-game undead overlord character.",
      category: "light novel",
      genres: "Dark Fantasy",
      image: "https://cdn.myanimelist.net/images/anime/1945/136600.jpg",
      review: "4.6/5 - Ruthless yet strategic fantasy tale.",
      sellers: [
        { sellerId: "s1", stock: 8, price: 680, discount: 10 },
        { sellerId: "s2", stock: 5, price: 700, discount: 7 },
      ],
    },
    {
      id: "5",
      seriesName: "No Game No Life",
      vol: 1,
      title: "It Seems the Gamer Siblings Will Conquer a Fantasy World",
      description:
        "Siblings Sora and Shiro, undefeated gamers, are summoned to a world where everything is decided by games.",
      category: "light novel",
      genres: "Strategy",
      image: "https://cdn.myanimelist.net/images/anime/7/71783.jpg",
      review: "4.7/5 - Colorful, witty, and clever.",
      sellers: [
        { sellerId: "s1", stock: 9, price: 600, discount: 15 },
        { sellerId: "s2", stock: 3, price: 620, discount: 12 },
      ],
    },
    {
      id: "6",
      seriesName: "The Irregular at Magic High School",
      vol: 1,
      title: "Enrollment",
      description:
        "In a world where magic is a technology, siblings Tatsuya and Miyuki Shiba enroll in a prestigious magic school.",
      category: "light novel",
      genres: "Magic",
      image: "https://cdn.myanimelist.net/images/anime/11/61039.jpg",
      review: "4.5/5 - Tech-magic blend with tactical battles.",
      sellers: [
        { sellerId: "s1", stock: 14, price: 690, discount: 10 },
        { sellerId: "s2", stock: 0, price: 710, discount: 8 },
      ],
    },
    {
      id: "7",
      seriesName: "Toradora! (Light Novel)",
      vol: 1,
      title: "Tiger and Dragon",
      description:
        "Two unlikely classmates form a pact to help each other confess to their crushes, leading to unexpected feelings.",
      category: "light novel",
      genres: "Romance",
      image: "https://cdn.myanimelist.net/images/anime/13/22128.jpg",
      review: "4.8/5 - Heartwarming romantic comedy.",
      sellers: [
        { sellerId: "s1", stock: 7, price: 580, discount: 5 },
        { sellerId: "s2", stock: 4, price: 600, discount: 3 },
      ],
    },
    {
      id: "8",
      seriesName: "Mushoku Tensei: Jobless Reincarnation",
      vol: 1,
      title: "Jobless Reincarnation",
      description:
        "A jobless man reincarnates in a magical world with his memories intact, determined to live a fulfilling life.",
      category: "light novel",
      genres: "Drama",
      image: "https://cdn.myanimelist.net/images/anime/1530/117776.jpg",
      review: "4.9/5 - Deep, emotional, and character-driven.",
      sellers: [
        { sellerId: "s1", stock: 10, price: 705, discount: 7 },
        { sellerId: "s2", stock: 0, price: 720, discount: 5 },
      ],
    },
  ]);

  return (
    <main className="py-6 px-4 xl:px-10 space-y-4">
      <Toaster />
      <h1 className="hidden md:block text-2xl text-violet-700 font-bold">
        SHOPPING BAG
      </h1>
      {/* main con */}
      <section className="xl:flex max-xl:space-y-2 xl:space-x-4 ">
        {/* leftSide con */}
        <section className="xl:w-[60%]  bg-violet-600 dark:bg-violet-800  border border-gray-300 dark:border-gray-500 rounded-lg p-4">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
            className="text-white text-base font-semibold border-b border-gray-300 dark:border-gray-500 py-1"
          >
            Your Products :-
          </motion.h2>
          {/* filters bag items */}
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
            className="flex items-center p-2 text-white"
          >
            <input
              type="checkbox"
              className="accent-violet-800 dark:accent-violet-600 h-4 w-4"
              checked={selectedBagItems.items.length > 0}
              onChange={(e) => {
                if (e.target.checked) {
                  dispatch(addManyToSelectedBagItems([...products]));
                } else {
                  dispatch(clearSelectedBagItems());
                }
              }}
            />{" "}
            <span className="mx-4 font-semibold">
              {selectedBagItems.items.length}/{products.length} ITEMS SELECTED
            </span>
            <div className="ml-auto flex items-center text-xs font-semibold text-violet-200 dark:via-violet-300">
              <button>REMOVE</button>
              <hr className="mx-2 border-t w-[1rem] border-gray-400 rotate-90" />
              <button>MOVE TO WISHLIST</button>
            </div>
          </motion.section>
          {/* display products */}
          <section className="w-full">
            {products &&
              products.map((obj, i) => (
                <BagCards
                  key={i}
                  delayVal={i}
                  product={obj}
                  setProducts={setProducts}
                />
              ))}
          </section>
        </section>
        {/* rightSide con */}
        <BagSummary />
      </section>
      {/* best selling products */}
      <section className="">
        <h2 className="text-xl text-violet-600 font-bold  ">Best Sellers </h2>
        <ScrollableAutoCards items={bestSells} />
      </section>
    </main>
  );
};

export default BagPage;
