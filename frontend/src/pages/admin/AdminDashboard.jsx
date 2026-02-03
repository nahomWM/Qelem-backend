import React from 'react'

import MonthlySalesChart from '../../components/dashboard/common/more/MonthlySalesChart'
import MonthlyTarget from '../../components/dashboard/common/more/MonthlyTarget'
import RecentOrders from '../../components/dashboard/common/more/RecentOrders'
import MetricsGrid from '../../components/dashboard/common/more/MetricsGrid'
import { adminMetrics } from "../../assets/data/adminMetrics";


const AdminDashboard = () => {
  return (
    <div>
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 space-y-6 xl:col-span-7">
          <MetricsGrid metrics={adminMetrics} />

          <MonthlySalesChart />
        </div>

        <div className="col-span-12 xl:col-span-5">
          <MonthlyTarget />
        </div>

        {/* <div className="col-span-12">
          <StatisticsChart />
        </div> */}

        {/* <div className="col-span-12 xl:col-span-5">
          <DemographicCard />
        </div> */}

        <div className="col-span-12 ">
          <RecentOrders />
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
