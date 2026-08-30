import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "/src/api/axiosInstance.js";
import TaskForm from "/src/components/TaskForm.jsx";
import Navbar from "./Navbar";

const INITIAL_FORM_DATA = {
  title: "",
  description: "",
  deadline: "",
  priority: "MEDIUM",
  categoryId: "",
};

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message ||
  error.response?.data ||
  error.message ||
  fallback;

const CreateTask = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        setError("");

        const response = await api.get("/categories");

        setCategories(response.data);
      } catch (err) {
        setError(getErrorMessage(err, "Unable to load categories."));
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  const handleSubmit = async (formData) => {
    try {
      setSubmitting(true);
      setError("");

      const username = sessionStorage.getItem("username");

      if (!username) {
        throw new Error("User is not logged in.");
      }

      const { data: user } = await api.get(`/users/email/${username}`);
      const userId = user.id;

      const taskData = {
        title: formData.title,
        description: formData.description,
        deadline: formData.deadline,
        priority: formData.priority,
        completed: false,
        categoryId: Number(formData.categoryId),
      };

      await api.post(`/users/${userId}/tasks`, taskData);

      navigate("/home");
    } catch (err) {
      setError(getErrorMessage(err, "Failed to create task."));
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingCategories) {
    return (
      <section className="task-wrapper">
        <p>Loading categories...</p>
      </section>
    );
  }

  if (error && categories.length === 0) {
    return (
      <section className="task-wrapper">
        <p className="error">{error}</p>
      </section>
    );
  }

  return (
    <>
      {error && <div className="error">{error}</div>}
      <Navbar />
      <TaskForm
        initialData={INITIAL_FORM_DATA}
        title="Create Task"
        submitText="Create"
        submittingText="Creating..."
        submitting={submitting}
        showEditableTitle
        showEditableCategory
        showStatus={false}
        categories={categories}
        onSubmit={handleSubmit}
      />
    </>
  );
};

export default CreateTask;
