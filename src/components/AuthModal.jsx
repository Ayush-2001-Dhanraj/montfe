import { useState, useEffect } from "react";
import { useAuth } from "../state/AuthContext";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authSchema } from "../validations/authSchema";

const API = "http://localhost:8000";

export default function AuthModal({ open, onClose }) {
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(authSchema),
    mode: "onChange",
  });

  const submit = async (values) => {
    setError("");
    setLoading(true);

    try {
      let token;

      if (isLogin) {
        const form = new FormData();
        form.append("username", values.email);
        form.append("password", values.password);

        const res = await fetch(`${API}/login`, {
          method: "POST",
          body: form,
        });

        if (!res.ok) throw new Error("Invalid credentials");
        const data = await res.json();
        token = data.access_token;
      } else {
        const res = await fetch(`${API}/users`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });

        if (!res.ok) throw new Error("User already exists");
        const data = await res.json();
        token = data.access_token;
      }

      login(token);
      onClose();
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!open) {
      reset();
      setError("");
      setLoading(false);
      setIsLogin(true);
    }
  }, [open, reset]);

  return (
    <>
      {open && (
        <div style={overlay} onClick={onClose}>
          <div style={card} onClick={(e) => e.stopPropagation()}>
            <h1 style={title}>
              {isLogin ? "Welcome back" : "Create your account"}
            </h1>

            <form onSubmit={handleSubmit(submit)} style={form}>
              <input {...register("email")} placeholder="Email" style={input} />
              {errors.email && (
                <span style={errorText}>{errors.email.message}</span>
              )}

              <input
                {...register("password")}
                type="password"
                placeholder="Password"
                style={input}
              />
              {errors.password && (
                <span style={errorText}>{errors.password.message}</span>
              )}

              {error && <p style={serverError}>{error}</p>}

              <button style={primaryBtn} disabled={!isValid || loading}>
                {loading ? "Please wait…" : isLogin ? "Login" : "Register"}
              </button>
            </form>

            <p style={switchText} onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? "Create an account" : "Already have an account?"}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.85)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 20,
};

const card = {
  width: "360px",
  padding: "3rem 2.5rem",
  background: "#020617",
  color: "#e5e7eb",
  borderRadius: "20px",
  position: "relative",
};

const title = {
  fontSize: "1.8rem",
  fontWeight: 700,
  marginBottom: "2rem",
  textAlign: "center",
};

const form = {
  display: "flex",
  flexDirection: "column",
  gap: "1.25rem",
};

const input = {
  background: "transparent",
  border: "none",
  borderBottom: "1px solid #334155",
  padding: "0.75rem 0",
  fontSize: "15px",
  color: "#e5e7eb",
  outline: "none",
};

const primaryBtn = {
  marginTop: "1.5rem",
  padding: "0.75rem",
  borderRadius: "10px",
  background: "#2563eb",
  color: "#fff",
  fontWeight: 600,
  border: "none",
  cursor: "pointer",
};

const ghostBtn = {
  marginTop: "1.5rem",
  background: "transparent",
  border: "none",
  color: "#94a3b8",
  cursor: "pointer",
};

const switchText = {
  marginTop: "1rem",
  textAlign: "center",
  fontSize: "14px",
  color: "#7dd3fc",
  cursor: "pointer",
};

const errorText = {
  fontSize: "12px",
  color: "#f87171",
};

const serverError = {
  color: "#fb7185",
  textAlign: "center",
  marginTop: "0.5rem",
};
