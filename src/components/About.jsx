import Navbar from "./Navbar";

const About = () => {
  return (
    <>
      <Navbar />
      <section className="about-wrapper task-wrapper | flex flex-dir-col aic jcc">
        <h2>About</h2>
        <div className="task">
          <p>
            This is a simple task management application built with React and
            Spring Boot. It allows users to create, update, and delete tasks, as
            well as manage their profiles. The application uses a RESTful API to
            handle data persistence and retrieval. Authentication is implemented
            to ensure that only registered users can access their tasks and
            profile information. The user interface is designed to be intuitive
            and user-friendly, providing a seamless experience for managing
            tasks efficiently. Feel free to explore the features and provide
            feedback for further improvements. Thank you for using our task
            management application !
          </p>
        </div>
      </section>
    </>
  );
};

export default About;
