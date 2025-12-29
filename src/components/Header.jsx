import { useEffect, useState } from "react";
import "./Header.css";
import pic from "../assets/images/profile.png";
import { AiFillHome, AiOutlineMail } from "react-icons/ai";
import { FaUser, FaProjectDiagram } from "react-icons/fa";
import { MdWork } from "react-icons/md";
import { useActiveSection } from "../hooks/useActiveSection";

export function Header() {
  const phrases = ["an engineer", "web developer", "Full stack"];
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [show, setShow] = useState(true);
  const [open, setOpen] = useState(0);
  const activeSection = useActiveSection();
  useEffect(() => {
    const interval = setInterval(() => {
      // First, remove the active class to reset animation
      setShow(false);
      // Wait a tiny bit before re-adding the class to restart typing
      setTimeout(() => {
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        setShow(true);
      }, 500); // 50ms is enough to reset animation
    }, 5500);
    return () => clearInterval(interval);
  }, []);
  return (
    <>
      <div className="headerWrapper">
        <div className="navBottom">
          <button className="sliderActivation" onClick={() => setOpen(1)}>
            ☰
          </button>
          <p className={`typing ${show ? "active" : ""}`}>
            I am{" "}
            <span className="underlinePhrases">
              {phrases[currentPhraseIndex]}
            </span>
          </p>
        </div>

        <ul className="headerList">
          <li className={activeSection === "home" ? "active" : ""}>
            <a href="#home">Home</a>
          </li>
          <li className={activeSection === "about" ? "active" : ""}>
            <a href="#about">About me</a>
          </li>
          <li className={activeSection === "skills" ? "active" : ""}>
            <a href="#skills">Skills</a>
          </li>
          <li className={activeSection === "projects" ? "active" : ""}>
            <a href="#projects">Projects</a>
          </li>
          <li className={activeSection === "contact" ? "active" : ""}>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </div>
      <div className={`initial ${open ? "activation" : ""}`}>
        <button className="navRemover" onClick={() => setOpen(0)}>
          X
        </button>
        <div className="navImageContainer">
          <div className="navImageOuter">
            <img src={pic} className="navImage" />
          </div>
          <p className="textUnderImage">Eng.Doaa Khashab</p>
        </div>
        <ul className="newList">
          <li className={activeSection === "home" ? "active" : ""}>
            <a href="#home">
              <span className="listIcon">
                <AiFillHome />
              </span>
              Home
            </a>
          </li>

          <li className={activeSection === "about" ? "active" : ""}>
            <a href="#about">
              <span className="listIcon">
                <FaUser />
              </span>
              About me
            </a>
          </li>

          <li className={activeSection === "skills" ? "active" : ""}>
            <a href="#skills">
              <span className="listIcon">
                <MdWork />
              </span>
              Skills
            </a>
          </li>

          <li className={activeSection === "projects" ? "active" : ""}>
            <a href="#projects">
              <span className="listIcon">
                <FaProjectDiagram />
              </span>
              Projects
            </a>
          </li>

          <li className={activeSection === "contact" ? "active" : ""}>
            <a href="#contact">
              <span className="listIcon">
                <AiOutlineMail />
              </span>
              Contact
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
