// hooks/useBusiness.ts

import { useMemo } from "react";
import { useBusinessStore } from "./businessStore";
import type { Business, BusinessStatus } from "../../types/business.types";
// import { useBusinessStore } from "../store/businessStore";
// import type { Business, BusinessStatus } from "../types/business.types";

export const useBusiness = () => {
    const {
        businesses,
        loading,
        totalCount,
        currentPage,
        pageSize,
        filters,
        selectedBusiness,
        fetchBusinesses,
        fetchBusinessById,
        updateBusinessStatus,
        suspendBusiness,
        declineBusiness,
        approveBusiness,
        blockBusiness,
        unblockBusiness,
        deleteBusiness,
        setFilters,
        clearSelectedBusiness,
        resetFilters,
    } = useBusinessStore();



    // Get status counts
    const statusCounts = useMemo(() => {
        const counts: Record<BusinessStatus, number> = {
            Active: 0,
            Limited: 0,
            Suspended: 0,
            Pending: 0,
        };

        businesses.forEach((business) => {
            const status = business.status as BusinessStatus;
            if (status in counts) {
                counts[status]++;
            }
        });

        return counts;
    }, [businesses]);

    // Filter businesses by status
    const getBusinessesByStatus = (status: BusinessStatus): Business[] => {
        return businesses.filter((business) => business.status === status);
    };

    // Search businesses by name or email
    const searchBusinesses = (searchTerm: string): Business[] => {
        if (!searchTerm.trim()) return businesses;

        const term = searchTerm.toLowerCase();
        return businesses.filter(
            (business) =>
                business.businessName.toLowerCase().includes(term) ||
                business.businessEmail.toLowerCase().includes(term) ||
                business.storeCode.toLowerCase().includes(term)
        );
    };

    // Get businesses with low balance
    const getLowBalanceBusinesses = (threshold: number = 1000): Business[] => {
        return businesses.filter((business) => business.balance < threshold);
    };

    return {
        // State
        businesses,
        loading,
        totalCount,
        currentPage,
        pageSize,
        filters,
        selectedBusiness,
        statusCounts,

        // Actions
        fetchBusinesses,
        fetchBusinessById,
        updateBusinessStatus,
        suspendBusiness,
        declineBusiness,
        approveBusiness,
        blockBusiness,
        unblockBusiness,
        deleteBusiness,
        setFilters,
        clearSelectedBusiness,
        resetFilters,



        // Helper functions
        getBusinessesByStatus,
        searchBusinesses,
        getLowBalanceBusinesses,
    };
};