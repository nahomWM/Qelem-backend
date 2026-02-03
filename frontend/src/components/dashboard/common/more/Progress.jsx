import React from 'react'
import Chart from "react-apexcharts";
import { useState } from "react";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { DropdownItem } from "../ui/dropdown/DropdownItem";
import { DotSquare } from "lucide-react";

const Progress = ({progress}) => {

const series = [progress.percentage];

const options = {
  colors: ["#465FFF"],
  chart: {
    fontFamily: "Outfit, sans-serif",
    type: "radialBar",
    height: 120,
    sparkline: {
      enabled: true,
    },
  },
  plotOptions: {
    radialBar: {
        startAngle: 0,
    endAngle: -360,
    size: "55%",           
      hollow: {
        size: "25%",       
      },
      track: {
        background: "#E4E7EC",
        strokeWidth: "100%",
        margin: 25,
      },
      dataLabels: {
        name: { show: false },
        value: {
          fontSize: "24px",
          fontWeight: "600",
          color: "#1D2939",
          offsetY: 6,
          formatter: (val) => `${val}%`,
        },
      },
    },
  },
  stroke: {
    lineCap: "round",
    width: 10,
  },
  labels: ["Progress"],
};


  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="px-5 pt-5 bg-white shadow-default rounded-2xl pb-11 dark:bg-gray-900 sm:px-6 sm:pt-6">
        <div className=" justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
              {progress.label}
            </h3>
            <p className="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
              {progress.description}
            </p>
          </div>
         
          <div className="relative">
            <div className="max-h-[160px]" id="chartDarkStyle">
                <Chart options={options} series={series} type="radialBar" height={230} />
            </div>

          </div>

        <p className="mx-auto mt-10 w-full max-w-[380px] text-center text-sm text-gray-500 sm:text-base">
          {progress.message}
        </p>
        </div>
        </div>
    </div>
  )
}

export default Progress
