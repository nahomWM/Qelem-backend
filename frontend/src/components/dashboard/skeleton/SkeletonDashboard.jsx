import React from "react";
import SkeletonWidget from "./SkeletonWidget";

const SkeletonDashboard = () => {
  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      {/* Left column: Metrics + Sales chart */}
      <div className="col-span-12 space-y-6 xl:col-span-7">
        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonWidget key={i} height="6rem" rounded="1rem" />
          ))}
        </div>

        {/* Monthly Sales Chart */}
        <SkeletonWidget height="20rem" rounded="1rem" />
      </div>

      {/* Right column: Monthly Target */}
      <div className="col-span-12 xl:col-span-5">
        <SkeletonWidget height="20rem" rounded="1rem" />
      </div>

      {/* Recent Orders / Optional */}
      <div className="col-span-12">
        <SkeletonWidget height="16rem" rounded="1rem" />
      </div>
    </div>
  );
};

export default SkeletonDashboard;
