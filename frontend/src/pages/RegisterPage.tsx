/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useRegister } from "../hooks/useAuth";
import { useAuthStore } from "../store/auth.store";

import "../styles/auth.css";

const RegisterPage = () => {
  const navigate = useNavigate();

  const { mutate, isPending } =
    useRegister();

  const setAuth = useAuthStore(
    (state) => state.setAuth
  );

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [errorMessage, setErrorMessage] =
    useState("");

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setErrorMessage("");

    mutate(
      {
        email,
        password,
      },
      {
        onSuccess: (data) => {
          setAuth(data.token, data.user);

          navigate("/dashboard");
        },

        onError: (error: any) => {
          setErrorMessage(
            error.response?.data?.message
          );
        },
      }
    );
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">
          Register
        </h1>

        {errorMessage && (
          <p className="auth-error">
            {errorMessage}
          </p>
        )}

        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >
          <input
            className="auth-input"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            className="auth-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button
            className="auth-btn"
            type="submit"
          >
            {isPending
              ? "Loading..."
              : "Register"}
          </button>
        </form>

        <p className="auth-link">
          Already have an account?{" "}
          <Link to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;