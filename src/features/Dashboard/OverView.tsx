import { StatCard } from "../../component/dashboard/StatCard";
import DashboardLayout from "../../DashboardLayout/DashboardLayout";
import Users from "../../assets/Users";
import CardBox, { ScrollCard } from "../../component/Card/CardBox";
import SolarSystem from "../../assets/solar_round-transfer-horizontal-linear";
import AreaChart from "../../component/charts/AreaChart";
import logo from "../../assets/Logo (1).png"
import CardYellow from "../../assets/cardYellow";
import Group from "../../assets/Group";
import { Wallet, Wallet2, Wallet2Icon, WalletCards } from "lucide-react";
import WalletCard from "../../assets/walletCard";
const OverView = () => {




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
                    <div className=" w-[63%]">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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

                            <AreaChart series={chartSeries} height={350} />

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
                        />
                        <ScrollCard
                            icon={<WalletCard />}
                            title="Popular Business"
                            icon2={logo}
                            title2="Seyi Perfume Store"

                        />
                    </div>
                </div>


            </div>
        </DashboardLayout>
    );
};

export default OverView;
