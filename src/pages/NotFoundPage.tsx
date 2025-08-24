import { motion } from "framer-motion";
import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen w-screen bg-[#9974f8] dark:bg-[#121212] text-white dark:text-violet-200 transition-colors duration-300">
      {/* Animated 404 text */}
      <motion.h1
        className="text-[8rem] font-extrabold drop-shadow-lg leading-none"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        404
      </motion.h1>

      {/* Sub text */}
      <motion.p
        className="text-xl md:text-2xl font-semibold mt-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        Oops! Page Not Found
      </motion.p>

      {/* Button back to home */}
      <motion.div
        className="mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <Link
          to="/"
          className="px-6 py-3 rounded-2xl bg-white text-[#9974f8] dark:bg-violet-600 dark:text-white font-bold shadow-lg hover:scale-105 transform transition"
        >
          Go Home
        </Link>
      </motion.div>
    </div>
  );
}
