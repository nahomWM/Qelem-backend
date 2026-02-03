import { Search, Filter, CreditCard, BookOpen } from "lucide-react";

const StudentFilters = ({
  search,
  setSearch,
  courseFilter,
  setCourseFilter,
  paymentFilter,
  setPaymentFilter,
}) => {
  const selectStyles = `
    appearance-none bg-white dark:bg-gray-900 
    border border-gray-200 dark:border-gray-700 
    rounded-xl px-10 py-2.5 text-sm font-medium
    text-gray-700 dark:text-gray-200
    outline-none transition-all duration-200
    hover:border-blue-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20
    cursor-pointer
  `;

  return (
    <div className="flex flex-wrap items-center gap-4 p-1">
      
      {/* Search Input */}
      <div className="relative group flex-grow sm:flex-grow-0">
        <Search
          size={18}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors"
        />
        <input
          type="text"
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-72 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-10 py-2.5 text-sm text-gray-900 dark:text-white outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 placeholder:text-gray-400"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        {/* Course Filter */}
        <div className="relative">
          <BookOpen size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <select
            className={selectStyles}
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
          >
            <option value="all">All Courses</option>
            <option value="React">React</option>
            <option value="Python">Python</option>
            <option value="Node.js">Node.js</option>
            <option value="Full Stack">Full Stack</option>
          </select>
        </div>

        {/* Payment Status Filter */}
        <div className="relative">
          <CreditCard size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <select
            className={selectStyles}
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value)}
          >
            <option value="all">All Payments</option>
            <option value="eligible">Eligible</option>
            <option value="not_eligible">Not Eligible</option>
          </select>
        </div>
        
        {/* Optional: Reset Button */}
        {(search || courseFilter !== 'all' || paymentFilter !== 'all') && (
          <button 
            onClick={() => { setSearch(''); setCourseFilter('all'); setPaymentFilter('all'); }}
            className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors px-2"
          >
            Reset Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default StudentFilters;