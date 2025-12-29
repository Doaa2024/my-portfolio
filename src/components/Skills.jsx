import "./Skills.css";
import { useFadeInOnScroll } from "../hooks/useFadeInOnScroll";

export function Skills() {
  const ref = useFadeInOnScroll();

  return (
    <section id="skills" ref={ref} className="fade-in-section main">
      <h2 className="mainHeader">My Skills</h2>
      <h4 className="subtitle">
        Worked as a Communication Engineer and Full Stack Developer, building
        responsive and dynamic web applications.
      </h4>
      <div className="skillsContainer">
        <p className="singleSkill">Laravel</p>
        <p className="singleSkill">React</p>
        <p className="singleSkill"> PHP</p>
        <p className="singleSkill">CSS</p>
        <p className="singleSkill">HTML</p>
        <p className="singleSkill">JavaScript</p>
        <p className="singleSkill">Bootstrap</p>
        <p className="singleSkill">Git</p>
        <p className="singleSkill">GitHub</p>
        <p className="singleSkill">MySQL</p>
        <p className="singleSkill">Networking</p>
      </div>
    </section>
  );
}
