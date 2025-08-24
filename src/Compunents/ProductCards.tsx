import { motion } from "motion/react";
import { Link } from "react-router";
import { Send } from "lucide-react";

interface IProductCardsProps {
  product: IProduct;
  wishlistItems: string[];
  handleAddToWishlist: (_id: string) => void;
  isAddingToWishlist: boolean;
}

const ProductCards: React.FC<IProductCardsProps> = ({
  product,
  wishlistItems,
  handleAddToWishlist,
  isAddingToWishlist,
}) => {
  const isAlreadyInWishlist = wishlistItems.includes(product._id);
  const stock = product.sellers.find((e) => e.stock > 0) || product.sellers[0];

  return (
    <Link to={`/product/${product._id}`} className="block">
      <motion.article
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
        className="mb-4 text-sm text-center bg-gradient-to-b from-violet-300 dark:from-[#1b1b1b] to-[#9974f8] dark:to-[#121212] backdrop-blur-sm  group"
      >
        <figure className="mx-auto">
          <img
            loading="lazy"
            className="h-[18rem] w-auto object-cover block mx-auto"
            src={product.image}
            alt={`${product.seriesName} - ${product.title} cover`}
          />
        </figure>

        <section className="h-[9rem] my-2 relative">
          <header>
            <h2 className="block font-semibold text-violet-800 whitespace-nowrap overflow-hidden text-ellipsis">
              {product.seriesName}
            </h2>
            <h3 className="block text-xs font-semibold text-violet-200 dark:text-gray-300 whitespace-nowrap overflow-hidden text-ellipsis">
              {product.title}
            </h3>
          </header>

          <dl className="flex items-center justify-center gap-1">
            <div>
              <dt className="sr-only">Discounted price</dt>
              <dd className="font-semibold text-violet-800">
                Rs.{" "}
                {Math.floor(
                  stock?.price - (stock?.price * stock?.discount) / 100
                )}
              </dd>
            </div>

            <div>
              <dt className="sr-only">Original price</dt>
              <dd className="text-xs text-violet-200 dark:text-gray-300 line-through">
                Rs.{" "}
                {product.sellers.find((e) => e.stock > 0)?.price ??
                  product.sellers[0].price}
              </dd>
            </div>

            <div>
              <dt className="sr-only">Discount percentage</dt>
              <dd className="text-xs text-violet-800">
                (
                {product.sellers.find((e) => e.stock > 0)?.discount ??
                  product.sellers[0].discount}
                % OFF)
              </dd>
            </div>
          </dl>

          <div className="inline absolute -translate-x-1/2 bottom-0 opacity-0 group-hover:opacity-100 group-hover:bottom-10 transition-all whitespace-nowrap">
            <button
              type="button"
              aria-label={`Add ${product.seriesName} to wishlist`}
              className="relative mx-auto flex items-center justify-center gap-2 p-2 px-8 rounded-sm bg-violet-800 cursor-pointer 
                 hover:bg-[linear-gradient(45deg,#6c00fa,#db1334)] duration-200 group/button overflow-hidden"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleAddToWishlist(product._id);
                console.log("im button triggered");
              }}
              disabled={isAlreadyInWishlist || isAddingToWishlist}
            >
              <span className="text-white text-xs font-semibold transition-transform duration-200 group-hover/button:-translate-x-[20px]">
                {isAlreadyInWishlist ? "Wished" : "Add to Wishlist"}
              </span>

              <Send
                size={16}
                className="text-white absolute right-4 duration-200 transition-transform translate-x-[70px] opacity-0
                group-hover/button:opacity-100 group-hover/button:translate-x-0 group-disabled/button:opacity-0
                group-active/button:translate-x-[100px] group-active/button:-translate-y-[60px]"
                stroke="white"
                fill="white"
              />
            </button>
          </div>

          {stock.stock >= 5 && (
            <p className="block text-xs  font-semibold text-violet-800 mt-5 group-hover:hidden transition-transform">
              Few left: {product.sellers.find((e) => e.stock > 0)?.stock ?? 0}
            </p>
          )}
        </section>
      </motion.article>
    </Link>
  );
};

export default ProductCards;
