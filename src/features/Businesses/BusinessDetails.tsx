import { useEffect, useState } from "react";


import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "../../DashboardLayout/DashboardLayout";
import { useBusiness } from "../../lib/hooks/useBusiness";
import { Button } from "../../component/ui/button";
import {
    Settings,
    Ban,
    ArrowLeft,
    Info,
    Building2,
    Calendar,
    User,
    Phone,
    MapPin,
    Clock,
    Globe,
    AlertCircle,
    Lock,
    Unlock,
    ThumbsUp,
    ThumbsDown
} from "lucide-react";




import Tabled from "../../component/Table/Tabled";
import { formatCurrencies, formatDates } from "../../utlils/formateDate";
import type { Column } from "../../component/Table/Tabled";
import type { OperatingTime } from "../../types/business.types";

import { ActionReasonModal, type ActionType } from "../../component/Modals/ActionReasonModal";


const BusinessDetails = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [isActionModalOpen, setIsActionModalOpen] = useState(false);
    const [modalAction, setModalAction] = useState<ActionType>("Suspend");
    const {
        selectedBusiness,
        loading,
        fetchBusinessById,
        clearSelectedBusiness,
        suspendBusiness,
        declineBusiness,
        approveBusiness,
        blockBusiness,
        unblockBusiness
    } = useBusiness();


    useEffect(() => {
        if (id) {
            fetchBusinessById(id);
        }
        return () => clearSelectedBusiness();
    }, [id, fetchBusinessById, clearSelectedBusiness]);

    const handleActionConfirm = async (reason: string) => {
        if (id) {
            if (modalAction === "Suspend") {
                await suspendBusiness(id, reason);
            } else {
                await declineBusiness(id, reason);
            }
            setIsActionModalOpen(false);
        }
    };


    if (loading && !selectedBusiness) {
        return (
            <DashboardLayout>
                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#008ACB]"></div>
                </div>
            </DashboardLayout>
        );
    }

    if (!selectedBusiness) {
        return (
            <DashboardLayout>
                <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                    <AlertCircle className="w-16 h-16 text-gray-300" />
                    <h2 className="text-xl font-semibold text-gray-600">Business not found</h2>
                    <Button onClick={() => navigate("/business-page")}>Go Back</Button>
                </div>
            </DashboardLayout>
        );
    }

    const operatingTimeColumns: Column<OperatingTime>[] = [
        {
            key: "dayOfWeek",
            header: "Day",
            render: (row) => <span className="font-medium text-[#121212]">{row.dayOfWeek}</span>
        },
        {
            key: "openTime",
            header: "Open Time",
            render: (row) => <span className="text-[#666666]">{row.openTime}</span>
        },
        {
            key: "closeTime",
            header: "Close Time",
            render: (row) => <span className="text-[#666666]">{row.closeTime}</span>
        }
    ];

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-8 p-4 md:p-8 bg-[#F9FAFB] min-h-screen">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate("/business-page")}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <ArrowLeft className="w-6 h-6 text-gray-600" />
                        </button>
                        <h1 className="text-[28px] md:text-[36px] font-bold text-[#121212]">Business Details</h1>
                    </div>

                    <div className="flex items-center gap-3">
                        {selectedBusiness.status === "Pending" && (
                            <>
                                <Button
                                    onClick={() => approveBusiness(selectedBusiness.id)}
                                    className="h-[48px] px-6 bg-[#2ECC71] text-white border-0 hover:bg-[#27ae60] rounded-[10px] flex items-center gap-2"
                                >
                                    <ThumbsUp className="w-5 h-5" />
                                    <span className="font-medium">Approve</span>
                                </Button>
                                <Button
                                    onClick={() => {
                                        setModalAction("Decline");
                                        setIsActionModalOpen(true);
                                    }}
                                    className="h-[48px] px-6 bg-[#E74C3C] text-white border-0 hover:bg-[#c0392b] rounded-[10px] flex items-center gap-2"
                                >
                                    <ThumbsDown className="w-5 h-5" />
                                    <span className="font-medium">Decline</span>
                                </Button>
                            </>
                        )}

                        {selectedBusiness.status === "Active" && (
                            <>
                                <Button
                                    onClick={() => blockBusiness(selectedBusiness.id)}
                                    className="h-[48px] px-6 bg-[#E74C3C] text-white border-0 hover:bg-[#c0392b] rounded-[10px] flex items-center gap-2"
                                >
                                    <Lock className="w-5 h-5" />
                                    <span className="font-medium">Block</span>
                                </Button>
                                <Button
                                    onClick={() => {
                                        setModalAction("Suspend");
                                        setIsActionModalOpen(true);
                                    }}
                                    className="h-[48px] px-6 bg-[#F39C12] text-white border-0 hover:bg-[#e69310] rounded-[10px] flex items-center gap-2"
                                >
                                    <Ban className="w-5 h-5" />
                                    <span className="font-medium">Suspend</span>
                                </Button>
                            </>
                        )}

                        {selectedBusiness.status === "Suspended" && (
                            <Button
                                onClick={() => unblockBusiness(selectedBusiness.id)}
                                className="h-[48px] px-6 bg-[#2ECC71] text-white border-0 hover:bg-[#27ae60] rounded-[10px] flex items-center gap-2"
                            >
                                <Unlock className="w-5 h-5" />
                                <span className="font-medium">Unblock</span>
                            </Button>
                        )}

                        <Button className="h-[48px] px-6 bg-[#008ACB] text-white hover:bg-[#0070a3] rounded-[10px] flex items-center gap-2">
                            <Settings className="w-5 h-5" />
                            <span className="font-medium">Settings</span>
                        </Button>
                    </div>

                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Left Column - Business Info */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        <div className="bg-white rounded-[20px] shadow-sm border border-[#E3E3E3] p-6">
                            <div className="flex items-center gap-2 text-[#008ACB] mb-6 text-sm font-medium">
                                <Info className="w-4 h-4" />
                                <span>Business Information</span>
                            </div>

                            <div className="flex flex-col items-center text-center">
                                <div className="w-32 h-32 rounded-[20px] overflow-hidden mb-4 border border-gray-100 bg-gray-50 flex items-center justify-center">
                                    {selectedBusiness.logo ? (
                                        <img
                                            src={selectedBusiness.logo}
                                            alt={selectedBusiness.businessName}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <Building2 className="w-16 h-16 text-gray-300" />
                                    )}
                                </div>
                                <h2 className="text-xl font-bold text-[#121212] mb-1">{selectedBusiness.businessName}</h2>
                                <span className={`text-xs font-semibold px-3 py-1 rounded-full mb-6 ${selectedBusiness.status === "Active" ? "bg-[#E8F8F0] text-[#2ECC71]" : "bg-[#FFF4E5] text-[#F39C12]"
                                    }`}>
                                    {selectedBusiness.status}
                                </span>

                                <div className="w-full space-y-4 text-left">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-[#F0F4F8] flex items-center justify-center">
                                            <User className="w-5 h-5 text-[#008ACB]" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-gray-400">Created By:</p>
                                            <p className="text-sm font-medium text-[#121212]">Owner ID: #{selectedBusiness.ownerId}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-[#F0F4F8] flex items-center justify-center">
                                            <Calendar className="w-5 h-5 text-[#008ACB]" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-gray-400">Date Joined:</p>
                                            <p className="text-sm font-medium text-[#121212]">{formatDates(selectedBusiness.updatedAt)}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Location Details Card */}
                        <div className="bg-white rounded-[20px] shadow-sm border border-[#E3E3E3] p-6">
                            <h3 className="text-sm font-semibold text-[#121212] mb-4">Location & Contact</h3>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-[#008ACB] shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-xs text-gray-400">Address</p>
                                        <p className="text-sm text-[#121212]">{selectedBusiness.address || "N/A"}, {selectedBusiness.city}, {selectedBusiness.state}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Phone className="w-5 h-5 text-[#008ACB] shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-xs text-gray-400">Phone</p>
                                        <p className="text-sm text-[#121212]">{selectedBusiness.businessPhone}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Globe className="w-5 h-5 text-[#008ACB] shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-xs text-gray-400">Email</p>
                                        <p className="text-sm text-[#121212]">{selectedBusiness.businessEmail}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Stats & Description */}
                    <div className="lg:col-span-8 flex flex-col gap-6">
                        <div className="bg-white rounded-[20px] shadow-sm border border-[#E3E3E3] overflow-hidden">
                            <div className="p-4 border-b border-[#E3E3E3] bg-gray-50/50">
                                <h3 className="text-sm font-semibold text-[#008ACB]">Business Statistics</h3>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 border-b border-[#E3E3E3]">
                                <div className="p-6">
                                    <p className="text-xs text-blue-500 mb-1">Balance</p>
                                    <p className="text-xl font-bold text-[#121212]">{formatCurrencies(selectedBusiness.balance)}</p>
                                </div>
                                <div className="p-6">
                                    <p className="text-xs text-blue-500 mb-1">Type</p>
                                    <p className="text-xl font-bold text-[#121212]">{selectedBusiness.businessType}</p>
                                </div>
                                <div className="p-6">
                                    <p className="text-xs text-blue-500 mb-1">Category</p>
                                    <p className="text-xl font-bold text-[#008ACB]">{selectedBusiness.category}</p>
                                </div>
                                <div className="p-6">
                                    <p className="text-xs text-blue-500 mb-1">Store Code</p>
                                    <p className="text-xl font-bold text-[#121212]">{selectedBusiness.storeCode}</p>
                                </div>
                            </div>

                            <div className="p-6">
                                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Description</h4>
                                <p className="text-sm text-[#666666] leading-relaxed">
                                    {selectedBusiness.description || "No description provided for this business."}
                                </p>
                            </div>
                        </div>

                        {/* Operating Hours Table */}
                        <div className="bg-white rounded-[20px] shadow-sm border border-[#E3E3E3] p-2">
                            <div className="px-4 py-3 flex items-center gap-2">
                                <Clock className="w-5 h-5 text-[#008ACB]" />
                                <h3 className="font-semibold text-[#121212]">Operating Hours</h3>
                            </div>
                            <Tabled<OperatingTime>
                                data={selectedBusiness.operatingTimes}
                                columns={operatingTimeColumns}
                                bgColor="#fff"
                                classes="w-full"
                                headerClassName="bg-[#F0F4F8] text-[#008ACB] rounded-t-[10px]"
                                rowClassName="hover:bg-gray-50 transition-colors border-b border-[#F0F4F8] last:border-0"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <ActionReasonModal
                isOpen={isActionModalOpen}
                onClose={() => setIsActionModalOpen(false)}
                onConfirm={handleActionConfirm}
                actionType={modalAction}
                loading={loading}
            />

        </DashboardLayout>
    );
};

export default BusinessDetails;

