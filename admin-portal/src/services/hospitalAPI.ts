import { apiRequest } from "@/lib/api";

export const getMyInquiries = async () => {
    const token = localStorage.getItem("token");
    return apiRequest("/hospital/inquiries", "GET", null, token);
};
