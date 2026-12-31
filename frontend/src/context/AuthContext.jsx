/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import api, {
  clearStoredToken,
  getStoredToken,
  storeAuthToken,
} from "../api/axios";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => getStoredToken());
  const [loading, setLoading] = useState(() => Boolean(getStoredToken()));

  useEffect(() => {
    if (!token || user) {
      return;
    }

    let isMounted = true;

    api
      .get("/user")
      .then((res) => {
        if (isMounted) setUser(res.data);
      })
      .catch(() => {
        if (isMounted) {
          clearStoredToken();
          setToken(null);
          setUser(null);
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [token, user]);

  const login = async (email, password, remember = true) => {
    const res = await api.post("/login", { email, password });
    storeAuthToken(res.data.token, remember);
    setUser(res.data.user);
    setToken(res.data.token);
    setLoading(false);
    return res.data;
  };

  const register = async ({ name, email, password, password_confirmation }) => {
    const res = await api.post("/register", {
      name,
      email,
      password,
      password_confirmation,
    });
    storeAuthToken(res.data.token, true);
    setUser(res.data.user);
    setToken(res.data.token);
    setLoading(false);
    return res.data;
  };

  const logout = async () => {
    try {
      await api.post("/logout");
    } finally {
      clearStoredToken();
      setToken(null);
      setUser(null);
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth harus digunakan di dalam AuthProvider");
  }
  return context;
};
