import "./Hero.css";
import "animate.css";
import { useFadeInOnScroll } from "../hooks/useFadeInOnScroll";

export function Hero() {
  const ref = useFadeInOnScroll();

  return (
    <div id="home" ref={ref} className="fade-in-section hero">
      <div className="background-circles">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <h1 className="hero-title">Hi, I'm Doaa Khashab</h1>
      <p className="hero-subtitle">
        A Communication Engineer & A Full Stack Developer.
        <br /> I build responsive and dynamic web applications.
      </p>

      <div className="hero-actions">
        <a href="#projects" className="hero-btn">
          View Projects
        </a>
        <a href="#contact" className="hero-btn outline">
          Contact Me
        </a>
      </div>
    </div>
  );
}
