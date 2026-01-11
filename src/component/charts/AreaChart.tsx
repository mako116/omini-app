
import React, { useMemo, useState } from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

interface SeriesData {
    name: "Users" | "Orders";
    data: readonly number[];
}

interface AreaChartProps {
    height?: number;
    series: readonly SeriesData[];
}

const DAYS_TO_SHOW = 10;

const formatDateLabel = (date: Date) =>
    date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
    });

const generateDateRange = (from: Date, to: Date) => {
    const dates: Date[] = [];
    const current = new Date(from);

    while (current <= to) {
        dates.push(new Date(current));
        current.setDate(current.getDate() + 1);
    }
    return dates;
};

const AreaChart: React.FC<AreaChartProps> = ({ height = 350, series }) => {
    const today = new Date();

    const [fromDate, setFromDate] = useState<Date>(
        new Date(today.setDate(today.getDate() - (DAYS_TO_SHOW - 1)))
    );
    const [toDate, setToDate] = useState<Date>(new Date());

    const categories = useMemo(() => {
        const allDates = generateDateRange(fromDate, toDate);
        return allDates
            .slice(-DAYS_TO_SHOW)
            .map((date) => formatDateLabel(date));
    }, [fromDate, toDate]);

    const filteredSeries = useMemo(() => {
        return series.map((s) => ({
            ...s,
            data: s.data.slice(-categories.length),
        }));
    }, [series, categories.length]);

    const options: ApexOptions = {
        chart: {
            type: "area",
            height,
            toolbar: { show: false },
            zoom: { enabled: false },
        },

        colors: ["#008ACB", "#FFBC02"],

        legend: {
            show: false, // ⛔ disable default legend
        },

        dataLabels: { enabled: false },

        stroke: {
            curve: "smooth",
            width: 3,
        },

        fill: {
            type: "gradient",
            gradient: {
                opacityFrom: 0.35,
                opacityTo: 0.05,
            },
        },

        xaxis: {
            categories,
            labels: {
                style: {
                    fontSize: "12px",
                    colors: "#6B7280",
                },
            },
        },

        yaxis: {
            labels: {
                formatter: (value: number) => {
                    if (value >= 1_000_000_000) return `${value / 1_000_000_000}B`;
                    if (value >= 1_000_000) return `${value / 1_000_000}M`;
                    if (value >= 1_000) return `${value / 1_000}k`;
                    return value.toString();
                },
            },
        },

        grid: {
            borderColor: "#E5E7EB",
            strokeDashArray: 4,
        },

        tooltip: {
            y: {
                formatter: (value: number) =>
                    new Intl.NumberFormat().format(value),
            },
        },
    };

    return (
        <div className="bg-white  w-full">
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                {/* Custom Legend */}
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full  ">
                        <span
                            style={{ fontFamily: 'poppinsNorm' }}
                            className="text-[13px] md:text-[14px] font-medium text-[#444444]">
                            Active    Users
                        </span>
                        <span className="w-[18px] h-[18px] rounded-[5px] bg-[#008ACB]" />

                    </div>

                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-[5px]  ">
                        <span
                            style={{ fontFamily: 'poppinsNorm' }}

                            className="text-[13px] md:text-[14px] font-medium text-[#444444]">
                            Orders
                        </span>
                        <span className="w-[18px] h-[18px] rounded-[5px] bg-[#FFBC02]" />

                    </div>
                </div>

                {/* Date Filters */}
                <div className="flex items-center gap-2">
                    <span className="text-[#A8A8A8] text-[12px] leading-[20px]">from</span>

                    <input
                        type="date"
                        value={fromDate.toISOString().split("T")[0]}
                        onChange={(e) => setFromDate(new Date(e.target.value))}
                        className=" rounded-md px-3  py-1 text-[12px] outline-0 leading-[20px]"
                    />
                    <span className="text-[#A8A8A8] text-[12px] leading-[20px]">to</span>
                    <input
                        type="date"
                        value={toDate.toISOString().split("T")[0]}
                        onChange={(e) => setToDate(new Date(e.target.value))}
                        className=" rounded-md px-3 py-1 text-[12px] outline-0 leading-[20px]"
                    />
                </div>
            </div>

            {/* Chart */}
            <ReactApexChart
                options={options}
                series={filteredSeries}
                type="area"
                height={height}
            />
        </div>
    );
};

export default AreaChart;
