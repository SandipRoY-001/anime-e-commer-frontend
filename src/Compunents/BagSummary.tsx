import { useMemo } from "react";
import { useAppSelector } from "../App/hooks";
import { useLocation, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { useCreateOrderMutation } from "../services/backendProducts";
import { useUser } from "@clerk/clerk-react";

interface IbagProps {
  paymentMethod?: string;
}

const BagSummary: React.FC<IbagProps> = ({ paymentMethod }) => {
  const { user, isLoaded } = useUser();
  const selectedBagItems = useAppSelector((state) => state.selectedBagItems);
  const userOrderAddress = useAppSelector((state) => state.userOrderAddress);
  const [createOrder] = useCreateOrderMutation();
  const location = useLocation();
  const navigate = useNavigate();

  // handle priceDetails calculation
  const { totalMrp, discountMrp } = useMemo(() => {
    const total = selectedBagItems.items.reduce((sum, product) => {
      return sum + product.sellers[0].price * product.orderQty;
    }, 0);

    const discount = selectedBagItems.items.reduce((sum, product) => {
      return (
        sum +
        (product.sellers[0].price *
          product.orderQty *
          product.sellers[0].discount) /
          100
      );
    }, 0);

    return { totalMrp: total, discountMrp: discount };
  }, [selectedBagItems?.items]);

  const handlePlaceOrder = async () => {
    if (paymentMethod && ["cod", "card"].includes(paymentMethod)) {
      if (!isLoaded) return;

      if (!user?.id) {
        navigate("/login", {
          state: { pathName: location.pathname },
          replace: true,
        });
        return;
      }

      try {
        const response = await createOrder({
          userId: user.id.toString(),
          orderProducts: selectedBagItems.items.map((e) => ({
            productId: e._id,
            sellerId: e.sellers[0].sellerId,
            qty: e.orderQty,
            discount: e.sellers[0].discount,
            discountMRP: Math.floor(
              e.sellers[0]?.price -
                (e.sellers[0]?.price * e.sellers[0]?.discount) / 100
            ),
            mrp: e.sellers[0].price,
            currency: "inr",
            name: e.title,
            discription: e.description,
            images: e.image,
          })),
          paymentMode: paymentMethod,
        }).unwrap();

        if (response?.success && response?.url) {
          toast.success(response.message);
          console.log("Order successful:", response);
          window.location.href = response.url;
        } else if (response.success) {
          toast.success(response.message);
        } else {
          console.warn("Order failed:", response);
        }
      } catch (error) {
        console.error("Error creating order:", error);
      }
    }
  };

  return (
    <motion.section
      className="w-full xl:w-[40%] h-max bg-primaryColor  text-white rounded-lg p-4 space-y-3"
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
        className=" rounded-md p-2 space-y-2 bg-white/15 backdrop-blur-md shadow-md shadow-white/15 border border-white/20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
      >
        <motion.h3
          className="text-white text-sm font-bold"
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
        >
          PRICE DETAILS ( {selectedBagItems.items.length} item )
        </motion.h3>

        <motion.section
          className="space-y-2 dark:text-white text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <motion.div
            className="grid grid-cols-2 font-semibold space-x-4"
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
            className="grid grid-cols-2 font-semibold space-x-4"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55 }}
          >
            <span className="text-start ">Discount on MRP</span>
            <span className="text-end text-accent">
              - ₹{selectedBagItems.items.length > 0 && discountMrp}
            </span>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 font-semibold space-x-4"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <span className="text-start ">
              Platform Fee{" "}
              <button className="outline-none border-none text-sm text-secondaryColor">
                Know More
              </button>
            </span>
            <span className="text-end">₹ 20</span>
          </motion.div>

          <hr className="border-t border-gray-400" />

          <motion.div
            className="grid grid-cols-2 text-base font-bold space-x-4 text-white "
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
          className="my-6 mx-auto block outline-none border-none w-full py-2 text-base text-white font-bold bg-secondaryColor/80 active:bg-secondaryColor dark:active:bg-violet-500 rounded-md"
          whileHover={{ scale: 1.03, transition: { delay: 0 } }}
          whileTap={{ scale: 0.97 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
          onClick={() => {
            const noItems = selectedBagItems?.items?.length <= 0;
            const noAddress = !userOrderAddress?.items?.id;

            const showError = (msg: string, redirect?: string) => {
              toast.error(msg);
              if (redirect) navigate(redirect);
            };

            if (location.pathname === "/checkout/bag") {
              if (noItems) return showError("No Items Selected");
              return navigate("/checkout/address");
            }

            if (location.pathname === "/checkout/address") {
              if (noItems)
                return showError("No Items Selected", "/checkout/bag");
              if (noAddress)
                return showError("Address is empty please select one");
              return navigate("/checkout/payment");
            }

            if (location.pathname === "/checkout/payment") {
              if (noItems)
                return showError("No Items Selected", "/checkout/bag");
              if (noAddress)
                return showError(
                  "Address is empty please select one",
                  "/checkout/address"
                );
              handlePlaceOrder();
              console.log(selectedBagItems.items);
            }
          }}
        >
          {location.pathname === "/checkout/payment"
            ? "Place Order"
            : "Continue..."}
        </motion.button>
      </motion.section>
    </motion.section>
  );
};

export default BagSummary;
