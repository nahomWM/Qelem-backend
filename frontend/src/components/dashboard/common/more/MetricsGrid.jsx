import { ArrowDownToDotIcon, ArrowUp } from "lucide-react";
import Badge from "../ui/badge/Badge";

export default function MetricsGrid({ metrics }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
      {metrics.map((item, index) => {
        const Icon = item.icon;
        const isUp = item.trend === "up";

        return (
          <div
            key={index}
            className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6"
          >
            {/* Icon */}
            <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
              <Icon className="text-gray-800 size-6 dark:text-white/90" />
            </div>

            {/* Content */}
            <div className="flex items-end justify-between mt-5">
              <div>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {item.label}
                </span>
                <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
                  {item.value}
                </h4>
              </div>

              <Badge color={isUp ? "success" : "error"}>
                {isUp ? <ArrowUp /> : <ArrowDownToDotIcon />}
                {item.percentage}
              </Badge>
            </div>
          </div>
        );
      })}
    </div>
  );
}
