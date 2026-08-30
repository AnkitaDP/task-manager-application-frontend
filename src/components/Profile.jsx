import { useEffect, useState } from "react";
import api from "/src/api/axiosInstance.js";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";

const NAV_ITEMS = ["Home", "About", "Contact", "Profile"];

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message ||
  error.response?.data ||
  error.message ||
  fallback;

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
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

        const { data } = await api.get(`/users/email/${username}`);

        setUser(data);
      } catch (err) {
        setError(getErrorMessage(err, "Unable to load profile."));
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  return (
    <>
      <Navbar items={NAV_ITEMS} />

      <section className="profile-wrapper task-wrapper | flex flex-dir-col aic jcc">
        <h2>Profile</h2>

        {loading && <p>Loading profile...</p>}

        {!loading && error && (
          <p className="error">Failed to load profile: {error}</p>
        )}

        {!loading && !error && user && (
          <div className="profile task | flex flex-dir-col jcc">
            <p>
              <b>First Name: </b>
              {user.firstName}
            </p>
            <p>
              <b>Last Name: </b>
              {user.lastName}
            </p>
            <p>
              <b>Email: </b>
              {user.email}
            </p>
            <p>
              <b>Created On: </b>
              {user.createdAt
                ? new Date(user.createdAt).toLocaleString()
                : "N/A"}
            </p>
            &nbsp;
            <Link to={`/profile/${user.id}`}>
              <button>Update Profile</button>
            </Link>
          </div>
        )}
      </section>
    </>
  );
};

export default Profile;
