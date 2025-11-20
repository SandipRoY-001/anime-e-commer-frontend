import { motion } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { useOrderConfirmedMutation } from "../services/backendProducts";
import { useEffect } from "react";
import toast from "react-hot-toast";
import AnimeLoader from "./LoadingPage";
import { useAppDispatch } from "../App/hooks";
import { removeManyFromSelectedBagItems } from "../Features/selectedBagItems/selectedBagItemsSlice";
import { useUser } from "@clerk/clerk-react";

export default function PaymentSuccessPage() {
  const params = useParams<{ id: string }>();
  const { isLoaded, user } = useUser();
  const [orderConformed, { isLoading, isError, isSuccess }] =
    useOrderConfirmedMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const conformedOrder = async () => {
      if (!params.id) return;
      if (!isLoaded) return;
      try {
        const res = await orderConformed({
          id: params.id,
          status: "confirmed",
        });

        if (res.data?.success && res.data.orderProductsIds?.length) {
          dispatch(removeManyFromSelectedBagItems(res.data.orderProductsIds));

          const orderProductIdsSet = new Set(res.data.orderProductsIds);
          const newBagItemsArray = (
            user?.unsafeMetadata.bagitems as IUserBagObj[]
          ).filter((obj) => !orderProductIdsSet.has(obj.id));

          try {
            await user?.update({
              unsafeMetadata: {
                ...user.unsafeMetadata,
                bagitems: newBagItemsArray,
              },
            });
          } catch (error: any) {
            if (error.errors && Array.isArray(error.errors)) {
              error.errors.forEach((err: any) =>
                toast.error(err.message || "Something went wrong")
              );
            } else {
              toast.error(error.message || "Unexpected error occurred");
            }
          }
        }
      } catch (error) {
        toast.error("Server issue");
      }
    };

    conformedOrder();
  }, [params.id, orderConformed]);

  if (!isLoaded || isLoading) return <AnimeLoader />;
  if (isError) return <p>something went wrong </p>;
  if (!params.id) return <p>Error Invalid Request</p>;

  return (
    <main className="min-h-[80dvh] flex items-center justify-center">
      {isSuccess && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="p-8 max-w-md w-full text-center"
        >
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 120 }}
            className="flex justify-center"
          >
            <CheckCircle2 className="w-20 h-20 text-primaryColor" />
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-2xl font-bold mt-6 text-gray-900 dark:text-white"
          >
            Payment Successful 🎉
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-secondaryColor font-bold"
          >
            Order ID: {params.id}
          </motion.p>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-gray-600 dark:text-gray-300 mt-2"
          >
            Thank you for your purchase! Your order has been confirmed and is on
            its way.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-evenly gap-4 mt-8"
          >
            <button
              className=" text-primaryColor font-bold"
              onClick={() => navigate("/user/Orders")}
            >
              View Order
            </button>

            <button
              className="relative w-max mx-auto flex items-center justify-center gap-2 p-2 px-3 rounded-md bg-primaryColor cursor-pointer 
                 hover:bg-[linear-gradient(45deg,#6366f1,#f43f5e)] duration-200 group/button overflow-hidden"
              type="button"
              onClick={() => navigate("/")}
            >
              <span className="text-white text-sm font-bold transition-transform duration-200 group-hover/button:-translate-x-[8px]">
                Continue Shopping
              </span>
              <Send
                size={16}
                className="text-white absolute right-4 duration-200 transition-transform translate-x-[70px] opacity-0
                group-hover/button:opacity-100 group-hover/button:translate-x-3 group-disabled/button:opacity-0
                group-active/button:translate-x-[100px] group-active/button:-translate-y-[60px]"
                stroke="white"
                fill="white"
              />
            </button>
          </motion.div>
        </motion.div>
      )}
    </main>
  );
}
