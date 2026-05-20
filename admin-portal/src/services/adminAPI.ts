import { apiRequest } from "@/lib/api";

const getToken = () => localStorage.getItem("token") || "";

export const getInquiries = async () => {
    return apiRequest("/admin/inquiries", "GET", null, getToken());
};

export const assignHospital = async (id: string, hospitalId: string) => {
    return apiRequest(`/admin/assign/${id}`, "POST", { hospitalId }, getToken());
};

export const getHospitals = async () => {
    return apiRequest("/admin/hospitals", "GET", null, getToken());
};

export const getChangeRequests = async () => {
    return apiRequest("/admin/change-requests", "GET", null, getToken());
};
