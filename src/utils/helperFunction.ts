import { toast } from "react-toastify";

export const handleApiError = (error: { status: number; message: any; }, router: any) => {
    if (error.status === 500) {
        router.push(`/error?title=${error.message || "Internal Server Error"}`);
    } else if (error.status === 401) {
        toast.error("Unauthorized! Please check your credentials.");
    } else {
        toast.error(error.message || "An unexpected error occurred.");
    }
};
