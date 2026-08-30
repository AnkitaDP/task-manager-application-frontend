import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "/src/api/axiosInstance.js";
import AuthForm from "/src/components/AuthForm.jsx";

const INITIAL_FORM_DATA = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
};

const FIELDS = [
  {
    name: "firstName",
    type: "text",
    label: "First Name",
  },
  {
    name: "lastName",
    type: "text",
    label: "Last Name",
  },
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

const Register = () => {
  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const username = sessionStorage.getItem("username");
    const password = sessionStorage.getItem("password");

    if (username && password) {
      navigate("/home", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (formData) => {
    try {
      setSubmitting(true);
      setError("");

      await api.post("/users", formData);
      alert("Registration successful! Please log in.");
      navigate("/login", { replace: true });
    } catch (err) {
      if (err.response?.status === 409) {
        navigate("/login", { replace: true });
        alert("User already exists. Please log in.");
        return;
      }

      setError(getErrorMessage(err, "Failed to register."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthForm
      title="Register"
      initialData={INITIAL_FORM_DATA}
      fields={FIELDS}
      submitText="Register"
      submittingText="Registering..."
      submitting={submitting}
      error={error}
      onSubmit={handleSubmit}
    />
  );
};

export default Register;
