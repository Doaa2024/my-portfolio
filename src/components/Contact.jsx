import "./Contact.css";
import { BsLinkedin, BsEnvelopeFill } from "react-icons/bs";
import { useFadeInOnScroll } from "../hooks/useFadeInOnScroll";

export function Contact() {
  const ref = useFadeInOnScroll();

  return (
    <section id="contact" ref={ref} className="fade-in-section contact-section">
      <h2 className="contact-title">Contact Me</h2>

      <p className="contact-text">
        I always welcome new opportunities and collaborations. Feel free to
        reach out!
      </p>

      <div className="contact-links">
        <a href="mailto:doaakhashab32@gmail.com">
          <span>
            <BsEnvelopeFill /> Email
          </span>
        </a>
        <a
          href="https://www.linkedin.com/in/doaa-khashab-11a049304?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
          target="_blank"
          rel="noreferrer"
        >
          <span>
            <BsLinkedin /> &nbsp;LinkedIn
          </span>
        </a>
      </div>
    </section>
  );
}
