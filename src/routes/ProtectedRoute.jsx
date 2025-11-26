import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function ProtectedRouter({ children }) {
  const isAuth = useSelector((state) => state.auth.isAuthenticated);

  if (!isAuth) return <Navigate to="/login" replace />;

  return children;
}