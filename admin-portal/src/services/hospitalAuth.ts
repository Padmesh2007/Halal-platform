import { apiRequest } from "@/lib/api";

export const hospitalLogin = async (mobile: string, password: string) => {
    const data = await apiRequest("/hospital/login", "POST", { mobile, password });
    localStorage.setItem("token", data.token);
    localStorage.setItem("hospitalId", data.user.hospitalId);
    localStorage.setItem("user", JSON.stringify(data.user));
    return data;
};

export const hospitalRegister = async (mobile: string, password: string, hospitalName: string, city: string, country: string) => {
    const data = await apiRequest("/hospital/register", "POST", { mobile, password, hospitalName, city, country });
    localStorage.setItem("token", data.token);
    localStorage.setItem("hospitalId", data.user.hospitalId);
    localStorage.setItem("user", JSON.stringify(data.user));
    return data;
};
