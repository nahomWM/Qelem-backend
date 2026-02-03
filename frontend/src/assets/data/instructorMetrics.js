import {
  Users,
  BookOpen,
  Layers,
  DollarSign,
} from "lucide-react";

export const instructorMetrics = [
  {
    key: "total_students",
    label: "Total Students",
    icon: Users,
    value: 420,
    trend: "up",
    percentage: "6.3%",
  },
  {
    key: "active_courses",
    label: "Active Courses",
    icon: BookOpen,
    value: 8,
    trend: "up",
    percentage: "3.1%",
  },
  {
    key: "total_lessons",
    label: "Total Lessons",
    icon: Layers,
    value: 96,
    trend: "up",
    percentage: "2.4%",
  },
  {
    key: "monthly_earnings",
    label: "Monthly Earnings",
    icon: DollarSign,
    value: "$1,240",
    trend: "down",
    percentage: "1.2%",
  },
];
