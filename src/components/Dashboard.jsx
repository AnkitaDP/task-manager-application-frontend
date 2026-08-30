import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Tasks from "./Tasks";

const Dashboard = () => {
  return (
    <>
      <section className="dashboard-wrapper">
        <Navbar />
        <div className="dashboard-body-wrapper">
          <div className="button-container">
            <Link to="/home/tasks">
              <button>Create Task</button>
            </Link>
          </div>
          <Tasks />
        </div>
      </section>
    </>
  );
};

export default Dashboard;
