import { X } from "lucide-react";
import type React from "react";
import { useAppDispatch, useAppSelector } from "../App/hooks";
import {
  addOneToSelectedBagItems,
  removeFromSelectedBagItems,
} from "../Features/selectedBagItems/selectedBagItemsSlice";
import { motion } from "framer-motion";

interface Iprops {
  product: IProduct;
  handleRemoveFromBag: (id: string) => void;
}
const BagCards: React.FC<Iprops> = ({ product, handleRemoveFromBag }) => {
  const stock = product.sellers.find((e) => e.stock > 0) || product.sellers[0];
  const selectedBagItems = useAppSelector((state) => state.selectedBagItems);
  const dispatch = useAppDispatch();

  return (
    <motion.article
      className="relative w-full m-2 p-3 flex items-center space-x-2 text-sm  rounded-lg bg-gradient-to-b from-white/20 to-violet-600 dark:to-violet-800"
      aria-labelledby={`product-title-${product._id}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Product Checkbox */}
      <motion.input
        className="absolute top-4 left-2 outline-none h-4 w-4 accent-violet-700"
        type="checkbox"
        id={`select-product-${product._id}`}
        aria-label={`Select ${product.seriesName} ${product.title}`}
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
        className="h-[8rem] px-6 object-contain"
        src={product.image}
        alt={`${product.seriesName} ${product.title}`}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
        whileHover={{ scale: 1.05 }}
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
          className=" text-white font-semibold whitespace-nowrap overflow-hidden text-ellipsis"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.4 }}
        >
          {product.seriesName}
        </motion.h3>

        <motion.p
          className="block text-sm font-semibold text-gray-300 whitespace-nowrap overflow-hidden text-ellipsis"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.37, duration: 0.4 }}
        >
          {product.title}
        </motion.p>

        {/* Price Display */}
        <motion.div
          className="xl:flex items-center justify-start space-x-2 whitespace-nowrap"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          <span className="font-semibold text-violet-900">
            Rs.{" "}
            {Math.floor(stock?.price - (stock?.price * stock?.discount) / 100)}
          </span>
          <span className="text-xs text-gray-300 line-through">
            Rs.{" "}
            {product.sellers.find((e) => e.stock > 0)?.price ??
              product.sellers[0].price}
          </span>
          <span className="text-sm text-violet-900">
            (
            {product.sellers.find((e) => e.stock > 0)?.discount ??
              product.sellers[0].discount}
            % OFF)
          </span>
        </motion.div>

        {stock.stock <= 5 && (
          <motion.p
            className="block text-start font-semibold text-violet-900"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.4 }}
          >
            Few left: {product.sellers.find((e) => e.stock > 0)?.stock ?? 0}
          </motion.p>
        )}
      </motion.div>

      {/* Quantity Selector */}
      <motion.div
        className="absolute sm:relative max-sm:bottom-3 max-sm:left-36 w-[10%] flex items-center space-x-1 flex-shrink-0"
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
          className="outline-none border border-gray-300 rounded-md text-violet-700"
          defaultValue="1"
          aria-label={`Quantity for ${product.seriesName} ${product.title}`}
        >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
        </select>
      </motion.div>

      {/* Remove Button */}
      <motion.button
        className="absolute right-4 top-4 bg-gray-300 dark:bg-black/20 backdrop-blur-lg rounded-full p-1"
        aria-label={`Remove ${product.seriesName} ${product.title} from bag`}
        onClick={() => {
          // also first we have to remove it form clerk user bagitems oakt
          dispatch(removeFromSelectedBagItems(product._id));
        }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.55, duration: 0.4, ease: "easeOut" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <X size={22} onClick={() => handleRemoveFromBag(product._id)} />
      </motion.button>
    </motion.article>
  );
};

export default BagCards;
