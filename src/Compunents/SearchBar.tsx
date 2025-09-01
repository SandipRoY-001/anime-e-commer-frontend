import { Search } from "lucide-react";
import { motion } from "motion/react";

const SearchBar: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`flex items-center border border-primaryColor ${className}`}
    >
      <input
        className="h-full w-[80%] px-4 bg-[#f9fafb]  outline-none border-none rounded-l-full text-gray-700"
        type="text"
        placeholder="Search..."
      />
      <button
        className="group/searchbar h-full w-[20%] py-1 border-none outline-none bg-primaryColor rounded-r-full"
        type="button"
      >
        <Search
          className="group-hover/searchbar:scale-150 mx-auto text-center transition-transform duration-200"
          color="white"
          size={16}
        />
      </button>
    </motion.div>
  );
};

export default SearchBar;
