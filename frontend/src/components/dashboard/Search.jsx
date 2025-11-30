import { SearchIcon } from "lucide-react";
import React from "react";

const Search = ({ setSearchQuery, searchQuery, title, placeholder }) => {
  return (
    <div className="flex justify-between items-center mb-4 flex-wrap gap-3">
      
      {/* Title */}
      <h3 className="text-xl font-semibold">{title}</h3>

      {/* Search Box */}
      <div className="flex items-center w-full sm:w-[300px] border rounded-lg overflow-hidden shadow-sm">
        <input
          type="text"
          placeholder={placeholder}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 px-3 py-2 text-sm outline-none"
        />

        <button
          type="button"
          className="px-4 py-2 bg-[#0b4e4e] text-white text-sm hover:bg-[#083d3d] transition"
        >
          <SearchIcon  />
        </button>
      </div>
    </div>
  );
};

export default Search;
