import { axiosAuth } from "../../api/axiosConfig";


// Types
export interface LoginPayload {
    Email?: string;
    PhoneNumber?: string;
    Password: string;
}




export interface LoginResponse {
    success: boolean;
    statusCode: number;
    message: string;
    data: {
        id: number;
        email: string;
        phoneNumber: string | null;
        phoneCode: string | null;
        authCode: string | null;
        referralCode: string;
        isEmailVerified: boolean;
        isPhoneVerified: boolean;
        referralCount: number;
        cashback: number;
        firstName: string;
        lastName: string;
        bio: string | null;
        gender: string;
        dateOfBirth: string;
        country: string | null;
        state: string | null;
        city: string | null;
        address: string;
        userName: string;
        avatarUrl: string | null;
        pin: boolean;
        isPinCreated: boolean;
        omniCoin: number;
        token: {
            token: string;
            expireFrom: string;
            expireTo: string;
            expireTimeTo: string;
        };
        createdAt: string;
        interests: any[];
        wallets: Wallet[];
        kyc: any | null;
        businessProfile: any | null;
        fcmTokens: any[];
    };
    errormessage: string;
}

export interface Wallet {
    walletId: string;
    name: string;
    userId: number;
    balance: number;
    type: string;
    accountReference: string | null;
    accountName: string | null;
    currencyCode: string;
    collectionChannel: string | null;
    reservationReference: string | null;
    reservedAccountType: string | null;
    restrictPaymentSource: string | null;
    createdOn: string | null;
    accountNumbers: AccountNumber[];
}

export interface AccountNumber {
    bankCode: string;
    bankName: string;
    accountNumber: string;
    accountName: string;
}

// Auth API calls
export const authService = {
    login: async (payload: LoginPayload): Promise<LoginResponse> => {
        // Create a JSON payload that matches what the API expects
        const jsonPayload: any = {
            password: payload.Password,
        };

        // Add either email or phone number based on what's provided
        if (payload.Email) {
            jsonPayload.email = payload.Email;
        }
        if (payload.PhoneNumber) {
            jsonPayload.phoneNumber = payload.PhoneNumber;
        }

        const response = await axiosAuth.post<LoginResponse>(
            "/api/admin/users/login-admin",
            jsonPayload, // Send as JSON, not FormData
            {
                headers: {
                    'Content-Type': 'application/json', // Explicitly set JSON content type
                }
            }
        );
        return response.data;
    },

    /**
     * Get user profile
     */
    getProfile: async () => { // Remove token parameter
        const response = await axiosAuth.get("/api/users/profile"); // Token added by interceptor
        return response.data;
    },
}; 