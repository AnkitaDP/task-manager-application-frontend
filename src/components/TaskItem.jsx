import { Link } from "react-router-dom";
import api from "/src/api/axiosInstance.js";

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message ||
  error.response?.data ||
  error.message ||
  fallback;

const TaskItem = ({ taskData, onDelete }) => {
  const { id, title, description, createdAt, deadline, completed, priority } =
    taskData;

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}"?`,
    );

    if (!confirmed) return;

    try {
      const username = sessionStorage.getItem("username");

      if (!username) {
        throw new Error("User is not logged in.");
      }

      const { data: user } = await api.get(`/users/email/${username}`);
      const userId = user.id;

      await api.delete(`/users/${userId}/tasks/${id}`);

      onDelete(id);
    } catch (error) {
      console.error("Failed to delete task:", error);

      alert(getErrorMessage(error, "Failed to delete task."));
    }
  };

  return (
    <>
      <p>{title}</p>
      <p>{createdAt ? new Date(createdAt).toLocaleString() : "N/A"}</p>
      <p>
        <b>Description: </b>
        {description || "N/A"}
      </p>
      <p>
        <b>Deadline: </b>
        <span
          className={
            deadline &&
            !completed &&
            new Date(deadline) < new Date() &&
            "red text-underline"
          }
        >
          {deadline ? new Date(deadline).toLocaleString() : "N/A"}
        </span>
      </p>
      <p>
        <b>Priority: </b>
        <span
          className={
            priority === "HIGH"
              ? "red"
              : priority === "LOW"
                ? "green"
                : "orange"
          }
        >
          {priority}
        </span>
      </p>
      <div className="task-buttons | flex aic">
        <Link to={`/home/tasks/${id}`}>
          <button className="button-2" type="button">
            Edit Task
          </button>
        </Link>
        <button type="button" onClick={handleDelete}>
          Delete Task
        </button>
      </div>
    </>
  );
};

export default TaskItem;
