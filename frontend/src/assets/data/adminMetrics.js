import {
  Users,
  GraduationCap,
  BookOpen,
  DollarSign,
} from "lucide-react";

export const adminMetrics = [
  {
    key: "total_users",
    label: "Total Users",
    icon: Users,
    value: 3_782,
    trend: "up",
    percentage: "12.5%",
  },
  {
    key: "total_instructors",
    label: "Total Instructors",
    icon: GraduationCap,
    value: 124,
    trend: "up",
    percentage: "4.8%",
  },
  {
    key: "total_courses",
    label: "Total Courses",
    icon: BookOpen,
    value: 286,
    trend: "up",
    percentage: "7.2%",
  },
  {
    key: "platform_revenue",
    label: "Platform Revenue",
    icon: DollarSign,
    value: "$24,560",
    trend: "up",
    percentage: "9.9%",
  },
];
