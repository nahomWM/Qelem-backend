import { useState } from "react";

import {studentsData} from "../../assets/data/studentsData"
import SearchBar from "../../components/dashboard/instructor/SearchBar";
import StudentsTable from "../../components/dashboard/instructor/StudentsTable";

const ManageStudents = () => {
  const [search, setSearch] = useState("");

  const filtered = studentsData.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Students Management</h1>

      <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} />

      <StudentsTable students={filtered} />
    </div>
  );
};

export default ManageStudents;
