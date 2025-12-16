import { motion } from "framer-motion";

export default function AnimeLoader() {
  return (
    <div className="flex items-center justify-center h-screen max-w-screen bg-primaryColor dark:bg-[#121212] transition-colors duration-300">
      <motion.div
        className="flex flex-col items-center space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        {/* Anime-style rotating circle */}
        <motion.div
          className="h-24 w-24 rounded-full border-[6px] border-violet-200 dark:border-violet-700 border-t-violet-600 dark:border-t-violet-400"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
        />

        {/* Cute bouncing text */}
        <motion.p
          className="text-lg font-bold text-white drop-shadow-lg dark:text-violet-200"
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          Loading Anime World...
        </motion.p>
      </motion.div>
    </div>
  );
}
