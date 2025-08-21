import { useMemo } from "react";
import { useAppSelector } from "../App/hooks";
import { useLocation, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const BagSummary = () => {
  const selectedBagItems = useAppSelector((state) => state.selectedBagItems);
  const location = useLocation();
  const navigate = useNavigate();

  // handle priceDetails calculation
  const { totalMrp, discountMrp } = useMemo(() => {
    const total = selectedBagItems.items.reduce((sum, product) => {
      const sellerWithStock = product.sellers.find((s) => s.stock > 0);
      return sum + (sellerWithStock ? sellerWithStock.price : 0);
    }, 0);

    const discount = selectedBagItems.items.reduce((sum, product) => {
      const sellerWithStock = product.sellers.find((s) => s.stock > 0);
      return (
        sum +
        (sellerWithStock
          ? (sellerWithStock.price * sellerWithStock.discount) / 100
          : 0)
      );
    }, 0);

    return { totalMrp: total, discountMrp: discount };
  }, [selectedBagItems.items]);
  return (
    <motion.section
      className="xl:w-[40%] h-max bg-violet-600 dark:bg-violet-800 text-white rounded-lg p-4 space-y-3"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.h2
        className="text-base text-white font-semibold"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
      >
        Summary :-
      </motion.h2>

      <motion.section
        className=" rounded-md p-2 space-y-2  bg-gradient-to-b from-white/30 to-violet-600 dark:to-violet-800 backdrop:blur-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
      >
        <motion.h3
          className="text-violet-900 text-sm font-bold"
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
        >
          PRICE DETAILS ( 1 item )
        </motion.h3>

        <motion.section
          className="space-y-2 text-violet-200"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <motion.div
            className="grid grid-cols-2 text-xs  font-semibold space-x-4"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <span className="text-start ">Total MRP</span>
            <span className="text-end">
              ₹ {selectedBagItems.items.length > 0 && totalMrp}
            </span>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 text-xs font-semibold space-x-4"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55 }}
          >
            <span className="text-start ">Discount on MRP</span>
            <span className="text-end text-violet-900 dark:text-violet-950">
              - ₹{selectedBagItems.items.length > 0 && discountMrp}
            </span>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 text-xs font-semibold space-x-4"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <span className="text-start ">
              Platform Fee{" "}
              <button className="outline-none border-none text-sm text-violet-900">
                Know More
              </button>
            </span>
            <span className="text-end">₹ 20</span>
          </motion.div>

          <hr className="border-t border-gray-400" />

          <motion.div
            className="grid grid-cols-2 text-base font-semibold space-x-4 text-violet-900 dark:text-violet-950"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
          >
            <span className="text-start ">Total Amount</span>
            <span className="text-end">
              ₹{" "}
              {selectedBagItems.items.length > 0 &&
                (totalMrp - discountMrp + 20).toFixed()}
            </span>
          </motion.div>
        </motion.section>

        <motion.button
          className="my-6 outline-none border-none w-full py-2 text-base text-white font-bold bg-violet-900 hover:bg-violet-700 active:bg-violet-500 dark:active:bg-violet-500 rounded-md"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
          onClick={() => {
            if (selectedBagItems.items.length <= 0)
              return toast.error("No Items Selected");
            if (location.pathname === "/checkout/bag") {
              navigate("/checkout/address");
            } else if (location.pathname === "/checkout/address") {
              navigate("/checkout/payment");
            }
          }}
        >
          {location.pathname === "/checkout/bag" && "Place Order"}
          {location.pathname === "/checkout/address" && "Continue..."}
        </motion.button>
      </motion.section>
    </motion.section>
  );
};

export default BagSummary;
