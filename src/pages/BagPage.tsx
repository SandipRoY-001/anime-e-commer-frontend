import { useMemo, useState } from "react";
import BagCards from "../Compunents/BagCards";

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
    <main className="py-6 px-10 space-y-4">
      <h1 className="text-xl text-violet-700 font-bold">SHOPPING BAG</h1>

      <section className="flex space-x-4">
        {/* leftSide con */}
        <section className="w-[60%] border border-gray-300 rounded-lg p-4">
          <h2 className="text-base font-semibold border-b border-gray-300 py-1">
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
        <section className="w-[40%] h-max bg-violet-600 text-black rounded-lg p-4 space-y-3">
          <h2 className="text-base text-white font-semibold">Summary :-</h2>
          {/* product details Con */}
          <section className="border border-gray-300 rounded-md p-2 space-y-2 bg-white">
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
                  <button className="outline-none border-none text-sm text-violet-700">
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
    </main>
  );
};

export default BagPage;
