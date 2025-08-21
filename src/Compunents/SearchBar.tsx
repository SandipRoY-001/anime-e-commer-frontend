import { Search } from "lucide-react";
import { motion } from "motion/react";

const SearchBar: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`flex items-center ${className}`}
    >
      <input
        className="h-full w-[80%] px-4 bg-violet-100 outline-none border-none rounded-l-full text-gray-700"
        type="text"
        placeholder="Search..."
      />
      <button
        className="h-full w-[20%] py-1 border-none outline-none bg-violet-700 rounded-r-full"
        type="button"
      >
        <Search className="mx-auto text-center" color="white" size={16} />
      </button>
    </motion.div>
  );
};

export default SearchBar;
