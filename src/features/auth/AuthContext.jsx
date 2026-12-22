import { useEffect, useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import { login as apiLogin, logout as apiLogout, refreshSession } from '../../services/api.js';
import { AuthContext } from './auth-context.js';

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let alive = true;
    refreshSession()
      .then((data) => { if (alive) setAdmin(data.admin); })
      .catch(() => { if (alive) setAdmin(null); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);
  const login = useCallback(async (email, password) => {
    const a = await apiLogin(email, password); setAdmin(a); return a;
  }, []);
  const logout = useCallback(async () => { await apiLogout(); setAdmin(null); }, []);
  return <AuthContext.Provider value={{ admin, loading, login, logout }}>{children}</AuthContext.Provider>;
};
AuthProvider.propTypes = { children: PropTypes.node.isRequired };
