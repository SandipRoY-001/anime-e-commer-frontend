import { useState } from "react";
import { ChevronRight, CalendarSync, ChevronDown } from "lucide-react";
import ScrollableAutoCards from "../Compunents/ScrollableAutoCards";

const ProductDetailsPage = () => {
  const [product] = useState<Iproduct>({
    id: "1",
    seriesName: "Naruto",
    title: "The Worst Client.",
    description:
      "Follow Naruto Uzumaki, a young ninja striving to become the Hokage of his village.",
    genres: "Action",
    category: "manga",
    vol: 2,
    image:
      "https://upload.wikimedia.org/wikipedia/en/9/94/NarutoCoverTankobon1.jpg",
    review: "4.8/5 - Classic shounen with heart.",
    sellers: [
      { sellerId: "s1", stock: 12, price: 450, discount: 10 },
      { sellerId: "s2", stock: 0, price: 470, discount: 5 },
    ],
  });
  const [similerProducts] = useState<Iproduct[]>([
    {
      id: "1",
      seriesName: "Naruto",
      title: "The Worst Client.",
      description:
        "Follow Naruto Uzumaki, a young ninja striving to become the Hokage of his village.",
      genres: "Action",
      category: "manga",
      vol: 2,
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
      seriesName: "One Piece",
      title: "Romance Dawn.",
      description:
        "Monkey D. Luffy sets sail to become King of the Pirates, beginning his journey in East Blue.",
      genres: "Action",
      category: "manga",
      vol: 1,
      image:
        "https://upload.wikimedia.org/wikipedia/en/2/29/OnePieceVol1Cover.jpg",
      review: "4.9/5 - Epic pirate adventure with unmatched world-building.",
      sellers: [
        { sellerId: "s1", stock: 20, price: 500, discount: 15 },
        { sellerId: "s2", stock: 5, price: 520, discount: 5 },
      ],
    },
    {
      id: "3",
      seriesName: "Attack on Titan",
      title: "To You, in 2000 Years.",
      description:
        "Eren Yeager vows to destroy the Titans after witnessing the fall of Wall Maria.",
      genres: "Action",
      category: "manga",
      vol: 1,
      image:
        "https://upload.wikimedia.org/wikipedia/en/0/0c/Attack_on_Titan_vol_1_cover.jpg",
      review: "4.7/5 - Gripping story with intense twists.",
      sellers: [
        { sellerId: "s1", stock: 15, price: 480, discount: 12 },
        { sellerId: "s2", stock: 0, price: 490, discount: 8 },
      ],
    },
    {
      id: "4",
      seriesName: "Bleach",
      title: "Death and the Strawberry.",
      description:
        "Ichigo Kurosaki gains the powers of a Soul Reaper and must protect the living and the dead.",
      genres: "Action",
      category: "manga",
      vol: 1,
      image: "https://upload.wikimedia.org/wikipedia/en/7/72/Bleachanime.png",
      review: "4.6/5 - Stylish battles and memorable characters.",
      sellers: [
        { sellerId: "s1", stock: 10, price: 460, discount: 10 },
        { sellerId: "s2", stock: 3, price: 480, discount: 7 },
      ],
    },
    {
      id: "5",
      seriesName: "My Hero Academia",
      title: "Izuku Midoriya: Origin.",
      description:
        "In a world of heroes, a quirkless boy dreams of becoming the greatest hero.",
      genres: "Action",
      category: "manga",
      vol: 1,
      image:
        "https://upload.wikimedia.org/wikipedia/en/0/03/My_Hero_Academia_Volume_1.png",
      review: "4.7/5 - Inspiring superhero journey.",
      sellers: [
        { sellerId: "s1", stock: 8, price: 470, discount: 9 },
        { sellerId: "s2", stock: 0, price: 490, discount: 5 },
      ],
    },
    {
      id: "6",
      seriesName: "Fullmetal Alchemist",
      title: "The Two Alchemists.",
      description:
        "Edward and Alphonse Elric search for the Philosopher's Stone after a failed alchemy experiment.",
      genres: "Action",
      category: "manga",
      vol: 1,
      image:
        "https://upload.wikimedia.org/wikipedia/en/5/5e/FullmetalAlchemistCover.jpg",
      review: "4.9/5 - Masterpiece blend of action and philosophy.",
      sellers: [
        { sellerId: "s1", stock: 14, price: 500, discount: 15 },
        { sellerId: "s2", stock: 0, price: 520, discount: 8 },
      ],
    },
    {
      id: "7",
      seriesName: "Dragon Ball",
      title: "The Monkey King.",
      description:
        "Goku embarks on adventures to collect the Dragon Balls and meet powerful fighters.",
      genres: "Action",
      category: "manga",
      vol: 1,
      image:
        "https://upload.wikimedia.org/wikipedia/en/1/1b/Dragon_Ball_volume_1_cover.jpg",
      review: "4.8/5 - Timeless martial arts fun.",
      sellers: [
        { sellerId: "s1", stock: 6, price: 450, discount: 10 },
        { sellerId: "s2", stock: 0, price: 470, discount: 6 },
      ],
    },
    {
      id: "8",
      seriesName: "Black Clover",
      title: "The Boy's Vow.",
      description:
        "Asta, a boy born without magic, aims to become the Wizard King.",
      genres: "Action",
      category: "manga",
      vol: 1,
      image:
        "https://upload.wikimedia.org/wikipedia/en/4/40/Black_Clover_volume_1.jpg",
      review: "4.6/5 - High-energy magic battles.",
      sellers: [
        { sellerId: "s1", stock: 9, price: 460, discount: 8 },
        { sellerId: "s2", stock: 2, price: 480, discount: 5 },
      ],
    },
    {
      id: "9",
      seriesName: "Fairy Tail",
      title: "The Fairy's Tail.",
      description:
        "Lucy Heartfilia joins the magical guild Fairy Tail and teams up with Natsu Dragneel.",
      genres: "Action",
      category: "manga",
      vol: 1,
      image:
        "https://upload.wikimedia.org/wikipedia/en/d/d2/FairyTail-Volume_1_Cover.jpg",
      review: "4.5/5 - Fun and magical adventures.",
      sellers: [
        { sellerId: "s1", stock: 11, price: 470, discount: 10 },
        { sellerId: "s2", stock: 0, price: 490, discount: 7 },
      ],
    },
    {
      id: "10",
      seriesName: "Demon Slayer",
      title: "Cruelty.",
      description:
        "Tanjiro Kamado becomes a demon slayer to save his sister and avenge his family.",
      genres: "Action",
      category: "manga",
      vol: 1,
      image:
        "https://upload.wikimedia.org/wikipedia/en/f/f3/Kimetsu_no_Yaiba_volume_1_cover.jpg",
      review: "4.9/5 - Stunning art and emotional storytelling.",
      sellers: [
        { sellerId: "s1", stock: 13, price: 500, discount: 12 },
        { sellerId: "s2", stock: 0, price: 520, discount: 6 },
      ],
    },
  ]);
  return (
    <main className="space-y-6">
      {/* product details */}
      <section className="grid xl:grid-cols-2 px-4 max-xl:space-y-3">
        {/* product leftSide Con */}
        <div className="xl:px-10">
          {/* DISPLAY NAVIGATION */}
          <h2 className="my-6 max-xl:text-center text-gray-500 dark:text-gray-200">
            <span>{product.category}</span>{" "}
            <ChevronRight className="inline-block" />
            <span>{product.genres}</span>
            <ChevronRight className="inline-block" />
            <span>{product.seriesName}</span>
            <ChevronRight className="inline-block" />
            <span className="text-violet-600 font-bold">{product.title}</span>
          </h2>
          <img
            className="mx-auto px-8 h-[80%] object-cover rounded-lg"
            src={product.image}
            alt="productImg"
          />
        </div>
        {/* Product rightSide Con*/}
        <div className="xl:px-10 space-y-3">
          <h2 className="mt-6 text-violet-600 font-bold">
            {product.seriesName}
          </h2>
          <h3 className="text-2xl font-extrabold">{product.title}</h3>
          {/* price & review Con */}
          <div className="flex justify-between items-center">
            {/* price */}
            <div className="space-x-4">
              <span className="line-through text-gray-400 dark:text-gray-200">
                {product.sellers[0].price.toFixed(2)}
              </span>
              <span className="text-violet-600 text-2xl font-bold">
                Rs.{" "}
                {(
                  product.sellers[0].price -
                  (product.sellers[0].price * product.sellers[0].discount) / 100
                ).toFixed(2)}
              </span>
            </div>
            {/* review */}
            <span className="text-gray-500 dark:text-gray-200 font-semibold">
              {product.review.length} reviews
            </span>
          </div>
          {/* Description Con*/}
          <div>
            <h3 className="text-lg font-semibold">Descripton:</h3>
            <p className="text-xs font-semibold text-gray-500">
              {product.description}
            </p>
          </div>
          {/* seasons */}
          <div>
            <h3 className="font-semibold text-gray-500 dark:text-gray-200">
              Vol: <span className="text-violet-600">{product.vol}</span>
            </h3>
            <p> list of season </p>
          </div>
          {/* buttons con */}
          <div className="flex items-center justify-evenly font-bold space-x-4">
            <button className="py-2 w-[50%] text-violet-600 bg-white/35 dark:bg-black/35 rounded-xl border border-gray-300 dark:border-black hover:bg-violet-700 dark:hover:bg-violet-900 hover:border-violet-700 dark:hover:border-violet-900 hover:text-white active:bg-violet-950 dark:active:bg-violet-400">
              Add to Wishlist
            </button>
            <button className="py-2 w-[50%] text-violet-600 bg-white/35 dark:bg-black/35 rounded-xl border border-gray-300 dark:border-black hover:bg-violet-700 dark:hover:bg-violet-900 hover:border-violet-700 dark:hover:border-violet-900 hover:text-white active:bg-violet-950 dark:active:bg-violet-400">
              Add to Bag
            </button>
          </div>
          {/* delivery terms & condition con */}
          <div>
            <span className="inline-block underline text-xs text-gray-500 dark:text-gray-200 font-semibold">
              Delivery Terms & Condition
            </span>
            <h3 className="text-viaolet-700 font-bold">
              Secure your payment guarantee.
            </h3>
            {/* payment logos */}
            <div className="flex items-center space-x-4 justify-start">
              <img
                className="h-[2rem]"
                src="https://img.icons8.com/?size=100&id=13608&format=png&color=000000"
                alt="visa"
              />
              <img
                className="h-[2rem]"
                src="https://cdn.iconscout.com/icon/free/png-256/free-mastercard-25-675722.png?f=webp&w=128"
                alt="masterCard"
              />
              <img
                className="w-[3rem]"
                src="https://cdn.iconscout.com/icon/free/png-256/free-paypal-58-711793.png?f=webp&w=128"
                alt="payPal"
              />
            </div>
          </div>

          <div className="border border-gray-400 p-3 space-y-4 rounded-md">
            <h3 className="flex items-center space-x-2">
              <CalendarSync className="inline-block" />{" "}
              <span className="font-semibold">Return</span>
            </h3>
            <p className="text-xs font-semibold whitespace-nowrap">
              You have 7 days to return item(s) using any of the following
              methods:
            </p>
            <ul className="list-disc text-xs font-semibold whitespace-nowrap px-4 space-y-2">
              <li>Free store return.</li>
              <li>Free return via USPS Dropoff service.</li>
            </ul>
          </div>
        </div>
      </section>
      {/* display similer Products */}
      <section className="px-4 xl:px-10">
        <h2 className="text-violet-600 text-2xl font-bold">
          Similer Series <ChevronDown className="inline-block" />
        </h2>
        <ScrollableAutoCards items={similerProducts} />
      </section>
    </main>
  );
};

export default ProductDetailsPage;
