import { Search } from "lucide-react";

const SearchBar: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`flex items-center ${className}`}>
      <input
        className="h-full w-[80%] px-4 bg-violet-100 outline-none border-none rounded-l-full text-gray-700"
        type="text"
        placeholder="Search..."
      />
      <button
        className="h-full w-[20%] py-1 border-none outline-none bg-violet-800 rounded-r-full"
        type="button"
      >
        <Search className="mx-auto text-center" color="white" size={16} />
      </button>
    </div>
  );
};

export default SearchBar;
