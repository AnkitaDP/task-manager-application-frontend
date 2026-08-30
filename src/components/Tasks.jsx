import { useEffect, useState } from "react";
import TaskItem from "./TaskItem";
import api from "/src/api/axiosInstance.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowDownShortWide,
  faArrowUpWideShort,
} from "@fortawesome/free-solid-svg-icons";

const SORT_OPTIONS = [
  { value: "createdAt", label: "Created On" },
  { value: "title", label: "Title" },
  { value: "description", label: "Description" },
  { value: "deadline", label: "Deadline" },
  { value: "priority", label: "Priority" },
];

const COMPLETION_OPTIONS = [
  { value: "all", label: "All" },
  { value: "true", label: "Completed" },
  { value: "false", label: "Open" },
];

const PRIORITY_OPTIONS = [
  { value: "all", label: "All" },
  { value: "LOW", label: "Low" },
  { value: "MEDIUM", label: "Medium" },
  { value: "HIGH", label: "High" },
];

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message ||
  error.response?.data ||
  error.message ||
  fallback;

const Tasks = () => {
  const [taskItems, setTaskItems] = useState([]);
  const [categories, setCategories] = useState([]);

  const [sortBy, setSortBy] = useState("createdAt");
  const [ascending, setAscending] = useState(true);

  const [isCompleted, setIsCompleted] = useState("all");
  const [priority, setPriority] = useState("all");
  const [categoryId, setCategoryId] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get("/categories");
        setCategories(data);
      } catch (err) {
        setError(getErrorMessage(err, "Failed to load categories."));
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        setError("");

        const username = sessionStorage.getItem("username");

        if (!username) {
          throw new Error("User is not logged in.");
        }

        const { data: user } = await api.get(
          `/users/email/${encodeURIComponent(username)}`,
        );

        const { data: tasks } = await api.get(`/users/${user.id}/tasks`, {
          params: {
            sortBy,
            ascending,
            isCompleted,
            priority,
            categoryId,
          },
        });

        setTaskItems(tasks);
      } catch (err) {
        setError(getErrorMessage(err, "Failed to load tasks."));
        setTaskItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [sortBy, ascending, isCompleted, priority, categoryId]);

  const handleDelete = (deletedTaskId) => {
    setTaskItems((prevTasks) =>
      prevTasks.filter(({ id }) => id !== deletedTaskId),
    );
  };

  const handleSortByChange = ({ target: { value } }) => {
    setSortBy(value);
  };

  const handleOrderChange = ({ target: { checked } }) => {
    setAscending(checked);
  };

  const handleCompletionChange = ({ target: { value } }) => {
    setIsCompleted(value);
  };

  const handlePriorityChange = ({ target: { value } }) => {
    setPriority(value);
  };

  const handleCategoryChange = ({ target: { value } }) => {
    setCategoryId(value);
  };

  if (loading) {
    return (
      <section className="tasks-wrapper">
        <p>Loading tasks...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="tasks-wrapper">
        <p className="error">Failed to load tasks: {error}</p>
      </section>
    );
  }

  return (
    <section className="tasks-wrapper">
      <h2>Tasks</h2>
      <div className="sorting-and-filtering | flex aic jcsb">
        <div className="task-sorting | flex aic">
          <label>
            <span>Sort By</span>
            <select value={sortBy} onChange={handleSortByChange}>
              {SORT_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className="sorting-icon">
            <input
              type="checkbox"
              checked={ascending}
              onChange={handleOrderChange}
            />
            <FontAwesomeIcon
              className="icon-sort"
              icon={ascending ? faArrowDownShortWide : faArrowUpWideShort}
            />
          </label>
        </div>
        <div className="task-filtering | flex aic">
          <label>
            <span>Status</span>
            <select value={isCompleted} onChange={handleCompletionChange}>
              {COMPLETION_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Priority</span>
            <select value={priority} onChange={handlePriorityChange}>
              {PRIORITY_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Category</span>
            <select value={categoryId} onChange={handleCategoryChange}>
              <option value="all">All</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      {taskItems.length === 0 ? (
        <p>No tasks available !</p>
      ) : (
        <ul className="flex | flex-dir-col jcc">
          {taskItems.map((task) => (
            <li
              className={`task-item flex | flex-dir-col jcc ${task.completed ? "completed" : "open"}`}
              key={task.id}
            >
              <TaskItem taskData={task} onDelete={handleDelete} />
              <span
                className={
                  task.completed ? "task-status completed" : "task-status open"
                }
              >
                {task.completed ? "Completed" : "Open"}
              </span>
              <span
                className={
                  "priority-indicator bg-" +
                  (task.priority === "HIGH"
                    ? "red"
                    : task.priority === "MEDIUM"
                      ? "orange"
                      : "green")
                }
              >
                {task.priority}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default Tasks;
