import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "/src/api/axiosInstance.js";
import TaskForm from "/src/components/TaskForm.jsx";
import Navbar from "./Navbar";

const formatDateTimeLocal = (dateTime) => dateTime?.slice(0, 16) ?? "";

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message ||
  error.response?.data ||
  error.message ||
  fallback;

const TaskUpdate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(null);
  const [categoryName, setCategoryName] = useState("");
  const [userId, setUserId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTaskDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const username = sessionStorage.getItem("username");

        if (!username) {
          throw new Error("User is not logged in.");
        }

        const { data: user } = await api.get(`/users/email/${username}`);
        const currentUserId = user.id;

        setUserId(currentUserId);

        const { data: task } = await api.get(
          `/users/${currentUserId}/tasks/${id}`,
        );

        setFormData({
          title: task.title ?? "",
          description: task.description ?? "",
          deadline: formatDateTimeLocal(task.deadline),
          priority: task.priority ?? "MEDIUM",
          status: task.completed ? "COMPLETED" : "OPEN",
          categoryId: task.categoryId ?? "",
        });

        if (task.categoryId) {
          const { data: category } = await api.get(
            `/categories/${task.categoryId}`,
          );

          setCategoryName(category.name ?? "");
        } else {
          setCategoryName("");
        }
      } catch (err) {
        setError(getErrorMessage(err, "Unable to load task."));
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchTaskDetails();
    }
  }, [id]);

  const handleSubmit = async (data) => {
    if (!userId) {
      setError("Unable to identify the current user.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const updateData = {
        description: data.description,
        deadline: data.deadline,
        priority: data.priority,
        completed: data.status === "COMPLETED",
      };

      await api.patch(`/users/${userId}/tasks/${id}`, updateData);

      navigate("/home");
    } catch (err) {
      setError(getErrorMessage(err, "Failed to update task."));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <section className="task-wrapper">
        <p>Loading task...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="task-wrapper">
        <p className="error">Failed to load task: {error}</p>
      </section>
    );
  }

  if (!formData) {
    return (
      <section className="task-wrapper">
        <p className="error">Task not found.</p>
      </section>
    );
  }

  return (
    <>
      <Navbar />
      <TaskForm
        initialData={formData}
        title="Update Task"
        submitText="Update"
        submittingText="Updating..."
        submitting={submitting}
        showEditableTitle={false}
        showEditableCategory={false}
        categoryName={categoryName}
        onSubmit={handleSubmit}
      />
    </>
  );
};

export default TaskUpdate;
