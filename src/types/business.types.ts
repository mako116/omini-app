// types/business.types.ts

export interface OperatingTime {
    dayOfWeek: string;
    openTime: string;
    closeTime: string;
}

export interface Business {
    id: string;
    businessName: string;
    businessType: string;
    businessPhone: string;
    category: string;
    logo: string;
    businessEmail: string;
    description: string;
    storeCode: string;
    address: string | null;
    state: string | null;
    city: string | null;
    ownerId: number;
    country: string | null;
    coverImage: string;
    balance: number;
    status: string;
    rejectedReason: string | null;
    suspendedReason: string | null;
    updatedAt: string;
    operatingTimes: OperatingTime[];
}

export interface BusinessesResponse {
    success: boolean;
    statusCode: number;
    message: string;
    data: {
        items: Business[];
        pageNumber: number;
        pageSize: number;
        totalCount: number;
    };
    errormessage: string;
}

export interface BusinessFilters {
    pageNumber?: number;
    pageSize?: number;
    search?: string;
    businessType?: string;
    businessCategory?: string;
    collection?: string;
    location?: string;
    startDate?: string;
    endDate?: string;
    dateRange?: 'today' | 'week' | 'month' | 'custom';
}

export type BusinessStatus = "Active" | "Limited" | "Suspended" | "Pending";

export interface DateRange {
    startDate: Date | null;
    endDate: Date | null;
    label: string;
}