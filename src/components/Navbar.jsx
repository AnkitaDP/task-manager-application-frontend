import { Link } from "react-router-dom";
import "./App.css";
import { useNavigate } from "react-router-dom";

const Navbar = ({ items = ["Home", "About", "Contact", "Profile"] }) => {
  const navigate = useNavigate();
  const handleLogout = () => {
    sessionStorage.removeItem("username");
    sessionStorage.removeItem("password");
    navigate("/login");
  };
  return (
    <>
      <nav className="nav-wrapper | flex aic jcc">
        <ul className="navbar | flex aic jcsb">
          {items.map((item, index) => (
            <li key={index}>
              <Link style={{ color: "white" }} to={"/" + item.toLowerCase()}>
                {item}
              </Link>
            </li>
          ))}
          <button onClick={handleLogout}>Logout</button>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
