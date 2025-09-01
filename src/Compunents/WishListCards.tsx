import { X, Send } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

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
  const [isOutOfStock, setIsOutOfStock] = useState<boolean>(false);

  useEffect(() => {
    setIsOutOfStock(stock.stock <= 0 ? true : false);
  }, [product]);
  return (
    <motion.article
      className="
  flex flex-col items-center justify-center relative h-[24rem] text-sm text-center p-3
  bg-white/80 dark:bg-white/10
  backdrop-blur-md rounded-md
  shadow-md shadow-black/20 dark:shadow-white/10
  border border-transparent dark:border-white/20
"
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
          loading="lazy"
          className={`mx-auto h-full object-cover rounded-md ${
            isOutOfStock ? "filter grayscale" : ""
          }`}
          src={product.image}
          alt={`Image of ${product.title}`}
        />
      </motion.figure>

      {/* Product details */}
      <div className="h-[40%] my-2 space-y-2">
        <motion.h2
          id={`product-${product._id}-title`}
          className="font-semibold text-primaryColor text-base whitespace-nowrap overflow-hidden text-ellipsis"
          initial={{ opacity: 0, y: 15, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {product.seriesName}
        </motion.h2>

        <motion.p
          className="text-texts text-sm font-semibold w-[16rem] whitespace-nowrap overflow-hidden text-ellipsis"
          initial={{ opacity: 0, y: 15, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {product.title}
        </motion.p>

        {/* Pricing */}
        <motion.p
          className="flex items-center justify-center gap-2"
          aria-label="Price details"
          initial={{ opacity: 0, y: 15, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <strong className="font-semibold text-secondaryColor">
            Rs.{" "}
            {Math.floor(stock?.price - (stock?.price * stock?.discount) / 100)}
          </strong>
          <span className=" text-texts/50 line-through" aria-hidden="true">
            Rs.{" "}
            {product.sellers.find((e) => e.stock > 0)?.price ??
              product.sellers[0].price}
          </span>
          <span className="text-xs text-primaryColor">
            (
            {product.sellers.find((e) => e.stock > 0)?.discount ??
              product.sellers[0].discount}
            % OFF)
          </span>
        </motion.p>

        {/* CTA button */}
        <motion.button
          type="button"
          className="relative mx-auto flex items-center justify-center gap-2 p-1.5 px-6 rounded-sm bg-primaryColor cursor-pointer 
                 hover:bg-[linear-gradient(45deg,#6366f1,#f43f5e)] duration-200 group/button overflow-hidden"
          aria-label={`Add ${product.title} to bag`}
          initial={{ opacity: 0, y: 15, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={stock.stock === 0 || bagItems.includes(product._id)}
          onClick={() => handleMoveToBag(product._id)}
        >
          <span className="text-white text-sm font-bold transition-transform duration-200 group-hover/button:-translate-x-[12px]">
            {isOutOfStock
              ? "Out Of Stock"
              : bagItems.includes(product._id)
              ? "In Bag"
              : "Add to Bag"}
          </span>

          <Send
            size={16}
            className="text-white absolute right-4 duration-200 transition-transform translate-x-[70px] opacity-0
                group-hover/button:opacity-100 group-hover/button:translate-x-0 group-disabled/button:opacity-0
                group-active/button:translate-x-[100px] group-active/button:-translate-y-[60px]"
            stroke="white"
            fill="white"
          />
        </motion.button>

        {/* Stock warning */}
        {stock.stock <= 5 && (
          <motion.p
            className="px-9 text-center font-semibold text-violet-600"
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
