import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
// import { Button } from "@/components/ui/button";

export default function PaymentSuccessPage() {
  return (
    <main className="min-h-[80dvh] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white dark:bg-[#1b1b1b] shadow-xl rounded-2xl p-8 max-w-md w-full text-center"
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 120 }}
          className="flex justify-center"
        >
          <CheckCircle2 className="w-20 h-20 text-violet-600" />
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
          className="flex flex-col sm:flex-row items-center justify-evenly gap-3 mt-8"
        >
          <button className="primaryButton">View Order</button>
          <button className="border-violet-700 text-violet-700 hover:bg-violet-50 rounded-xl px-5 py-2.5 w-full sm:w-auto">
            Continue Shopping
          </button>
        </motion.div>
      </motion.div>
    </main>
  );
}
