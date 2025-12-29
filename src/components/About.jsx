import "./About.css";
import "animate.css";
import { useFadeInOnScroll } from "../hooks/useFadeInOnScroll";
import { FaGraduationCap, FaUserTie, FaCode } from "react-icons/fa";

export function About() {
  const ref = useFadeInOnScroll();

  return (
    <section id="about" ref={ref} className="fade-in-section">
      <div className="about">
        <h2>About Me</h2>
        <p>
          I am Doaa Khashab, a Communication Engineer and Full-Stack Developer
          with a strong academic record, graduating with a 3.97 GPA—one of the
          highest in my cohort.I have granted the first place in the Engineering
          Exhibition for my senior project "Personalized & Automated University
          Advising System ". With a solid foundation in communication systems,
          networking, and modern web technologies, I am passionate about
          building efficient, responsive solutions that combine engineering
          precision with intuitive user experiences.
        </p>
        <div>
          <p>
            <FaGraduationCap className="icon" /> B.Sc. in Communication
            Engineering — 3.97 GPA
          </p>
          <p>
            <FaUserTie className="icon" /> IT Administrator & Student Supervisor
            @ AlHadaya-School
          </p>
          <p>
            <FaCode className="icon" /> Software Engineer Intern @ Violet
            Programming
          </p>
          <p>
            <FaCode className="icon" /> Software Engineer Intern @ Xpertbot
          </p>
        </div>
      </div>
    </section>
  );
}
