import Navbar from "./Navbar";

const Contact = () => {
  return (
    <>
      <Navbar />
      <section className="contact-wrapper task-wrapper | flex flex-dir-col aic jcc">
        <h2>Contact</h2>
        <div className="task">
          <p>
            This is a small application developed using Spring Boot and React to
            showcase my skills and abilities in full-stack web development. For
            any inquiries or support, please reach out to me at
            <span> </span>
            <a href="mailto:ankitaparulekar8@gmail.com">
              ankitaparulekar8@gmail.com
            </a>
            <span>. </span>
            Thanks for visiting !
          </p>
        </div>
      </section>
    </>
  );
};

export default Contact;
