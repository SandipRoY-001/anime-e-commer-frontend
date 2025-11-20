import { motion } from "framer-motion";
import { Send, XCircle } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { useOrderConfirmedMutation } from "../services/backendProducts";
import { useEffect } from "react";
import toast from "react-hot-toast";
import AnimeLoader from "./LoadingPage";

const PaymenetCancelPage = () => {
  const params = useParams<{ id: string }>();
  const [orderCancel, { isLoading, isError, isSuccess }] =
    useOrderConfirmedMutation();

  const navigate = useNavigate();

  useEffect(() => {
    const cancelOrderApi = async () => {
      if (!params.id) return;
      try {
        await orderCancel({ id: params.id, status: "cancelled" });
      } catch (error) {
        toast.error("Server issue");
      }
    };

    cancelOrderApi();
  }, [params.id, orderCancel]);

  if (isLoading) return <AnimeLoader />;
  if (isError) return <p>Something went wrong</p>;
  if (!params.id) return <p>Error: Invalid Request</p>;

  return (
    <main className="min-h-[80dvh] flex items-center justify-center">
      {isSuccess && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className=" max-w-md w-full text-center"
        >
          {/* Cancel Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 120 }}
            className="flex justify-center"
          >
            <XCircle className="w-20 h-20 text-primaryColor" />
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-2xl font-bold mt-6 text-gray-900 dark:text-white"
          >
            Payment Cancelled
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-secondaryColor font-bold mt-2"
          >
            order ID: {params.id}
          </motion.p>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-texts dark:text-gray-300 mt-2"
          >
            Your payment was cancelled. If this was a mistake, please try again
            or contact support.
          </motion.p>

          {/* Buttons */}

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="border-violet-700 text-violet-700 hover:bg-violet-50 rounded-xl px-5 py-2.5 w-full sm:w-auto"
          ></motion.button>

          <button
            className="relative w-max mx-auto flex items-center justify-center gap-2 p-2 px-4 rounded-md bg-primaryColor cursor-pointer 
                         hover:bg-[linear-gradient(45deg,#6366f1,#f43f5e)] duration-200 group/button overflow-hidden"
            type="button"
            onClick={() => navigate("/")}
          >
            <span className="text-white text-sm font-bold transition-transform duration-200 group-hover/button:-translate-x-[8px]">
              Go Back Home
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
      )}
    </main>
  );
};

export default PaymenetCancelPage;
