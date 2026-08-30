import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "/src/api/axiosInstance.js";
import Navbar from "./Navbar";

const INITIAL_FORM_DATA = {
  firstName: "",
  lastName: "",
};

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message ||
  error.response?.data?.error ||
  (typeof error.response?.data === "string" ? error.response.data : null) ||
  error.message ||
  fallback;

const UserUpdate = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError("");

        const username = sessionStorage.getItem("username");

        if (!username) {
          throw new Error("User is not logged in.");
        }

        const { data } = await api.get(
          `/users/email/${encodeURIComponent(username)}`,
        );

        setUserId(data.id);

        setFormData({
          firstName: data.firstName ?? "",
          lastName: data.lastName ?? "",
        });
      } catch (err) {
        setError(getErrorMessage(err, "Unable to load profile."));
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      setError("Unable to identify the current user.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const updateData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
      };

      await api.patch(`/users/${userId}`, updateData);

      navigate("/profile");
    } catch (err) {
      setError(getErrorMessage(err, "Failed to update profile."));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <section className="profile-wrapper task-wrapper | flex aic jcc flex-dir-col">
        <p>Loading profile...</p>
      </section>
    );
  }

  if (error && !userId) {
    return (
      <section className="profile-wrapper task-wrapper | flex aic jcc flex-dir-col">
        <p className="error">Failed to load profile: {error}</p>
      </section>
    );
  }

  return (
    <>
      <Navbar />
      <section className="profile-wrapper task-wrapper | flex aic jcc flex-dir-col">
        <h2>Update Profile</h2>
        <form
          onSubmit={handleSubmit}
          className="task-form task | flex jcc flex-dir-col"
        >
          <p>
            <b>First Name</b>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </p>
          <p>
            <b>Last Name</b>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </p>
          {error && <p className="error">{error}</p>}
          &nbsp;
          <button type="submit" disabled={submitting}>
            {submitting ? "Updating..." : "Update"}
          </button>
        </form>
      </section>
    </>
  );
};

export default UserUpdate;
