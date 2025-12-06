import { Search } from "lucide-react";

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="flex items-center gap-2 bg-white shadow p-3 rounded-lg">
      <Search size={20} className="text-gray-500" />
      <input
        type="text"
        placeholder="Search students..."
        className="w-full outline-none"
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default SearchBar;
