import { X } from "lucide-react";
import { motion } from "motion/react";

interface IwishListCardsProps {
  product: IProduct;
  removeFormWishlist: (id: string) => void;
  handleMoveToBag: (id: string) => void;
  bagItems: string[];
}
const WishListCards: React.FC<IwishListCardsProps> = ({
  product,
  removeFormWishlist,
  handleMoveToBag,
  bagItems,
}) => {
  const stock = product.sellers.find((e) => e.stock > 0) || product.sellers[0];
  return (
    <motion.article
      className="relative h-[24rem] text-sm text-center p-2 bg-gradient-to-b from-white/30 to-[#9974f8]"
      aria-labelledby={`product-${product._id}-title`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.2,
        delayChildren: 0.2,
      }}
    >
      {/* Product image */}
      <motion.figure
        className="h-[60%]"
        initial={{ opacity: 0, y: 15, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <img
          className="mx-auto h-full object-cover rounded-md"
          src={product.image}
          alt={`Image of ${product.title}`}
        />
      </motion.figure>

      {/* Product details */}
      <div className="h-[40%] my-2 space-y-2">
        <motion.h2
          id={`product-${product._id}-title`}
          className="font-semibold text-violet-800 text-base whitespace-nowrap overflow-hidden text-ellipsis"
          initial={{ opacity: 0, y: 15, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {product.seriesName}
        </motion.h2>

        <motion.p
          className="text-violet-200 text-sm font-semibold  whitespace-nowrap overflow-hidden text-ellipsis"
          initial={{ opacity: 0, y: 15, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {product.title}
        </motion.p>

        {/* Pricing */}
        <motion.p
          className="flex items-center justify-center gap-1"
          aria-label="Price details"
          initial={{ opacity: 0, y: 15, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <strong className="font-semibold text-violet-800">
            Rs.{" "}
            {Math.floor(stock?.price - (stock?.price * stock?.discount) / 100)}
          </strong>
          <span
            className="text-xs text-violet-200 line-through"
            aria-hidden="true"
          >
            Rs.{" "}
            {product.sellers.find((e) => e.stock > 0)?.price ??
              product.sellers[0].price}
          </span>
          <span className="text-xs text-violet-800">
            (
            {product.sellers.find((e) => e.stock > 0)?.discount ??
              product.sellers[0].discount}
            % OFF)
          </span>
        </motion.p>

        {/* CTA button */}
        <motion.button
          type="button"
          className="block my-2 mx-auto text-white font-semibold bg-violet-700 p-2 rounded-full w-1/2 active:bg-violet-400"
          aria-label={`Add ${product.title} to bag`}
          initial={{ opacity: 0, y: 15, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={bagItems.includes(product._id)}
          onClick={() => handleMoveToBag(product._id)}
        >
          {bagItems.includes(product._id) ? "In Bag" : "Add to Bag"}
        </motion.button>

        {/* Stock warning */}
        {stock.stock <= 5 && (
          <motion.p
            className="px-9 text-start font-semibold text-violet-600"
            role="status"
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            Few left: {product.sellers.find((e) => e.stock > 0)?.stock ?? 0}
          </motion.p>
        )}
      </div>
      <X
        className="p-1 bg-white/50 backdrop-blur-sm h-6 w-6 rounded-full absolute top-3 right-5 cursor-pointer"
        onClick={() => {
          removeFormWishlist(product._id);
        }}
      />
    </motion.article>
  );
};

export default WishListCards;
