import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "sonner";
import { authService } from "../services/auth.services";
import type { LoginPayload, LoginResponse } from "../services/auth.services";
import { handleApiError, handleApiResponse } from "../../utlils/apiResponseHandler";

// Types
export interface AuthUser {
  id?: number;
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string | null;
  phoneCode?: string | null;
  isEmailVerified?: boolean;
  avatarUrl?: string | null;
  addresses?: Address[];
  wallet?: Wallet | null;
  wallets?: Wallet[];
  userName?: string;
  referralCode?: string;
  isPhoneVerified?: boolean;
}

export interface Wallet {
  walletId: string;
  balance: number;
  currencyCode: string;
  name?: string;
  type?: string;
  accountNumbers?: AccountNumber[];
}

export interface AccountNumber {
  bankCode: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
}

export interface Address {
  id?: number;
  street?: string;
  city?: string;
  state?: string;
  country?: string;
}

export interface AuthToken {
  token: string;
  expireFrom?: string;
  expireTo?: string;
  expireTimeTo?: string;
}

interface AuthState {
  user: AuthUser | null;
  token: AuthToken | null;
  loading: boolean;
  isAuthenticated: boolean;
}

interface AuthActions {
  login: (payload: LoginPayload, navigate?: any) => Promise<void>;
  logout: (navigate?: any) => void;
  setUser: (user: AuthUser) => void;
  setToken: (token: AuthToken) => void;
  fetchProfile: () => Promise<void>;
  clearAuth: () => void;
}

type AuthStore = AuthState & AuthActions;

// Helper to transform API response to AuthUser
const mapApiUserToAuthUser = (apiUser: LoginResponse['data']): AuthUser => ({
  id: apiUser.id,
  firstName: apiUser.firstName,
  lastName: apiUser.lastName,
  email: apiUser.email,
  phoneNumber: apiUser.phoneNumber,
  phoneCode: apiUser.phoneCode,
  isEmailVerified: apiUser.isEmailVerified,
  avatarUrl: apiUser.avatarUrl,
  userName: apiUser.userName,
  referralCode: apiUser.referralCode,
  isPhoneVerified: apiUser.isPhoneVerified,
  wallets: apiUser.wallets,
});

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      token: null,
      loading: false,
      isAuthenticated: false,

      // Actions
      setUser: (user) => set({ user }),

      setToken: (token) => set({
        token,
        isAuthenticated: !!token?.token
      }),

      clearAuth: () => set({
        user: null,
        token: null,
        isAuthenticated: false
      }),

      fetchProfile: async () => {
        const { token, logout } = get();

        try {
          if (!token?.token) {
            console.warn("No token found — logging out");
            logout();
            return;
          }

          const response = await authService.getProfile(); // Remove token parameter

          handleApiResponse(response, {
            showSuccessToast: false, // Don't show success toast for profile fetch
            showErrorToast: true,
            errorMessage: "Failed to fetch user profile",
            onSuccess: (data) => {
              set({ user: data });
              console.log("User profile set:", data);
            },
            onError: () => {
              logout();
            }
          });

          // if (!response?.success || !response?.data) {
          //   console.warn("Invalid or missing user data:", response);
          //   toast.error(response?.message || "User not found, please log in again.");
          //   logout();
          //   return;
          // }

          // set({ user: response.data });
          console.log("User profile set:", response.data);
        } catch (error: any) {
          handleApiError(error, "Session expired. Please log in again.");

          logout();
        }
      },

      login: async (payload, navigate) => {
        set({ loading: true });

        try {
          // Call the auth service
          const response = await authService.login(payload);


          handleApiResponse(response, {
            showSuccessToast: true,
            showErrorToast: true,
            successMessage: "Login successful!",
            errorMessage: "Login failed",
            onSuccess: async (data) => {
              const token = data.token;

              if (!token?.token) {
                handleApiError(
                  { message: "No valid token received" },
                  "Login failed — no valid token received."
                );
                return;
              }

              // Transform and save user data
              const authUser = mapApiUserToAuthUser(data);

              set({
                token,
                user: authUser,
                isAuthenticated: true,
              });

              // Fetch profile after successful login
              await get().fetchProfile();

              // Navigate to dashboard
              if (navigate) {
                navigate("/dashboard");
              }
            }
          });

          // Handle API response
          // if (!response.success || response.statusCode >= 400) {
          //   toast.error(response.message || "Invalid email or password.");
          //   return;
          // }

          // if (response.statusCode === 200) {
          //   const { data } = response;
          //   const token = data.token;

          //   if (!token?.token) {
          //     toast.error(response.message || "Login failed — no valid token received.");
          //     return;
          //   }

          //   // Transform and save user data
          //   // const authUser = mapApiUserToAuthUser(data);

          //   // set({
          //   //   token,
          //   //   user: authUser,
          //   //   isAuthenticated: true,
          //   // });

          //   // toast.success(response.message || "Login successful!");

          //   // Fetch profile after successful login
          //   // await get().fetchProfile();

          //   // Navigate to dashboard
          //   // if (navigate) {
          //   //   navigate("/dashboard");
          //   // }
          // }
          //  else {
          //   toast.error(response.message || "Login failed");
          // }
        } catch (err: any) {
          handleApiError(err, "Unable to login. Please try again.");

          // const msg =
          //   err?.response?.data?.message ||
          //   (err?.response?.status === 401
          //     ? "Invalid email or password."
          //     : "Unable to login. Please try again.");
          // toast.error(msg);
        } finally {
          set({ loading: false });
        }
      },

      logout: (navigate) => {
        try {
          // Clear Zustand store state
          set({
            user: null,
            token: null,
            isAuthenticated: false
          });

          // Clear persisted storage
          localStorage.removeItem("auth-storage");
          localStorage.removeItem("vendor-auth-storage");
          localStorage.removeItem("category-store-storage");

          // Clear other app storage
          localStorage.removeItem("token");
          sessionStorage.clear();

          // toast.success("Logged out successfully");

          if (navigate) navigate("/login");
        } catch (err) {
          console.error("Logout failed:", err);
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated
      }),
    }
  )
);