import { StatCard } from "../../component/dashboard/StatCard";
import DashboardLayout from "../../DashboardLayout/DashboardLayout";
import Users from "../../assets/Users";
import CardYellow from "../../assets/cardYellow";
import Group from "../../assets/Group";
import filterIcon from "../../assets/FilterIcon.png";
import Calendar from "../../assets/CalendarIcon.png";
import Dropdown from "../../assets/Dropdown";
import { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import type { FilterStatus } from "../../component/Filter/FilterTabs";
import FilterTabs from "../../component/Filter/FilterTabs";
import { Button } from "../../component/ui/button";
import {
    PlusCircle,
    SearchIcon,
    Settings,
    Store,
    UsersRound,
    Wallet,
    Eye,
    Ban,
    CheckCircle,
    Clock,
    Lock,
    Unlock,
    ThumbsUp,
    ThumbsDown,
    AlertTriangle,
    Building2,
    RefreshCw
} from "lucide-react";
import type { Column, RowAction } from "../../component/Table/Tabled";
import Tabled from "../../component/Table/Tabled";
import type { Business, BusinessStatus } from "../../types/business.types";
import { Input } from "../../component/ui/input";

import { formatCurrencies } from "../../utlils/formateDate";
import { useBusiness } from "../../lib/hooks/useBusiness";
import { ActionReasonModal, type ActionType } from "../../component/Modals/ActionReasonModal";



// Empty State Component
const EmptyState = ({
    onRefresh,
    onClearFilter,
    hasActiveFilters
}: {
    onRefresh: () => void;
    onClearFilter?: () => void;
    hasActiveFilters?: boolean;
}) => (
    <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="w-24 h-24 bg-[#F0F4F8] rounded-full flex items-center justify-center mb-4">
            <Building2 className="w-12 h-12 text-[#008ACB] opacity-50" />
        </div>
        <h3 className="text-xl font-semibold text-[#121212] mb-2">
            {hasActiveFilters ? "No matching businesses found" : "No businesses yet"}
        </h3>
        <p className="text-[#666666] text-center max-w-md mb-6">
            {hasActiveFilters
                ? "Try adjusting your filters or search term to find what you're looking for."
                : "Get started by adding your first business to the platform."}
        </p>
        <div className="flex gap-3">
            {hasActiveFilters && onClearFilter && (
                <Button
                    variant="outline"
                    onClick={onClearFilter}
                    className="h-11 px-6 border-[#E3E3E3]"
                >
                    Clear Filters
                </Button>
            )}
            <Button
                onClick={onRefresh}
                className="h-11 px-6 bg-[#008ACB] text-white hover:bg-[#0070a3]"
            >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
            </Button>
        </div>
    </div>
);

// Loading Skeleton
const TableSkeleton = () => (
    <div className="w-full">
        {/* Header Skeleton */}
        <div className="bg-[#F0F4F8] p-4 rounded-t-[10px]">
            <div className="grid grid-cols-7 gap-4">
                {[...Array(7)].map((_, i) => (
                    <div key={i} className="h-4 bg-gray-200 rounded animate-pulse"></div>
                ))}
            </div>
        </div>

        {/* Rows Skeleton */}
        {[...Array(5)].map((_, rowIndex) => (
            <div key={rowIndex} className="p-4 border-b border-[#F0F4F8]">
                <div className="grid grid-cols-7 gap-4">
                    {[...Array(7)].map((_, colIndex) => (
                        <div key={colIndex} className="h-4 bg-gray-100 rounded animate-pulse"></div>
                    ))}
                </div>
            </div>
        ))}
    </div>
);

const CommunityPage = () => {
    const navigate = useNavigate();
    const [filter, setFilter] = useState<FilterStatus>("All");
    const [selectedBusinessId, setSelectedBusinessId] = useState<string | null>(null);
    const [isActionModalOpen, setIsActionModalOpen] = useState(false);
    const [modalAction, setModalAction] = useState<ActionType>("Suspend");


    const [searchTerm, setSearchTerm] = useState("");

    const [debouncedSearch, setDebouncedSearch] = useState("");

    const {
        businesses,
        loading,
        totalCount,
        statusCounts,
        fetchBusinesses,
        setFilters,
        suspendBusiness,
        declineBusiness,
        approveBusiness,
        blockBusiness,
        unblockBusiness,
        resetFilters,
        // deleteBusiness,
    } = useBusiness();




    // Fetch businesses on mount
    useEffect(() => {
        fetchBusinesses();
    }, [fetchBusinesses]);

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchTerm);
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm]);

    // Apply filters when debounced search changes
    useEffect(() => {
        setFilters({ search: debouncedSearch });
    }, [debouncedSearch, setFilters]);


    // Clear all filters
    const handleClearFilters = () => {
        setSearchTerm("");
        setFilter("All");
        resetFilters();
    };


    // Check if any filters are active
    const hasActiveFilters = filter !== "All" || searchTerm.length > 0;

    const handleStatusChange = (businessId: string, newStatus: string) => {
        updateBusinessStatus(businessId, newStatus);
    };

    // Define status styles as a constant with proper typing
    const statusStyles: Record<BusinessStatus, string> = {
        Active: "bg-[#2ECC71] text-white",
        Limited: "bg-[#F39C12] text-white",
        Suspended: "bg-[#E74C3C] text-white",
        Pending: "bg-[#3498DB] text-white",
    };

    // Define row actions with proper typing - all labels are strings
    const rowActions: RowAction<Business>[] = [
        // Block/Unblock actions (separate)
        {
            label: "Block",
            onClick: (row: Business) => {
                blockBusiness(row.id);
            },
            icon: <Lock color="#E74C3C" className="w-[20px] h-[20px]" />
        },
        {
            label: "Unblock",
            onClick: (row: Business) => {
                unblockBusiness(row.id);
            },
            icon: <Unlock color="#2ECC71" className="w-[20px] h-[20px]" />
        },

        // Suspend action
        {
            label: "Suspend",
            onClick: (row: Business) => {
                setSelectedBusinessId(row.id);
                setModalAction("Suspend");
                setIsActionModalOpen(true);
            },
            icon: <AlertTriangle color="#E74C3C" className="w-[20px] h-[20px]" />
        },


        // Approve/Decline actions
        {
            label: "Approve",
            onClick: (row: Business) => {
                approveBusiness(row.id);
            },
            icon: <ThumbsUp color="#2ECC71" className="w-[20px] h-[20px]" />
        },
        {
            label: "Decline",
            onClick: (row: Business) => {
                setSelectedBusinessId(row.id);
                setModalAction("Decline");
                setIsActionModalOpen(true);
            },
            icon: <ThumbsDown color="#E74C3C" className="w-[20px] h-[20px]" />
        },

        // View Details
        {
            label: "View Details",
            onClick: (row: Business) => {
                navigate(`/business-page/${row.id}`);
            },
            icon: <Eye color="#212121" className="w-[20px] h-[20px]" />
        }

    ];


    const columns: Column<Business>[] = [
        {
            key: "storeCode",
            header: "Store Code",
            render: (row: Business) => <span className="font-bold text-[#121212]">#{row.storeCode}</span>
        },
        {
            key: "businessName",
            header: "Business Name",
            render: (row: Business) => (
                <div className="flex items-center gap-2">
                    {row.logo && (
                        <img
                            src={row.logo}
                            alt={row.businessName}
                            className="w-8 h-8 rounded-full object-cover"
                        />
                    )}
                    <span className="font-medium text-[#121212]">{row.businessName}</span>
                </div>
            )
        },
        {
            key: "businessType",
            header: "Type",
            render: (row: Business) => (
                <span className={row.businessType === "Registered" ? "text-[#3498DB]" : "text-[#F39C12]"}>
                    {row.businessType}
                </span>
            )
        },
        {
            key: "category",
            header: "Category",
            render: (row: Business) => <span>{row.category}</span>
        },
        {
            key: "ownerId",
            header: "Owner ID",
            render: (row: Business) => <span>#{row.ownerId}</span>
        },
        {
            key: "balance",
            header: "Wallet Balance",
            render: (row: Business) => (
                <span className="font-medium text-[#121212]">
                    {formatCurrencies(row.balance)}
                </span>
            )
        },
        {
            key: "status",
            header: "Status",
            render: (row: Business) => {
                const status = row.status as BusinessStatus;
                return (
                    <div
                        className={`w-[112px] h-[30px] flex items-center justify-center rounded-[15px] text-[12px] font-medium
              ${statusStyles[status] || "bg-gray-500 text-white"}`}
                    >
                        {row.status}
                    </div>
                );
            },
        },
    ];

    const filteredBusinesses = useMemo(() => {
        if (filter === "All") return businesses;
        return businesses.filter(
            (item) => item.status === filter
        );
    }, [businesses, filter]);

    // Calculate percentages safely
    const activePercentage = totalCount > 0 ? ((statusCounts.Active / totalCount) * 100).toFixed(1) : "0";
    const limitedPercentage = totalCount > 0 ? ((statusCounts.Limited / totalCount) * 100).toFixed(1) : "0";
    const suspendedPercentage = totalCount > 0 ? ((statusCounts.Suspended / totalCount) * 100).toFixed(1) : "0";

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-6 p-4 md:p-6 bg-[#F9FAFB] min-h-screen">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h1 className="text-[28px] md:text-[30px] font-bold text-[#121212]">
                        Businesses
                    </h1>

                    {/* <div className="flex items-center gap-3">
                         <button className="flex h-[54px] items-center gap-2 px-4 border border-[#E3E3E3] rounded-[15px] bg-white hover:bg-gray-50 transition-colors">
                            <img src={filterIcon} alt="" className="w-5 h-5" />
                            <span className="text-[#008ACB] text-[15px] font-medium">Filter</span>
                        </button>

                         <button className="flex h-[54px] items-center gap-3 px-4 border border-[#E3E3E3] rounded-[15px] bg-white hover:bg-gray-50 transition-colors">
                            <img src={Calendar} alt="" className="w-5 h-5" />
                            <div className="flex flex-col items-start leading-tight">
                                <span className="text-[#121212] opacity-50 text-[10px]">Date</span>
                                <span className="text-[#121212] text-[13px] font-medium">
                                    01 Jan - 31 Jan 2026
                                </span>
                            </div>
                            <Dropdown />
                        </button>
                    </div> */}
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    <StatCard
                        title="Total Businesses"
                        value={totalCount.toString()}
                        change="+12"
                        isPositive={true}
                        icon={<Store />}
                        className="text-[#008ACB]"
                        classes="bg-[#F0F4F8] border-0"
                    />
                    <StatCard
                        title="Active"
                        value={statusCounts.Active.toString()}
                        change={`${activePercentage}%`}
                        isPositive={true}
                        icon={<CheckCircle />}
                        className="text-[#2ECC71]"
                        classes="bg-[#F0F4F8] border-0"
                    />
                    <StatCard
                        title="Limited"
                        value={statusCounts.Limited.toString()}
                        change={`${limitedPercentage}%`}
                        isPositive={false}
                        icon={<Clock />}
                        className="text-[#F39C12]"
                        classes="bg-[#F0F4F8] border-0"
                    />
                    <StatCard
                        title="Suspended"
                        value={statusCounts.Suspended.toString()}
                        change={`${suspendedPercentage}%`}
                        isPositive={false}
                        icon={<Ban />}
                        className="text-[#E74C3C]"
                        classes="bg-[#F0F4F8] border-0"
                    />
                </div>

                {/* Filter and Action Buttons */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mt-2">
                    <FilterTabs value={filter} onChange={setFilter} />

                    <div className="flex gap-3 w-full md:w-auto">
                        <div className="relative flex-1 md:flex-initial">
                            <Input
                                type="text"
                                placeholder="Search businesses..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="h-[48px] pl-10 pr-4 rounded-[12px] border border-[#E3E3E3] w-full md:w-[300px]"
                            />
                            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        </div>

                    </div>
                </div>

                {/* Table Section */}
                <div className="">
                    {loading ? (
                        <TableSkeleton />
                    ) : filteredBusinesses.length === 0 ? (
                        <EmptyState
                            onRefresh={() => fetchBusinesses()}
                            onClearFilter={handleClearFilters}
                            hasActiveFilters={hasActiveFilters}
                        />
                    ) : (
                        <Tabled<Business>
                            data={filteredBusinesses}
                            columns={columns}
                            rowActions={rowActions}
                            bgColor="#fff"
                            classes="w-full"

                            headerClassName=" bg-[#F0F4F8] text-[#008ACB] rounded-t-[10px]"
                            rowClassName="hover:bg-gray-50 transition-colors border-b border-[#F0F4F8] last:border-0"
                        />
                    )}
                </div>

                {/* Pagination Info - Only show when there's data */}
                {!loading && filteredBusinesses.length > 0 && (
                    <div className="flex justify-between items-center text-sm text-gray-600">
                        <span>Showing {filteredBusinesses.length} of {totalCount} businesses</span>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm">Previous</Button>
                            <Button variant="outline" size="sm">Next</Button>
                        </div>
                    </div>
                )}
            </div>

            <ActionReasonModal
                isOpen={isActionModalOpen}
                onClose={() => {
                    setIsActionModalOpen(false);
                    setSelectedBusinessId(null);
                }}
                onConfirm={async (reason) => {
                    if (selectedBusinessId) {
                        if (modalAction === "Suspend") {
                            await suspendBusiness(selectedBusinessId, reason);
                        } else {
                            await declineBusiness(selectedBusinessId, reason);
                        }
                        setIsActionModalOpen(false);
                        setSelectedBusinessId(null);
                    }
                }}
                actionType={modalAction}
                loading={loading}
            />

        </DashboardLayout>
    );
};


export default CommunityPage;