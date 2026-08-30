import { useState } from "react";

const INITIAL_FORM_DATA = {
  title: "",
  description: "",
  deadline: "",
  priority: "MEDIUM",
  status: "OPEN",
  categoryId: "",
};

const TaskForm = ({
  initialData = INITIAL_FORM_DATA,
  title = "Task",
  submitText = "Submit",
  submittingText = "Submitting...",
  submitting = false,
  onSubmit,
  showEditableTitle = false,
  showEditableCategory = false,
  showStatus = true,
  categoryName = "",
  categories = [],
}) => {
  const [formData, setFormData] = useState(initialData);

  const handleChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <section className="task-wrapper | flex aic jcc flex-dir-col">
      <h2>{title}</h2>
      <form
        onSubmit={handleSubmit}
        className="task-form task | flex jcc flex-dir-col"
      >
        <p>
          <b>Title</b>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={showEditableTitle ? handleChange : undefined}
            disabled={!showEditableTitle}
            readOnly={!showEditableTitle}
            required={showEditableTitle}
          />
        </p>
        <p>
          <b>Category</b>
          {showEditableCategory ? (
            <select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              required
            >
              <option value="">Select category</option>
              {categories.map(({ id, name }) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          ) : (
            <input type="text" value={categoryName} disabled readOnly />
          )}
        </p>
        <p>
          <b>Description</b>
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </p>
        <p>
          <b>Deadline</b>
          <input
            type="datetime-local"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <b>Priority</b>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>
        </p>
        {showStatus && (
          <p>
            <b>Status</b>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="OPEN">OPEN</option>
              <option value="COMPLETED">COMPLETED</option>
            </select>
          </p>
        )}
        <div className="task-buttons">
          <button className="width-100" type="submit" disabled={submitting}>
            {submitting ? submittingText : submitText}
          </button>
        </div>
      </form>
    </section>
  );
};

export default TaskForm;
