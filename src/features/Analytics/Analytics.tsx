import { StatCard } from "../../component/dashboard/StatCard";
import DashboardLayout from "../../DashboardLayout/DashboardLayout";
import Users from "../../assets/Users";
import CardBox from "../../component/Card/CardBox";
import SolarSystem from "../../assets/solar_round-transfer-horizontal-linear";
import logo from "../../assets/Logo (1).png"
import CardYellow from "../../assets/cardYellow";
import Group from "../../assets/Group";
import Coin from "../../assets/coin";
import type { TransactionItem } from "../../component/Table/Tables";
import Table from "../../component/Table/Tables";
import filterIcon from "../../assets/FilterIcon.png";
// import Filter from "../../assets/Filter";
import Calendar from "../../assets/CalendarIcon.png";
import Dropdown from "../../assets/Dropdown";
import PageHeader from "../../component/dashboard/PageHeader";
const AnalyticsPage = () => {


    const transactions: TransactionItem[] = [
        {
            name: "Seyi Perfume Store",
            type: "Withdrawal",
            amount: "₦12,700",
            status: "Sucessful",
            date: "June 19, 2023",
        },
        {
            name: "John Electronics",
            type: "Transfer",
            amount: "₦5,000",
            status: "Pending",
            date: "June 20, 2023",
        },
        {
            name: "Ada Fashion",
            type: "Refund",
            amount: "₦3,200",
            status: "Cancelled",
            date: "June 21, 2023",
        },
    ];

    const tableHeaders = [
        "Name",
        "Type",
        "Amount",
        "Status",
        "Date",
    ];

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-6 h-screen">
                {/* Stats Section */}
                <PageHeader classH3="text-[25px] text-[#000000] md:text-[40px]" title="Analytics">
                    {/* Filter Button */}
                    <button className="flex py-2 pl-2 pr-4 w-[117px] h-[54px] items-center gap-2 border border-[#F0F4F8] rounded-[15px]">
                        <div className="bg-[#F0F4F8] rounded-[15px] w-[48px] h-[48px] flex items-center">
                            <img
                                src={filterIcon}
                                alt=""
                                className="w-[30px] h-[30px] m-auto"
                            />
                        </div>
                        <span
                            style={{ fontFamily: "SPMedium" }}
                            className="text-[#008ACB] text-[15px] font-medium"
                        >
                            Filter
                        </span>
                    </button>

                    {/* Date Button */}
                    <button className="flex py-2 px-2 w-[228px] h-[60px] items-center gap-2 border border-[#F0F4F8] rounded-[15px]">
                        <div className="bg-[#F0F4F8] rounded-[15px] w-[48px] h-[48px] flex items-center">
                            <img
                                src={Calendar}
                                alt=""
                                className="w-[15px] md:w-[25px] h-[15px] md:h-[25px] m-auto"
                            />
                        </div>

                        <div className="flex flex-col items-start">
                            <span
                                style={{ fontFamily: "poppinsNorm" }}
                                className="text-[#000000] text-[8px] md:text-[10px]"
                            >
                                Date
                            </span>
                            <span
                                style={{ fontFamily: "poppinsNorm" }}
                                className="text-[#121212] text-[12px]"
                            >
                                01 Jan - 31 Jan 2026
                            </span>
                        </div>

                        <Dropdown />
                    </button>
                </PageHeader>

                <div className="flex justify-between">
                    <div className=" flex-1">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ">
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
                                title="Total Transactions"
                                value="150"
                                classes="bg-[#F0F4F8] border-0 rounded-[12px]"

                            />
                            <StatCard
                                className="text-[#FFBC02]"
                                icon={<CardYellow />}
                                title="Total Stores"
                                value="50"
                                classes="bg-[#F0F4F8] border-0 rounded-[12px]"

                            />
                        </div>

                        {/* Table */}
                        <div className="mt-5 mr-5 w-full rounded-[10px] bg-[#F0F4F8] p-[12px]">
                            <div className="flex justify-between">
                                <div className="flex items-center gap-2 border-b py-[10px] border-[#E3E3E3]">
                                    <span><Coin /></span>
                                    <h3
                                        style={{ fontFamily: 'SPMedium' }}
                                        className="text-[#121212] text-[13px] md:text-[16px] leading-[24px]">Recent Activity</h3>
                                </div>

                                <button className="flex py-2 pl-2 pr-4 w-[117px] h-[54px] items-center gap-2 border border-[#F0F4F8] bg-[#fff] rounded-[15px]">
                                    <div className="bg-[#F0F4F8] rounded-[15px] w-[48px] h-[48px] flex items-center ">
                                        <img src={filterIcon} alt="" className="w-[30px] h-[30px]  m-auto" />
                                    </div>
                                    <span style={{
                                        fontFamily: 'SPMedium'
                                    }}
                                        className="text-[#008ACB] text-[15px] font-medium">Filter</span>
                                </button>
                            </div>
                            <Table
                                classNames="border-b"
                                headers={tableHeaders}
                                data={transactions}
                                bgColor="#F0F4F8"
                                className="text-[#121212]"
                            />
                        </div>

                    </div>
                    {/* RIght side */}
                    <div className=" ml-5">
                        <CardBox
                            icon={<SolarSystem />}
                            title="Top Sellers"
                            icon2={logo}
                            title2="Seyi Perfume Store"
                            desc2="June 19 2023 at 16.42 "
                            status2="Paid"
                            value2={'₦12.7'}
                        />
                        <CardBox
                            icon={<SolarSystem />}
                            title="Top Communties"
                            icon2={logo}
                            title2="Seyi Perfume Store"
                            desc2="June 19 2023 at 16.42 "
                            status2="Paid"
                            value2={'₦12.7 '}
                            members={true}
                            clasessed="mt-4"

                        />

                    </div>
                </div>



            </div>
        </DashboardLayout>
    );
};

export default AnalyticsPage;
