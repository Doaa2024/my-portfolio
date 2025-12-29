import "./Projects.css";
import Splide from "@splidejs/splide";
import "@splidejs/splide/css";
import { useEffect } from "react";
import { useFadeInOnScroll } from "../hooks/useFadeInOnScroll";
import advisingSystem from "../assets/images/advisingSystem.png";
import makeup from "../assets/images/makeup.png";
import clothing from "../assets/images/clothing.png";
import menu from "../assets/images/menu.png";
import clinicMG from "../assets/images/clinicMG.png";
import UMS from "../assets/images/UMS.png";
const projectsData = [
  {
    id: 1,
    image: advisingSystem,
    title: "Student Advising System",
    subtitle:
      "This my senior project that I worked on and grant the first place. It is a full system that helps students to choose their courses automatically based on their preferences and academic history.",
    videoUrl: "https://youtu.be/vit_DVH3vgM",
  },
  {
    id: 2,
    image: makeup,
    title: "Makeup E-commerce Website",
    subtitle:
      "E-commerce website for makeup products, built with creativity and style. It features a user-friendly interface, responsive design & all features of an E-commerce site.",
  },
  {
    id: 3,
    image: UMS,
    title: "University Management System",
    subtitle:
      "Full university management system that handles student records, course management, faculty administration, and scheduling.The system includes a student,secretary,dean,president,branch president & professor sites.",
  },
  {
    id: 4,
    image: clinicMG,
    title: "Clinic Management System",
    subtitle:
      "A comprehensive clinic management system that streamlines patient records, appointments, and billing processes for efficient healthcare delivery.It offers an intuitive interface for staff (doctor, secretary & admin) to manage daily operations effectively.",
  },
  {
    id: 5,
    image: clothing,
    title: "Clothing E-commerce Website",
    subtitle:
      "A stylish clothing e-commerce website offering a seamless shopping experience. It includes an admin panel to control the items and orders easily.",
  },
  {
    id: 6,
    image: menu,
    title: "Restaurant Menu Website, with Admin Panel",
    subtitle:
      "A restaurant menu website that always the user to browse the menu easily. Also, it includes an admin panel to manage the menu items & control all the website.",
  },
];

export function Projects() {
  const ref = useFadeInOnScroll();

  useEffect(() => {
    const splide = new Splide(".splide-projects", {
      type: "loop",
      perPage: 3,
      perMove: 1,
      gap: "20px",
      arrows: true,
      pagination: false,
      drag: true,
      autoplay: false,
      breakpoints: {
        768: {
          perPage: 1,
          perMove: 1,
        },
        900: {
          perPage: 2,
          perMove: 1,
        },
      },
    });

    splide.mount();
  }, []);

  return (
    <section id="projects" ref={ref} className="fade-in-section projectsMain">
      <h1 className="projectHeader">Projects</h1>
      <p className="projectSubtitle">Some of my recent work</p>
      <div className="splide splide-projects">
        <div className="splide__track">
          <ul className="splide__list">
            {projectsData.map((project) => (
              <li key={project.id} className="splide__slide">
                <div className="projectCard">
                  <div className="projectImage">
                    <img src={project.image} alt={project.title} />
                  </div>
                  <div className="projectContent">
                    <h3 className="projectTitle">{project.title}</h3>
                    <p className="projectDescription">{project.subtitle}</p>
                    {project.videoUrl && (
                      <a
                        href={project.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="videoLink"
                      >
                        Watch Video
                      </a>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
