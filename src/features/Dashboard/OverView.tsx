import { StatCard } from "../../component/dashboard/StatCard";
import DashboardLayout from "../../DashboardLayout/DashboardLayout";
import Users from "../../assets/Users";
import CardBox, { ScrollCard } from "../../component/Card/CardBox";
import SolarSystem from "../../assets/solar_round-transfer-horizontal-linear";
import AreaChart from "../../component/charts/AreaChart";
import logo from "../../assets/Logo (1).png"
import CardYellow from "../../assets/cardYellow";
import Group from "../../assets/Group";
import WalletCard from "../../assets/walletCard";
import StickChart from "../../component/charts/ApexChart";
import Coin from "../../assets/coin";
import type { TransactionItem } from "../../component/Table/Tables";
import Table from "../../component/Table/Tables";
const OverView = () => {


    const transactions: TransactionItem[] = [
        {
            name: "Seyi Perfume Store",
            type: "Withdrawal",
            amount: "₦12,700",
            status: "Sucessful",
            date: "June 19, 2023",
            transactionId: "TXN-238923",
        },
        {
            name: "John Electronics",
            type: "Transfer",
            amount: "₦5,000",
            status: "Pending",
            date: "June 20, 2023",
            transactionId: "TXN-893221",
        },
        {
            name: "Ada Fashion",
            type: "Refund",
            amount: "₦3,200",
            status: "Cancelled",
            date: "June 21, 2023",
            transactionId: "TXN-111902",
        },
    ];

    const tableHeaders = [
        "Name",
        "Type",
        "Amount",
        "Status",
        "Date",
        "Transaction ID",
    ];


    const viewsData = {
        week: {
            categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Today"],
            data: [120000, 180000, 90000, 220000, 160000, 140000, 200000, 250000],
        },
        month: {
            categories: ["W1", "W2", "W3", "W4"],
            data: [820000, 740000, 960000, 1100000],
        },
        quarter: {
            categories: ["Jan", "Feb", "Mar"],
            data: [2200000, 1800000, 2600000],
        },
        year: {
            categories: ["Q1", "Q2", "Q3", "Q4"],
            data: [6200000, 5400000, 7200000, 8100000],
        },
    };



    const chartSeries = [
        {
            name: "Users",
            data: [
                80000, 140000000, 200000000000, 600000000,
                300000000, 500000000, 1000000000,
                700000000, 900000000, 1200000000,
                1600000000, 2000000000, 2500000000,
            ],
        },
        {
            name: "Orders",
            data: [
                50000, 100000000, 150000000000, 400000000,
                200000000, 350000000, 800000000,
                500000000, 700000000, 900000000,
                1200000000, 1500000000, 1800000000,
            ],
        },
    ] as const;

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-6 h-screen">
                {/* Stats Section */}
                <div className="flex justify-between">
                    <div className=" flex-1">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mr-5">
                            <StatCard
                                className="text-[#2F70F2]"
                                icon={<Users />}
                                title="Total Users"
                                value="200"
                                classes="bg-[#F0F4F8] border-0 rounded-[12px]"
                            />
                            <StatCard
                                className="text-[#876AFE]"
                                icon={<Group />}
                                title="Active Users"
                                value="150"
                                classes="bg-[#F0F4F8] border-0 rounded-[12px]"

                            />
                            <StatCard
                                className="text-[#FFBC02]"
                                icon={<CardYellow />}
                                title="New Users"
                                value="50"
                                classes="bg-[#F0F4F8] border-0 rounded-[12px]"

                            />
                        </div>

                        {/* Chart Section */}
                        <div className="mt-5 py-4">

                            <AreaChart series={chartSeries} height={250} />

                        </div>



                    </div>
                    <div className=" ">
                        <CardBox
                            icon={<SolarSystem />}
                            title="Recent Withdrawals"
                            icon2={logo}
                            title2="Seyi Perfume Store"
                            desc2="June 19 2023 at 16.42 "
                            status2="Paid"
                            value2={'₦12.7'}
                            clasessed="h-[294px]"
                        />
                        <ScrollCard
                            icon={<WalletCard />}
                            title="Popular Business"
                            icon2={logo}
                            title2="Seyi Perfume Store"

                        />
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="w-[30%] rounded-[10px] bg-[#F0F4F8] p-[15px] ">
                        <div className="flex items-center gap-2 border-b py-[10px] border-[#E3E3E3]">
                            <span><Coin /></span>
                            <h3
                                style={{ fontFamily: 'SPMedium' }}
                                className="text-[#121212] text-[13px] md:text-[16px] leading-[24px]">Activity Charts</h3>
                        </div>
                        <StickChart
                            label="Views"
                            height={100}
                            dataMap={viewsData}
                        />
                    </div>

                    <div className="w-full rounded-[10px] bg-[#F0F4F8] p-[15px]">
                        <div className="flex items-center gap-2 border-b py-[10px] border-[#E3E3E3]">
                            <span><Coin /></span>
                            <h3
                                style={{ fontFamily: 'SPMedium' }}
                                className="text-[#121212] text-[13px] md:text-[16px] leading-[24px]">Activity Charts</h3>
                        </div>
                        <Table
                            classNames="border-b "
                            headers={tableHeaders}
                            data={transactions}
                            bgColor="#F0F4F8"
                            className="text-[#121212]"
                        />
                    </div>
                </div>

            </div>
        </DashboardLayout>
    );
};

export default OverView;
