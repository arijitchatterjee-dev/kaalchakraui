// src/context/AuthContext.jsx
import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { adminApi } from "../api/adminApi";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext(null);

function parseJwt(token) {
  try {
    const payloadBase64 = token.split(".")[1];
    const base64 = payloadBase64.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (err) {
    return null;
  }
}

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [token, setToken] = useState(() =>
    sessionStorage.getItem("admin_token")
  );
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const logoutTimerRef = useRef(null);

  const isAuthenticated = !!token;

  const clearLogoutTimer = () => {
    if (logoutTimerRef.current) {
      clearTimeout(logoutTimerRef.current);
      logoutTimerRef.current = null;
    }
  };

  const scheduleAutoLogout = (jwtToken) => {
    clearLogoutTimer();
    const payload = parseJwt(jwtToken);
    if (!payload || !payload.exp) return;

    const expiryMs = payload.exp * 1000;
    const now = Date.now();
    const msUntilExpiry = expiryMs - now;

    if (msUntilExpiry <= 0) {
      performLogout(true);
      return;
    }

    logoutTimerRef.current = setTimeout(() => {
      performLogout(true);
    }, msUntilExpiry);
  };

  const performLogout = (expired = false) => {
    sessionStorage.removeItem("admin_token");
    setToken(null);
    setUser(null);
    clearLogoutTimer();
    try {
      navigate("/login");
    } catch (err) {
      // ignore if navigate not available
    }
  };

  const login = async (username, password) => {
    setLoading(true);
    try {
      const data = await adminApi.login(username, password);
      if (data?.ok && data?.token) {
        sessionStorage.setItem("admin_token", data.token);
        setToken(data.token);

        const payload = parseJwt(data.token);
        if (payload) {
          setUser({
            username: payload.username || payload.sub || username,
            ...payload,
          });
        } else {
          setUser({ username });
        }

        scheduleAutoLogout(data.token);
        return { ok: true };
      }
      return { ok: false, error: "Invalid response from server" };
    } catch (err) {
      console.error("Login error:", err);
      const msg =
        err?.response?.data?.error || err?.message || "Login failed. Try again.";
      return { ok: false, error: msg };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => performLogout(false);

  useEffect(() => {
    const existing = sessionStorage.getItem("admin_token");
    if (existing) {
      const payload = parseJwt(existing);
      if (!payload || !payload.exp) {
        sessionStorage.removeItem("admin_token");
        setToken(null);
        setUser(null);
      } else if (Date.now() >= payload.exp * 1000) {
        sessionStorage.removeItem("admin_token");
        setToken(null);
        setUser(null);
      } else {
        setToken(existing);
        setUser({
          username: payload.username || payload.sub || null,
          ...payload,
        });
        scheduleAutoLogout(existing);
      }
    }
    return () => clearLogoutTimer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
