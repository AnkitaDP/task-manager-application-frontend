import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "/src/api/axiosInstance.js";
import AuthForm from "/src/components/AuthForm.jsx";

const INITIAL_FORM_DATA = {
  email: "",
  password: "",
};

const FIELDS = [
  {
    name: "email",
    type: "email",
    label: "Email",
  },
  {
    name: "password",
    type: "password",
    label: "Password",
  },
];

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message ||
  error.response?.data?.error ||
  (typeof error.response?.data === "string" ? error.response.data : null) ||
  error.message ||
  fallback;

const Login = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const username = sessionStorage.getItem("username");
    const password = sessionStorage.getItem("password");

    if (username && password) {
      navigate("/home", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async ({ email, password }) => {
    try {
      setLoading(true);
      setError("");

      sessionStorage.setItem("username", email);
      sessionStorage.setItem("password", password);

      await api.get(`/users/email/${encodeURIComponent(email)}`);

      navigate("/home");
    } catch (err) {
      sessionStorage.removeItem("username");
      sessionStorage.removeItem("password");

      if (err.response?.status === 401) {
        setError("Invalid email or password.");
      } else {
        setError(getErrorMessage(err, "Unable to login."));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm
      title="Login"
      initialData={INITIAL_FORM_DATA}
      fields={FIELDS}
      submitText="Submit"
      submittingText="Logging in..."
      submitting={loading}
      error={error}
      onSubmit={handleSubmit}
    />
  );
};

export default Login;
