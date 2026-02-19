import { create } from "zustand";
// import { businessService } from "../services/business.services";
// import type { Business, BusinessesResponse, BusinessFilters } from "../types/business.types";
import { handleApiError, handleApiResponse } from "../../utlils/apiResponseHandler";
// import { toast } from "sonner";
import { businessService } from "../services/business.services";
import type { Business, BusinessFilters } from "../../types/business.types";

interface BusinessState {
    businesses: Business[];
    loading: boolean;
    totalCount: number;
    currentPage: number;
    pageSize: number;
    filters: BusinessFilters;
    selectedBusiness: Business | null;
}

interface BusinessActions {
    fetchBusinesses: (filters?: BusinessFilters) => Promise<void>;
    fetchBusinessById: (id: string) => Promise<void>;
    updateBusinessStatus: (id: string, status: string, reason?: string) => Promise<void>;
    suspendBusiness: (id: string, reason: string) => Promise<void>;
    declineBusiness: (id: string, reason: string) => Promise<void>;
    approveBusiness: (id: string) => Promise<void>;
    blockBusiness: (id: string) => Promise<void>;
    unblockBusiness: (id: string) => Promise<void>;
    deleteBusiness: (id: string) => Promise<void>;


    setFilters: (filters: BusinessFilters) => void;
    clearSelectedBusiness: () => void;
    resetFilters: () => void;
}

type BusinessStore = BusinessState & BusinessActions;

const initialState: BusinessState = {
    businesses: [],
    loading: false,
    totalCount: 0,
    currentPage: 1,
    pageSize: 20,
    filters: {},
    selectedBusiness: null,
};

export const useBusinessStore = create<BusinessStore>()(
    (set, get) => ({
        ...initialState,

        fetchBusinesses: async (filters?: BusinessFilters) => {
            set({ loading: true });

            try {
                const currentFilters = { ...get().filters, ...filters };
                const response = await businessService.getBusinesses(currentFilters);

                handleApiResponse(response, {
                    showSuccessToast: false,
                    showErrorToast: true,
                    errorMessage: "Failed to fetch businesses",
                    onSuccess: (data) => {
                        set({
                            businesses: data.items,
                            totalCount: data.totalCount,
                            currentPage: data.pageNumber,
                            pageSize: data.pageSize,
                            filters: currentFilters,
                        });
                    }
                });
            } catch (error: any) {
                handleApiError(error, "Failed to load businesses");
            } finally {
                set({ loading: false });
            }
        },

        fetchBusinessById: async (id: string) => {
            set({ loading: true });

            try {
                const response = await businessService.getBusinessById(id);

                handleApiResponse(response, {
                    showSuccessToast: false,
                    showErrorToast: true,
                    errorMessage: "Failed to fetch business details",
                    onSuccess: (data) => {
                        // Assuming the API returns a single business in data.items or directly
                        const business = data.items?.[0] || data;
                        set({ selectedBusiness: business });
                    }
                });
            } catch (error: any) {
                handleApiError(error, "Failed to load business details");
            } finally {
                set({ loading: false });
            }
        },

        updateBusinessStatus: async (id: string, status: string, reason?: string) => {
            set({ loading: true });

            try {
                const response = await businessService.updateBusinessStatus(id, status, reason);

                handleApiResponse(response, {
                    showSuccessToast: true,
                    showErrorToast: true,
                    successMessage: "Business status updated successfully",
                    errorMessage: "Failed to update business status",
                    onSuccess: () => {
                        // Refresh the list
                        get().fetchBusinesses();
                    }
                });
            } catch (error: any) {
                handleApiError(error, "Failed to update business status");
            } finally {
                set({ loading: false });
            }
        },

        suspendBusiness: async (id: string, reason: string) => {
            set({ loading: true });

            try {
                const response = await businessService.suspendBusiness(id, reason);

                handleApiResponse(response, {
                    showSuccessToast: true,
                    showErrorToast: true,
                    successMessage: "Business suspended successfully",
                    errorMessage: "Failed to suspend business",
                    onSuccess: () => {
                        // Refresh the list
                        get().fetchBusinesses();
                        if (get().selectedBusiness?.id === id) {
                            get().fetchBusinessById(id);
                        }
                    }
                });
            } catch (error: any) {
                handleApiError(error, "Failed to suspend business");
            } finally {
                set({ loading: false });
            }
        },

        declineBusiness: async (id: string, reason: string) => {
            set({ loading: true });

            try {
                const response = await businessService.declineBusiness(id, reason);

                handleApiResponse(response, {
                    showSuccessToast: true,
                    showErrorToast: true,
                    successMessage: "Business declined successfully",
                    errorMessage: "Failed to decline business",
                    onSuccess: () => {
                        get().fetchBusinesses();
                        if (get().selectedBusiness?.id === id) {
                            get().fetchBusinessById(id);
                        }
                    }
                });
            } catch (error: any) {
                handleApiError(error, "Failed to decline business");
            } finally {
                set({ loading: false });
            }
        },

        approveBusiness: async (id: string) => {
            set({ loading: true });

            try {
                const response = await businessService.approveBusiness(id);

                handleApiResponse(response, {
                    showSuccessToast: true,
                    showErrorToast: true,
                    successMessage: "Business approved successfully",
                    errorMessage: "Failed to approve business",
                    onSuccess: () => {
                        get().fetchBusinesses();
                        if (get().selectedBusiness?.id === id) {
                            get().fetchBusinessById(id);
                        }
                    }
                });
            } catch (error: any) {
                handleApiError(error, "Failed to approve business");
            } finally {
                set({ loading: false });
            }
        },

        blockBusiness: async (id: string) => {
            set({ loading: true });

            try {
                const response = await businessService.blockBusiness(id);

                handleApiResponse(response, {
                    showSuccessToast: true,
                    showErrorToast: true,
                    successMessage: "Business blocked successfully",
                    errorMessage: "Failed to block business",
                    onSuccess: () => {
                        get().fetchBusinesses();
                        if (get().selectedBusiness?.id === id) {
                            get().fetchBusinessById(id);
                        }
                    }
                });
            } catch (error: any) {
                handleApiError(error, "Failed to block business");
            } finally {
                set({ loading: false });
            }
        },

        unblockBusiness: async (id: string) => {
            set({ loading: true });

            try {
                const response = await businessService.unblockBusiness(id);

                handleApiResponse(response, {
                    showSuccessToast: true,
                    showErrorToast: true,
                    successMessage: "Business unblocked successfully",
                    errorMessage: "Failed to unblock business",
                    onSuccess: () => {
                        get().fetchBusinesses();
                        if (get().selectedBusiness?.id === id) {
                            get().fetchBusinessById(id);
                        }
                    }
                });
            } catch (error: any) {
                handleApiError(error, "Failed to unblock business");
            } finally {
                set({ loading: false });
            }
        },



        deleteBusiness: async (id: string) => {
            set({ loading: true });

            try {
                const response = await businessService.deleteBusiness(id);

                handleApiResponse(response, {
                    showSuccessToast: true,
                    showErrorToast: true,
                    successMessage: "Business deleted successfully",
                    errorMessage: "Failed to delete business",
                    onSuccess: () => {
                        // Refresh the list
                        get().fetchBusinesses();
                    }
                });
            } catch (error: any) {
                handleApiError(error, "Failed to delete business");
            } finally {
                set({ loading: false });
            }
        },

        setFilters: (filters: BusinessFilters) => {
            set({ filters: { ...get().filters, ...filters } });
            // Auto-fetch with new filters
            get().fetchBusinesses();
        },

        clearSelectedBusiness: () => {
            set({ selectedBusiness: null });
        },

        resetFilters: () => {
            set({ filters: {} });
            get().fetchBusinesses();
        },
    })
);