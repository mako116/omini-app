import { toast } from "sonner";

export interface ApiResponse {
    success: boolean;
    statusCode: number;
    message: string;
    data?: any;
    errormessage?: string;
}

export interface HandleApiResponseOptions {
    showSuccessToast?: boolean;
    showErrorToast?: boolean;
    successMessage?: string;
    errorMessage?: string;
    onSuccess?: (data: any) => void;
    onError?: (error: any) => void;
}

/**
 * Reusable API response handler with proper error code mapping
 */
export const handleApiResponse = (
    response: ApiResponse,
    options: HandleApiResponseOptions = {}
) => {
    const {
        showSuccessToast = true,
        showErrorToast = true,
        successMessage,
        errorMessage,
        onSuccess,
        onError
    } = options;

    // Error code mapping with user-friendly messages
    const errorMessages: Record<number, string> = {
        400: "Bad request. Please check your input.",
        401: "Unauthorized. Please log in again.",
        403: "You don't have permission to perform this action.",
        404: "Resource not found.",
        409: "Conflict with existing data.",
        422: "Validation failed. Please check your input.",
        429: "Too many requests. Please try again later.",
        500: "Server error. Please try again later.",
        502: "Bad gateway. Please try again later.",
        503: "Service unavailable. Please try again later.",
        504: "Gateway timeout. Please try again later.",
    };

    // Success case
    if (response.success && response.statusCode === 200) {
        if (showSuccessToast) {
            toast.success(successMessage || response.message || "Operation successful!", {
                duration: 3000,
            });
        }
        onSuccess?.(response.data);
        return { success: true, data: response.data };
    }

    // Error case - handle by status code
    const statusCode = response.statusCode;
    const errorMsg = errorMessage ||
        response.message ||
        response.errormessage ||
        errorMessages[statusCode] ||
        "An unexpected error occurred.";

    if (showErrorToast) {
        // Customize toast based on status code severity
        if (statusCode >= 500) {
            toast.error(`Server Error (${statusCode}): ${errorMsg}`, {
                duration: 5000,
            });
        } else if (statusCode === 401 || statusCode === 403) {
            toast.error(`Authentication Error: ${errorMsg}`, {
                duration: 4000,
            });
        } else if (statusCode === 400 || statusCode === 422) {
            toast.warning(`Validation Error: ${errorMsg}`, {
                duration: 4000,
            });
        } else if (statusCode === 404) {
            toast.warning(`Not Found: ${errorMsg}`, {
                duration: 4000,
            });
        } else if (statusCode === 429) {
            toast.warning(`Rate Limited: ${errorMsg}`, {
                duration: 5000,
            });
        } else {
            toast.error(errorMsg, {
                duration: 4000,
            });
        }
    }

    onError?.({ statusCode, message: errorMsg });
    return { success: false, error: errorMsg, statusCode };
};

/**
 * Handle API errors from catch blocks
 */
export const handleApiError = (error: any, message?: string) => {
    console.error("API Error:", error);

    let errorMessage = message || "An unexpected error occurred.";
    let statusCode = error?.response?.status || 0;

    // Extract error message from response if available
    if (error?.response?.data?.message) {
        errorMessage = error.response.data.message;
    } else if (error?.response?.data?.errormessage) {
        errorMessage = error.response.data.errormessage;
    } else if (error?.message) {
        errorMessage = error.message;
    }

    // Network errors
    if (error.code === 'ECONNABORTED') {
        errorMessage = "Request timeout. Please check your connection.";
        statusCode = 408;
    } else if (!error.response) {
        errorMessage = "Network error. Please check your internet connection.";
        statusCode = 0;
    }

    // Show appropriate toast based on error type
    if (statusCode >= 500) {
        toast.error(`Server Error ${errorMessage} `, { duration: 5000 });
    } else if (statusCode === 401 || statusCode === 403) {
        toast.error(`Authentication Error:  ${errorMessage} `, { duration: 4000 });
    } else if (statusCode === 400 || statusCode === 422) {
        toast.warning(`Validation Error  ${errorMessage}`, { duration: 4000 });
    } else if (statusCode === 404) {
        toast.warning(`Not Found:  ${errorMessage}`, { duration: 4000 });
    } else if (statusCode === 429) {
        toast.warning(`Rate Limited: `, { duration: 5000 });
    } else if (statusCode === 408 || statusCode === 0) {
        toast.error(`Connection Error: `, { duration: 5000 });
    } else {
        toast.error(errorMessage, { duration: 4000 });
    }

    return {
        success: false,
        error: errorMessage,
        statusCode,
        originalError: error,
    };
};