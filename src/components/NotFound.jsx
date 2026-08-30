import { Link } from "react-router-dom";
import Button from "./Button";

const NotFound = () => {
  return (
    <>
      <div style={{ margin: "50px" }}>
        <p style={{ margin: "20px 0" }}>
          The page you are looking doesn't exist !
        </p>
        <Link to="/home">
          <Button>Go Home</Button>
        </Link>
      </div>
    </>
  );
};

export default NotFound;
