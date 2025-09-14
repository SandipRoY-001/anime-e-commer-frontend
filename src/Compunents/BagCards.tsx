import { X } from "lucide-react";
import type React from "react";
import { useAppDispatch, useAppSelector } from "../App/hooks";
import {
  addOneToSelectedBagItems,
  removeFromSelectedBagItems,
} from "../Features/selectedBagItems/selectedBagItemsSlice";
import { motion } from "framer-motion";
interface Iprops {
  product: IBagProducts;
  handleQtyChange: (productId: string, newQty: number) => void;
  handleRemoveFromBag: (id: string) => void;
}
const BagCards: React.FC<Iprops> = ({
  product,
  handleQtyChange,
  handleRemoveFromBag,
}) => {
  const selectedBagItems = useAppSelector((state) => state.selectedBagItems);
  const dispatch = useAppDispatch();

  return (
    <motion.article
      className={`relative top-0 left-0 w-full m-2 p-2 flex items-center text-sm bg-white/15 backdrop-blur-md rounded-md
      shadow-md shadow-white/15 border ${
        product.sellers.length <= 0
          ? "border-secondaryColor"
          : "border-white/20"
      } `}
      aria-labelledby={`product-title-${product._id}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Product Checkbox */}
      <motion.input
        className="absolute top-4 left-2 outline-none h-4 w-4 accent-secondaryColor"
        type="checkbox"
        id={`select-product-${product._id}`}
        aria-label={`Select ${product.seriesName} ${product.title}`}
        disabled={product.sellers.length <= 0}
        checked={selectedBagItems.items.some((obj) => obj._id === product._id)}
        onChange={(e) => {
          e.target.checked
            ? dispatch(addOneToSelectedBagItems(product))
            : dispatch(removeFromSelectedBagItems(product._id));
        }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, duration: 0.4, ease: "easeOut" }}
      />

      {/* Product Image */}
      <motion.img
        loading="lazy"
        className={`h-[8rem] px-6 object-contain ${
          product.sellers.length <= 0 ? "filter grayscale" : ""
        }`}
        src={product.image}
        alt={`${product.seriesName} ${product.title}`}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
      />

      {/* Product Details */}
      <motion.div
        className="w-[50%] sx:w-[60%] p-2"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
      >
        <motion.h3
          id={`product-title-${product._id}`}
          className=" text-white font-bold whitespace-nowrap overflow-hidden text-ellipsis"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.4 }}
        >
          {product.seriesName}
        </motion.h3>

        <motion.p
          className="block text-sm font-semibold text-white/60 whitespace-nowrap overflow-hidden text-ellipsis"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.37, duration: 0.4 }}
        >
          {product.title}
        </motion.p>

        {/* Price Display */}
        {product.sellers.length === 1 && (
          <motion.div
            className="xl:flex items-center justify-start space-x-2 whitespace-nowrap"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            <span className="font-semibold text-accent">
              Rs.{" "}
              {Math.floor(
                product.sellers[0]?.price -
                  (product.sellers[0]?.price * product.sellers[0]?.discount) /
                    100
              )}
            </span>
            <span className="text-xs text-white/60 line-through">
              Rs. {product.sellers[0].price}
            </span>
            <span className="text-sm text-secondaryColor/80">
              ({product.sellers[0].discount}% OFF)
            </span>
          </motion.div>
        )}

        {product.sellers[0]?.stock <= 5 && (
          <motion.p
            className="m-1 block text-start font-semibold text-secondaryColor/80"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.4 }}
          >
            Few left: {product.sellers.find((e) => e.stock > 0)?.stock ?? 0}
          </motion.p>
        )}
      </motion.div>

      {/* Quantity Selector */}
      {product.sellers.length === 1 && (
        <motion.div
          className="absolute left-[80%] max-sm:bottom-2 max-sm:left-[32%] w-[10%] flex items-center space-x-1 flex-shrink-0"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          <label
            htmlFor={`qty-${product._id}`}
            className="font-semibold text-white"
          >
            Qty:
          </label>
          <select
            id={`qty-${product._id}`}
            className="outline-none border border-gray-300 rounded-md text-primaryColor"
            defaultValue="1"
            aria-label={`Quantity for ${product.seriesName} ${product.title}`}
            onChange={(e) =>
              handleQtyChange(product._id, parseInt(e.target.value))
            }
            value={product.orderQty}
          >
            {product.sellers.length === 1 && product.sellers[0]?.stock >= 6
              ? // Show 1–6 if 1 seller with stock >= 6
                [...Array(6)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))
              : // Else show options based on stock, if seller exists
                [...Array(product.sellers[0]?.stock || 0)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
          </select>
        </motion.div>
      )}

      {/* Remove Button */}
      <motion.button
        className="absolute right-4 top-4 bg-white/30  backdrop-blur-lg rounded-full p-1.5"
        aria-label={`Remove ${product.seriesName} ${product.title} from bag`}
        onClick={() => {
          handleRemoveFromBag(product._id);
        }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.55, duration: 0.4, ease: "easeOut" }}
        whileHover={{
          scale: 1.1,
          transition: { duration: 0.1, delay: 0 },
        }}
        whileTap={{ scale: 0.8, transition: { duration: 0.1, delay: 0 } }}
      >
        <X size={16} />
      </motion.button>
    </motion.article>
  );
};

export default BagCards;
