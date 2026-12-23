import { Navigate } from 'react-router-dom';
import { useAuth } from '../../features/auth/auth-context.js';
import logoZ from '../../assets/logo-z.webp';
import PropTypes from "prop-types";

const ProtectedRoute = ({ children }) => {
  const { admin: user, loading } = useAuth();

  if (loading) {
    return (
      <div
        className="min-h-screen w-full flex flex-col items-center justify-center gap-5"
        style={{ background: 'var(--surface-page)', color: 'var(--text-primary)' }}
        role="status"
        aria-label="Checking admin session"
      >
        <img
          src={logoZ}
          alt=""
          width={512}
          height={483}
          className="h-14 w-auto animate-pulse object-contain"
        />
        <div
          className="animate-spin rounded-full h-9 w-9 border-2 border-[var(--border-hairline)]"
          style={{ borderTopColor: 'var(--accent-strong)' }}
        />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/ZeeshanAhmad4414/Admin" replace />;
  }

  return children;
};

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ProtectedRoute;
