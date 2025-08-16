import { useMemo, useState } from "react";
import BagCards from "../Compunents/BagCards";
import ScrollableAutoCards from "../Compunents/ScrollableAutoCards";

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
  const [selectedProducts, setSelectedProducts] = useState<Iproduct[]>([]);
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

  // handle priceDetails
  const { totalMrp, discountMrp } = useMemo(() => {
    const total = selectedProducts.reduce((sum, product) => {
      const sellerWithStock = product.sellers.find((s) => s.stock > 0);
      return sum + (sellerWithStock ? sellerWithStock.price : 0);
    }, 0);

    const discount = selectedProducts.reduce((sum, product) => {
      const sellerWithStock = product.sellers.find((s) => s.stock > 0);
      return (
        sum +
        (sellerWithStock
          ? (sellerWithStock.price * sellerWithStock.discount) / 100
          : 0)
      );
    }, 0);

    return { totalMrp: total, discountMrp: discount };
  }, [selectedProducts]);

  return (
    <main className="py-6 px-4 xl:px-10 space-y-4">
      <h1 className=" text-2xl text-violet-600 font-bold">SHOPPING BAG</h1>
      {/* main con */}
      <section className="xl:flex max-xl:space-y-2 xl:space-x-4">
        {/* leftSide con */}
        <section className="xl:w-[60%]  border border-gray-300 dark:border-gray-500 rounded-lg p-4">
          <h2 className="text-base font-semibold border-b border-gray-300 dark:border-gray-500 py-1">
            Your Products :-
          </h2>
          {/* filters bag items */}
          <section className="flex items-center p-2">
            <input
              type="checkbox"
              className="accent-violet-800 h-4 w-4"
              checked={selectedProducts.length > 0}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelectedProducts([...products]);
                } else {
                  setSelectedProducts([]);
                }
              }}
            />{" "}
            <span className="mx-4 font-semibold">
              {selectedProducts.length}/{products.length} ITEMS SELECTED
            </span>
            <div className="ml-auto flex items-center text-xs font-semibold text-violet-500">
              <button>REMOVE</button>
              <hr className="mx-2 border-t w-[1rem] border-gray-400 rotate-90" />
              <button>MOVE TO WISHLIST</button>
            </div>
          </section>
          {/* display products */}
          <section className="w-full">
            {products &&
              products.map((obj, i) => (
                <BagCards
                  key={i}
                  product={obj}
                  setProducts={setProducts}
                  selectedProducts={selectedProducts}
                  setSelectedProducts={setSelectedProducts}
                />
              ))}
          </section>
        </section>
        {/* rightSide con */}
        <section className="xl:w-[40%] h-max bg-violet-600 text-black rounded-lg p-4 space-y-3">
          <h2 className="text-base text-white font-semibold">Summary :-</h2>
          {/* product details Con */}
          <section className="border border-gray-300 dark:border-gray-500 rounded-md p-2 space-y-2 bg-white dark:bg-gray-200">
            <h3 className="text-violet-600 text-sm font-bold">
              PRICE DETAILS ( 1 item )
            </h3>
            {/* display amount breakDown */}
            <section className="space-y-2">
              {/* MRP */}
              <div className="grid grid-cols-2 text-xs font-semibold space-x-4">
                <span className="text-start ">Total MRP</span>
                <span className="text-end">
                  ₹ {selectedProducts.length > 0 && totalMrp}
                </span>
              </div>
              {/* discount amount */}
              <div className="grid grid-cols-2 text-xs font-semibold space-x-4">
                <span className="text-start ">Discount on MRP</span>
                <span className="text-end text-green-600">
                  - ₹{selectedProducts.length > 0 && discountMrp}
                </span>
              </div>
              {/* platFrom Fee  */}
              <div className="grid grid-cols-2 text-xs font-semibold space-x-4">
                <span className="text-start ">
                  Platform Fee{" "}
                  <button className="outline-none border-none text-sm text-violet-600">
                    Know More
                  </button>
                </span>
                <span className="text-end">₹ 20</span>
              </div>
              <hr className="border-t border-violet-200" />
              {/* Total Amount */}
              <div className="grid grid-cols-2 text-base font-semibold space-x-4">
                <span className="text-start ">Total Amount</span>
                <span className="text-end">
                  ₹{" "}
                  {selectedProducts.length > 0 &&
                    (totalMrp - discountMrp + 20).toFixed()}
                </span>
              </div>
            </section>
          </section>
        </section>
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
