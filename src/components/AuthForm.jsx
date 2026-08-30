import { useState } from "react";
import { Link } from "react-router-dom";

const AuthForm = ({
  title,
  initialData,
  fields,
  submitText,
  submittingText,
  submitting = false,
  error = "",
  onSubmit,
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
    <section className="auth-wrapper task-wrapper | flex aic flex-dir-col">
      <form
        onSubmit={handleSubmit}
        className="auth-form task | flex flex-dir-col"
      >
        <h3 style={{ textAlign: "center" }}>{title}</h3>
        {fields.map(({ name, type = "text", label }) => (
          <div key={name}>
            <span>{label}</span>
            <input
              type={type}
              name={name}
              value={formData[name]}
              onChange={handleChange}
              required
            />
          </div>
        ))}
        {error && <p className="error">{error}</p>}
        &nbsp;
        <button type="submit" disabled={submitting}>
          {submitting ? submittingText : submitText}
        </button>
        <button className="button-2">
          <Link
            to={title === "Login" ? "/register" : "/login"}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            {title === "Login" ? "Register" : "Login"}
          </Link>
        </button>
      </form>
    </section>
  );
};

export default AuthForm;
