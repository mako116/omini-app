// services/business.services.ts

import { format } from "date-fns";
import axiosAuth from "../../api/axiosConfig";
import type { BusinessesResponse, BusinessFilters } from "../../types/business.types";

// import { axiosAuth } from "../../api/axiosConfig";
// import type { BusinessesResponse, BusinessFilters } from "../types/business.types";

export const businessService = {
    getBusinesses: async (filters?: BusinessFilters): Promise<BusinessesResponse> => {
        const params = new URLSearchParams();

        if (filters?.pageNumber) params.append('pageNumber', filters.pageNumber.toString());
        if (filters?.pageSize) params.append('pageSize', filters.pageSize.toString());
        if (filters?.search !== undefined) params.append('search', filters.search);

        if (filters?.businessType) params.append('businessType', filters.businessType);
        if (filters?.businessCategory) params.append('businessCategory', filters.businessCategory);
        if (filters?.collection) params.append('collection', filters.collection);
        if (filters?.location) params.append('location', filters.location);

        // Add date filters if they exist
        if (filters?.startDate) {
            params.append('startDate', format(new Date(filters.startDate), 'yyyy-MM-dd'));
        }
        if (filters?.endDate) {
            params.append('endDate', format(new Date(filters.endDate), 'yyyy-MM-dd'));
        }

        const queryString = params.toString();
        const url = `/api/admin/business${queryString ? `?${queryString}` : ''}`;

        const response = await axiosAuth.get<BusinessesResponse>(url);
        return response.data;
    },

    getBusinessById: async (id: string): Promise<BusinessesResponse> => {
        const response = await axiosAuth.get<BusinessesResponse>(`/api/admin/business/${id}`);
        return response.data;
    },

    /**
     * Update business status
     */
    updateBusinessStatus: async (id: string, status: string, reason?: string): Promise<any> => {
        const response = await axiosAuth.patch(`/api/admin/business/${id}/status`, {
            status,
            reason
        });
        return response.data;
    },

    /**
     * Suspend business
     */
    suspendBusiness: async (id: string, reason: string): Promise<any> => {
        const formData = new FormData();
        formData.append('RejectedReason', reason);
        const response = await axiosAuth.put(`/api/admin/business/${id}/suspend`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    },

    /**
     * Decline business
     */
    declineBusiness: async (id: string, reason: string): Promise<any> => {
        const formData = new FormData();
        formData.append('RejectedReason', reason);
        const response = await axiosAuth.put(`/api/admin/business/${id}/decline`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    },

    /**
     * Approve business
     */
    approveBusiness: async (id: string): Promise<any> => {
        const response = await axiosAuth.put(`/api/admin/business/${id}/approve`);
        return response.data;
    },

    /**
     * Block business
     */
    blockBusiness: async (id: string): Promise<any> => {
        const response = await axiosAuth.put(`/api/admin/business/${id}/block`);
        return response.data;
    },

    /**
     * Unblock business
     */
    unblockBusiness: async (id: string): Promise<any> => {
        const response = await axiosAuth.put(`/api/admin/business/${id}/unblock`);
        return response.data;
    },

    /**
     * Delete business
     */
    deleteBusiness: async (id: string): Promise<any> => {
        const response = await axiosAuth.delete(`/api/admin/business/${id}`);
        return response.data;
    }
};
