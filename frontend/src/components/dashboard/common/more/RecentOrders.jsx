import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import Badge from "../ui/badge/Badge";

// Registered students data
const studentsData = [
  {
    id: 1,
    name: "Muluken Kassaw",
    avatar: "/images/students/student-01.jpg",
    course: "React for Beginners",
    enrollmentDate: "Jan 10, 2026",
    status: "Active",
  },
  {
    id: 2,
    name: "Selam Tesfaye",
    avatar: "/images/students/student-02.jpg",
    course: "Python for Data Science",
    enrollmentDate: "Feb 5, 2026",
    status: "Pending",
  },
  {
    id: 3,
    name: "Abebe Bekele",
    avatar: "/images/students/student-03.jpg",
    course: "Fullstack Web Development",
    enrollmentDate: "Mar 15, 2026",
    status: "Active",
  },
  {
    id: 4,
    name: "Lily Tadesse",
    avatar: "/images/students/student-04.jpg",
    course: "UI/UX Design",
    enrollmentDate: "Apr 2, 2026",
    status: "Inactive",
  },
  {
    id: 5,
    name: "Daniel Mengistu",
    avatar: "/images/students/student-05.jpg",
    course: "Django Backend Mastery",
    enrollmentDate: "May 20, 2026",
    status: "Active",
  },
];

export default function RegisteredStudents() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Recente Registerd Students
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
            Filter
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
            See all
          </button>
        </div>
      </div>

      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-gray-100 dark:border-gray-800 border-y">
            <TableRow>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Student
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Course
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Enrollment Date
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Status
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
            {studentsData.map((student) => (
              <TableRow key={student.id}>
                <TableCell className="py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-[50px] w-[50px] overflow-hidden rounded-full">
                      <img
                        src={student.avatar}
                        className="h-[50px] w-[50px]"
                        alt={student.name}
                      />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                        {student.name}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {student.course}
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {student.enrollmentDate}
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  <Badge
                    size="sm"
                    color={
                      student.status === "Active"
                        ? "success"
                        : student.status === "Pending"
                        ? "warning"
                        : "error"
                    }
                  >
                    {student.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
