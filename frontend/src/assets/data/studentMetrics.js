import { Group, BookOpen, Clock, Award } from "lucide-react";

export const studentMetrics = [
  {
    key: "enrolled_courses",
    label: "Enrolled Courses",
    icon: Group,
    value: 12,
    trend: "up",
    percentage: "11.01%",
  },
  {
    key: "completed_courses",
    label: "Completed Courses",
    icon: Award,
    value: 5,
    trend: "up",
    percentage: "4.2%",
  },
  {
    key: "active_courses",
    label: "Active Courses",
    icon: BookOpen,
    value: 3,
    trend: "down",
    percentage: "2.1%",
  },
  {
    key: "learning_hours",
    label: "Learning Hours",
    icon: Clock,
    value: "48h",
    trend: "up",
    percentage: "8.7%",
  },

];

export const progress = {

    key: "Overall_Progress",
    label: "Overall Progress",
    message : "this is so good keep it up !",
    percentage: 88.7,

};