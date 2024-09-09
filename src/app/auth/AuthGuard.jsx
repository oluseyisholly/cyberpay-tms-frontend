import { Navigate, useLocation } from "react-router-dom";
// HOOK
import useAuth from "app/hooks/useAuth";

export default function AuthGuard({ children }) {
  const { isAuthenticated, user } = useAuth();
  const { pathname } = useLocation();

  if (isAuthenticated) return <>{children}</>;
  const redirectTo = user?.role === "merchant" ? "/merchant/login" : "/";

  return <Navigate replace to={redirectTo} state={{ from: pathname }} />;
}
