import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children, role }: { children: React.ReactNode, role?: string }) => {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");

    if (!token) {
        return <Navigate to="/admin-login" replace />;
    }

    if (role && userStr) {
        const user = JSON.parse(userStr);
        if (user.role !== role) {
            return <Navigate to="/" replace />;
        }
    }

    return <>{children}</>;
};
