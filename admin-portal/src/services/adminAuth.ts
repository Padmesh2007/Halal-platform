import { apiRequest } from "@/lib/api";

export const adminLogin = async (email: string, password: string) => {
    const data = await apiRequest("/admin/login", "POST", {
        email,
        password,
    });

    localStorage.setItem("token", data.token || data.accessToken);
    localStorage.setItem("user", JSON.stringify({
        email,
        role: data.role || data.user?.role || "SUPER_ADMIN",
        id: data.user?.id || "",
    }));

    // Auto logout after 2 hours (matching JWT expiry)
    setTimeout(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/admin-login";
    }, 2 * 60 * 60 * 1000);

    return data;
};

export const adminRegister = async (email: string, password: string, name?: string) => {
    const data = await apiRequest("/admin/register", "POST", {
        email,
        password,
        name,
    });

    localStorage.setItem("token", data.token || data.accessToken);
    localStorage.setItem("user", JSON.stringify({
        email,
        role: data.user?.role || "SUPER_ADMIN",
        id: data.user?.id || "",
    }));

    // Auto logout after 2 hours
    setTimeout(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/admin-login";
    }, 2 * 60 * 60 * 1000);

    return data;
};
