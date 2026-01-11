// import type { ApexOptions } from "apexcharts";
// import React, { useEffect, useState } from "react";
// import ReactApexChart from "react-apexcharts";

// const allMonths = [
//     "Jan", "Feb", "Mar", "Apr", "May", "Jun",
//     "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
// ];


// export const PlayLeft = () => (
//     <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
//         <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" />
//     </svg>
// );


// export const PlayRight = () => (
//     <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
//         <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" />
//     </svg>
// );


// const randomData = () =>
//     Array.from({ length: 12 }, () => Math.ceil(Math.random() * 5) * 10);

// const ColumnChart: React.FC = () => {
//     const [startIndex, setStartIndex] = useState(0);
//     const [visibleCount, setVisibleCount] = useState(9);

//     // Responsive visible bars
//     useEffect(() => {
//         const updateVisibleCount = () => {
//             if (window.innerWidth <= 360) setVisibleCount(4);
//             else if (window.innerWidth <= 480) setVisibleCount(6);
//             else setVisibleCount(9);
//         };

//         updateVisibleCount();
//         window.addEventListener("resize", updateVisibleCount);
//         return () => window.removeEventListener("resize", updateVisibleCount);
//     }, []);

//     const chartSeries = [
//         { name: "Net Profit", data: randomData() },
//         { name: "Revenue", data: randomData() },
//         { name: "Free Cash Flow", data: randomData() },
//     ];

//     const visibleMonths = allMonths.slice(
//         startIndex,
//         startIndex + visibleCount
//     );

//     const visibleSeries = chartSeries.map((s) => ({
//         ...s,
//         data: s.data.slice(startIndex, startIndex + visibleCount),
//     }));

//     const options: ApexOptions = {
//         chart: {
//             type: "bar",
//             height: 200,
//             toolbar: { show: false },
//         },
//         colors: ["#4545FE", "#12B76A", "#F04438"],
//         plotOptions: {
//             bar: {
//                 columnWidth: "47%",
//                 borderRadius: 2,
//             },
//         },
//         dataLabels: { enabled: false },
//         stroke: { show: true, width: 2, colors: ["transparent"] },
//         xaxis: {
//             categories: visibleMonths,
//             labels: {
//                 style: {
//                     colors: "#919191",
//                     fontSize: "10px",
//                 },
//             },
//             axisBorder: { show: false },
//         },
//         yaxis: {
//             min: 0,
//             max: 50,
//             tickAmount: 5,
//             labels: {
//                 formatter: (val) => `${val}m`,
//                 style: {
//                     colors: "#919191",
//                     fontSize: "10px",
//                 },
//             },
//             axisBorder: {
//                 show: true,
//                 color: "#919191",
//             },
//         },
//         grid: { show: false },
//         legend: { show: false },
//         tooltip: { enabled: false },
//     };

//     const handlePrev = () =>
//         setStartIndex((prev) => Math.max(prev - visibleCount, 0));

//     const handleNext = () =>
//         setStartIndex((prev) =>
//             Math.min(prev + visibleCount, allMonths.length - visibleCount)
//         );

//     return (
//         <div className="relative rounded-lg bg-[#FCFCFC] p-2">
//             <button
//                 onClick={handlePrev}
//                 disabled={startIndex === 0}
//                 className="absolute left-[-8px] top-1/2 z-10 -translate-y-1/2 rounded-l bg-[#E4E4E4] p-2 disabled:opacity-50"
//             >
//                 <PlayLeft />
//             </button>

//             <ReactApexChart
//                 options={options}
//                 series={visibleSeries}
//                 type="bar"
//                 height={200}
//             />

//             <button
//                 onClick={handleNext}
//                 disabled={startIndex + visibleCount >= allMonths.length}
//                 className="absolute right-[-8px] top-1/2 z-10 -translate-y-1/2 rounded-r bg-[#E4E4E4] p-2 disabled:opacity-50"
//             >
//                 <PlayRight />
//             </button>
//         </div>
//     );
// };

// export default ColumnChart;


import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

type FilterType = "week" | "month" | "quarter" | "year";

interface StickChartProps {
    height?: number;
    label?: string;
    dataMap: Record<FilterType, { categories: string[]; data: number[] }>;
}

const StickChart: React.FC<StickChartProps> = ({
    label = "Views",
    dataMap,
}) => {
    const [filter, setFilter] = useState<FilterType>("week");
    const { categories, data } = dataMap[filter];

    const options: ApexOptions = {
        chart: {
            type: "bar",
            toolbar: { show: false },
            sparkline: {
                enabled: true, // 🔥 makes it compact
            },
        },

        plotOptions: {
            bar: {
                columnWidth: "40%",
                borderRadius: 4,
                distributed: true,
            },
        },

        colors: ["#008ACB", "#FFBC02"],

        dataLabels: {
            enabled: false,
        },

        xaxis: {
            categories,
            labels: {
                show: false, // 👈 hide labels for small view
            },
        },

        yaxis: {
            show: false,
        },

        grid: {
            show: false,
        },

        tooltip: {
            y: {
                formatter: (val: number) =>
                    `${new Intl.NumberFormat().format(val)} ${label}`,
            },
        },

        responsive: [
            {
                breakpoint: 1024,
                options: {
                    plotOptions: {
                        bar: { columnWidth: "50%" },
                    },
                },
            },
            {
                breakpoint: 640,
                options: {
                    plotOptions: {
                        bar: { columnWidth: "65%" },
                    },
                },
            },
        ],
    };

    return (
        <div className="bg-[#F0F4F8] w-full h-full rounded-[12px] p-3 flex flex-col">
            {/* Header */}
            <div className="flex justify-end mb-1">
                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value as FilterType)}
                    className="text-[11px] px-2 py-1 rounded-md border border-[#E5E7EB] outline-none"
                >
                    <option value="week">Week</option>
                    <option value="month">Month</option>
                    <option value="quarter">Quarter</option>
                    <option value="year">Year</option>
                </select>
            </div>

            <div className="flex-1">
                <ReactApexChart
                    options={options}
                    series={[{ name: label, data }]}
                    type="bar"
                    height="100%"
                />
            </div>
        </div>
    );
};

export default StickChart;
