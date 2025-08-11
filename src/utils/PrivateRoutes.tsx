import { Navigate } from "react-router-dom";
import { useAuthStore } from "src/redux/feature/authSlice";

export const PublicRoute = ({ children }: any) => {
    let { isAdminLoggedin } = useAuthStore();
    let auth = isAdminLoggedin;
    return !auth ? children : <Navigate to="/home" />;
};
