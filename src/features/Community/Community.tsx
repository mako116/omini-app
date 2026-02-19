import { StatCard } from "../../component/dashboard/StatCard";
import DashboardLayout from "../../DashboardLayout/DashboardLayout";
import Users from "../../assets/Users";
import CardYellow from "../../assets/cardYellow";
import Group from "../../assets/Group";
import filterIcon from "../../assets/FilterIcon.png";
import Calendar from "../../assets/CalendarIcon.png";
import Dropdown from "../../assets/Dropdown";
import { useMemo, useState } from "react";
import type { FilterStatus } from "../../component/Filter/FilterTabs";
import FilterTabs from "../../component/Filter/FilterTabs";
import { Button } from "../../component/ui/button";
import { PlusCircle, SearchIcon, Settings, UnlockKeyholeIcon, UsersRound, Wallet } from "lucide-react";
import type { Column } from "../../component/Table/Tabled";
import Tabled from "../../component/Table/Tabled";

export type UserStatus = "Active" | "Inactive" | "Suspended";
export type GroupType = "Private" | "Open";


export interface TransactionItem {
    groupID: string;
    groupName: string;
    groupType: GroupType;
    members: number;
    admin: number;
    walletBalance: string;
    status: UserStatus;
}


const CommunityPage = () => {
    const [filter, setFilter] = useState<FilterStatus>("All");

    const transactions: TransactionItem[] = [

        {
            groupID: "465524",
            groupName: "Anna's VIP Group",
            groupType: "Private",
            members: 2345,
            admin: 5,
            walletBalance: "₦ 2345.00",
            status: "Active",
        },
        {
            groupID: "465524",
            groupName: "Anna's VIP Group",
            groupType: "Private",
            members: 2345,
            admin: 5,
            walletBalance: "₦ 2345.00",
            status: "Inactive",
        },
        {
            groupID: "465524",
            groupName: "Anna's VIP Group",
            groupType: "Open",
            members: 2345,
            admin: 5,
            walletBalance: "₦ 2345.00",
            status: "Active",
        },
        {
            groupID: "465524",
            groupName: "Anna's VIP Group",
            groupType: "Private",
            members: 2345,
            admin: 5,
            walletBalance: "₦ 2345.00",
            status: "Suspended",
        },
        {
            groupID: "465524",
            groupName: "Anna's VIP Group",
            groupType: "Open",
            members: 2345,
            admin: 5,
            walletBalance: "₦ 2345.00",
            status: "Active",
        },
        {
            groupID: "465524",
            groupName: "Anna's VIP Group",
            groupType: "Open",
            members: 2345,
            admin: 5,
            walletBalance: "₦ 2345.00",
            status: "Inactive",
        },
        {
            groupID: "465524",
            groupName: "Anna's VIP Group",
            groupType: "Private",
            members: 2345,
            admin: 5,
            walletBalance: "₦ 2345.00",
            status: "Active",
        },
        {
            groupID: "465524",
            groupName: "Anna's VIP Group",
            groupType: "Open",
            members: 2345,
            admin: 5,
            walletBalance: "₦ 2345.00",
            status: "Suspended",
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
            header: "GroupID",
            render: (row) => <span className="font-bold text-[#121212]">#{row.groupID}</span>
        },
        {
            key: "groupName",
            header: "Group Name",
            render: (row) => <span className="font-medium text-[#121212]">{row.groupName}</span>
        },
        {
            key: "groupType",
            header: "Group Type",
            render: (row) => (
                <span className={row.groupType === "Private" ? "text-[#3498DB]" : "text-[#F39C12]"}>
                    {row.groupType}
                </span>
            )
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
            key: "walletBalance",
            header: "Wallet Balance",
            render: (row) => <span className="font-medium text-[#121212]">{row.walletBalance}</span>
        },
        {
            key: "status",
            header: "Status",
            render: (row) => (
                <div
                    className={`w-[112px] h-[30px] flex items-center justify-center rounded-[15px] text-[12px] font-medium
                ${row.status === "Active"
                            ? "bg-[#2ECC71] text-white"
                            : row.status === "Inactive"
                                ? "bg-[#E74C3C] text-white"
                                : "bg-[#F39C12] text-white"
                        }`}
                >
                    {row.status}
                </div>
            ),
        },
    ];



    const filteredTransactions = useMemo(() => {
        if (filter === "All") return transactions;
        return transactions.filter(
            (item) => item.status === filter
        );
    }, [filter]);

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-6 p-4 md:p-6 bg-[#F9FAFB] min-h-screen">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h1 className="text-[28px] md:text-[36px] font-bold text-[#121212]">Community</h1>

                    <div className="flex items-center gap-3">
                        {/* Filter Button */}
                        <button className="flex h-[54px] items-center gap-2 px-4 border border-[#E3E3E3] rounded-[15px] bg-white hover:bg-gray-50 transition-colors">
                            <img src={filterIcon} alt="" className="w-5 h-5" />
                            <span className="text-[#008ACB] text-[15px] font-medium" style={{ fontFamily: "SPMedium" }}>Filter</span>
                        </button>

                        {/* Date Button */}
                        <button className="flex h-[54px] items-center gap-3 px-4 border border-[#E3E3E3] rounded-[15px] bg-white hover:bg-gray-50 transition-colors">
                            <img src={Calendar} alt="" className="w-5 h-5" />
                            <div className="flex flex-col items-start leading-tight">
                                <span className="text-[#121212] opacity-50 text-[10px]" style={{ fontFamily: "poppinsNorm" }}>Date</span>
                                <span className="text-[#121212] text-[13px] font-medium" style={{ fontFamily: "poppinsNorm" }}>01 Jan - 31 Jan 2026</span>
                            </div>
                            <Dropdown />
                        </button>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    <StatCard
                        title="Total Users"
                        value="14,7 M"
                        change="32%"
                        isPositive={true}
                        icon={<Users />}
                        className="text-[#008ACB]"
                        classes="bg-[#F0F4F8] border-0"
                    />
                    <StatCard
                        title="Total Transactions"
                        value="₦ 1.234.10"
                        change="32%"
                        isPositive={false}
                        icon={<Group />}
                        className="text-[#876AFE]"
                        classes="bg-[#F0F4F8] border-0"
                    />
                    <StatCard
                        title="Total Stores"
                        value="3.442"
                        change="32%"
                        isPositive={true}
                        icon={<CardYellow />}
                        className="text-[#FFBC02]"
                        classes="bg-[#F0F4F8] border-0"
                    />
                    <StatCard
                        title="Total Stores"
                        value="3.442"
                        change="32%"
                        isPositive={true}
                        icon={<CardYellow />}
                        className="text-[#FFBC02]"
                        classes="bg-[#F0F4F8] border-0"
                    />
                </div>

                {/* Filter and Action Buttons */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mt-2">
                    <FilterTabs value={filter} onChange={setFilter} />

                    <div className="flex gap-3">
                        <Button className="h-[48px] px-6 bg-[#F0F4F8] text-[#008ACB] border-0 hover:bg-[#E5E9ED] rounded-[12px] flex items-center gap-2">
                            <PlusCircle className="w-5 h-5" />
                            <span className="font-medium">Add</span>
                        </Button>
                        <Button className="w-[48px] h-[48px] p-0 bg-[#F0F4F8] text-[#008ACB] border-0 hover:bg-[#E5E9ED] rounded-[12px] flex items-center justify-center">
                            <SearchIcon className="w-5 h-5" />
                        </Button>
                    </div>
                </div>

                {/* Table Section */}
                <div className="bg-white rounded-[20px] shadow-sm overflow-hidden p-2">
                    <Tabled<TransactionItem>
                        data={filteredTransactions}
                        columns={columns}
                        rowActions={rowActions}
                        bgColor="#fff"
                        classes="w-full"
                        headerClassName="bg-[#F0F4F8] text-[#008ACB] rounded-t-[10px]"
                        rowClassName="hover:bg-gray-50 transition-colors border-b border-[#F0F4F8] last:border-0"
                    />
                </div>
            </div>
        </DashboardLayout>
    );
};

export default CommunityPage;

