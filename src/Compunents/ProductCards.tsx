import { motion } from "motion/react";
import { Link } from "react-router";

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

          <button
            type="button"
            aria-label={`Add ${product.seriesName} to wishlist`}
            className="primaryButton disabled:bg-red-600 mt-2 absolute -translate-x-1/2 bottom-0 opacity-0 group-hover:opacity-100 group-hover:bottom-10 transition-all duration-300 ease-out whitespace-nowrap"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleAddToWishlist(product._id);
            }}
            disabled={isAlreadyInWishlist || isAddingToWishlist}
          >
            {isAlreadyInWishlist ? "Wished" : "Add to Wishlist"}
          </button>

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
