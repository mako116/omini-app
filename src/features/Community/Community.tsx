import { StatCard } from "../../component/dashboard/StatCard";
import DashboardLayout from "../../DashboardLayout/DashboardLayout";
import Users from "../../assets/Users";
import CardBox from "../../component/Card/CardBox";
import SolarSystem from "../../assets/solar_round-transfer-horizontal-linear";
import logo from "../../assets/Logo (1).png"
import CardYellow from "../../assets/cardYellow";
import Group from "../../assets/Group";
import Coin from "../../assets/coin";
import Table from "../../component/Table/Tables";
import filterIcon from "../../assets/FilterIcon.png";
// import Filter from "../../assets/Filter";
import Calendar from "../../assets/CalendarIcon.png";
import Dropdown from "../../assets/Dropdown";
import PageHeader from "../../component/dashboard/PageHeader";
import { useMemo, useState } from "react";
import type { FilterStatus } from "../../component/Filter/FilterTabs";
import FilterTabs from "../../component/Filter/FilterTabs";
import { Button } from "../../component/ui/button";
import { PlusCircle, Search, SearchIcon, Settings, Unlock, UnlockIcon, UnlockKeyholeIcon, UsersRound, Wallet } from "lucide-react";
import type { Column } from "../../component/Table/Tabled";
import Tabled from "../../component/Table/Tabled";

export type UserStatus = "Active" | "Inactive" | "Suspended";
export type TransactionStatus = "Sucessful" | "Pending" | "Cancelled";


export interface TransactionItem {
    name: string;
    type: string;
    amount: string;
    status: TransactionStatus;
    userStatus?: UserStatus;
    GroupID?: number;
    date?: string;
    transactionId?: string;
}


const CommunityPage = () => {

    const transactions: TransactionItem[] = [
        {
            GroupID: 101,
            name: "Seyi Perfume Store",
            type: "Withdrawal",
            amount: "₦12,700",
            status: "Sucessful",
            userStatus: "Active",
            date: "June 19, 2023",
        },
        {
            GroupID: 102,
            name: "John Electronics",
            type: "Transfer",
            amount: "₦5,000",
            status: "Pending",
            userStatus: "Inactive",
            date: "June 20, 2023",
        },
        {
            GroupID: 103,
            name: "Ada Fashion",
            type: "Refund",
            amount: "₦3,200",
            status: "Cancelled",
            userStatus: "Suspended",
            date: "June 21, 2023",
        },
    ];

    const rowActions = [
        {
            label: "Open Group",
            onClick: (row: TransactionItem) => {
                console.log("View", row);
            },
            icon: <UnlockKeyholeIcon color="#212121" className="w-[20px] h-[20px]" />
        },
        {
            label: "View Members",
            onClick: (row: TransactionItem) => {
                console.log("Edit", row);
            },
            icon: <UsersRound color="#212121" className="w-[20px] h-[20px]" />

        },
        {
            label: "View Finances",
            onClick: (row: TransactionItem) => {
                console.log("Suspend", row);
            },
            icon: <Wallet color="#212121" className="w-[20px] h-[20px]" />

        },
        {
            label: "Group Settings",
            onClick: (row: TransactionItem) => {
                console.log("Suspend", row);
            },
            icon: <Settings color="#212121" className="w-[20px] h-[20px]" />

        },
    ];


    const columns: Column<TransactionItem>[] = [
        {
            key: "groupID",
            header: "Group ID",
        },
        {
            key: "Group Name",
            header: "Group Name",
        },
        {
            key: "group type",
            header: "Group Type",
        },
        {
            key: "members",
            header: "Members",
        },
        {
            key: "admin",
            header: "Admin",
        },
        {
            key: "wallet",
            header: "Wallet Balance",
            className: "font-medium",
        },
        {
            key: "status",
            header: "Status",
            render: (row) => (
                <div
                    className={`w-[112px] h-[30px] flex items-center justify-center rounded-[15px] text-[12px] font-medium
                ${row.status === "Sucessful"
                            ? "bg-[#2ECC71] text-white"
                            : row.status === "Pending"
                                ? "bg-[#F39C12] text-white"
                                : "bg-[#E74C3C] text-white"
                        }`}
                >
                    {row.status}
                </div>
            ),
        },
        // {
        //     key: "date",
        //     header: "Date",
        // },
    ];


    const [filter, setFilter] = useState<FilterStatus>("All");

    const filteredTransactions = useMemo(() => {
        if (filter === "All") return transactions;
        return transactions.filter(
            (item) => item.userStatus === filter
        );
    }, [filter]);

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-6 h-screen">
                {/* Stats Section */}
                <PageHeader classH3="text-[25px] text-[#000000] md:text-[40px]" title="Community">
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

                <div className="flex flex-col">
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

                        <div className="flex justify-between mt-4">
                            <FilterTabs value={filter} onChange={setFilter} />

                            <div className="flex gap-3">
                                <Button className="bg-[#F0F4F8] text-[#008ACB]">
                                    <PlusCircle />
                                    Add
                                </Button>
                                <Button className="bg-[#F0F4F8] text-[#008ACB]">
                                    <SearchIcon />

                                </Button>
                            </div>
                        </div>

                        {/* Table */}
                        <div className="mt-5 mr-5 w-full rounded-[10px] bg-[#fff] ">

                            <Tabled<TransactionItem>
                                data={filteredTransactions}
                                columns={columns}
                                rowActions={rowActions}
                                bgColor="#fff"
                                classes="h-[500px]"
                                headerClassName="bg-[#F0F4F8] px-4"
                                rowClassName="px-4"
                            />

                        </div>

                    </div>

                </div>



            </div>
        </DashboardLayout>
    );
};

export default CommunityPage;
