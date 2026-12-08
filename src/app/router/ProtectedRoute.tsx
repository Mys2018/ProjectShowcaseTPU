import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/entities/user";
import { ROUTES } from "@/shared/config";

export const ProtectedRoute = () => {
  const authStatus = useAuthStore((state) => state.status);

  if (authStatus === 'idle' || authStatus === 'loading') {
    return null;
  }

  if (authStatus !== 'authenticated') {
    return <Navigate to={ROUTES.PROJECTS.BASE} replace />;
  }

  return <Outlet />;

};
