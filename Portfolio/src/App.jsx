import { useState, useEffect } from 'react'
import Tofarati from './assets/Tofarati.png'
import './App.css'
import { FaTools } from "react-icons/fa";
import { BiSolidPhoneCall } from "react-icons/bi";
import { FaPerson } from "react-icons/fa6";
import { FaGithub, FaLinkedin } from "react-icons/fa";


import ESP32 from './assets/Project Thumbnails/ESP32.png'
import Fligthplotter from './assets/Project Thumbnails/FlightPlotter.png'
import Easysketch from './assets/Project Thumbnails/EasySketch.png'
import drillguide from './assets/Project Thumbnails/drillguide.png'

function App() {
  const [selectedIcon, setSelectedIcon] = useState("home");

  useEffect(() => {
    document.title = "Tofarati Olofin"; 
  }, []);

  const projects = [
    {
      title: "ESP32 Scientific Calculator",
      image: ESP32,
      description: "IoT calculator project with ESP32 for embedded systems.",
      link: "https://github.com/Tofarati262/ESP32-C6-CALCULATOR-PROTOTYPE-2"
    },
    {
      title: "Flight Plotter",
      image: Fligthplotter,
      description: "A tool for visualizing drone flight paths.",
      link: "https://github.com/Tofarati262/Flight_Path_Plotter"
    },
    {
      title: "EasySketch",
      image: Easysketch,
      description: "Educational prototyping and sketching kit.",
      link: "https://github.com/Tofarati262/REMOTE-CONTROLLED-DRAWING-TOOL"
    },
    {
      title: "Adjustable Drill Guide",
      image: drillguide,
      description: "Mechanical fixture for precision drilling.",
      link: "https://github.com/Tofarati262/Adjustable-Drill-Guide"
    }
  ];

  return (
    <div>
      {/* Show homepage only if no icon is selected */}
      {selectedIcon === "home" && (
        <>
          <h1>Tofarati Olofin</h1>
          <img src={Tofarati} className='Tofarati' alt="Tofarati's photo" />

          {/* Navbar */}
          <div className='Navbar'>
            <FaTools className='icon1' onClick={() => window.scrollTo({
              top: document.body.scrollHeight / 4,
              behavior: 'smooth'
            })
            }/>
            <BiSolidPhoneCall className='icon2' onClick={() => window.scrollTo({
              top: document.body.scrollHeight,
              behavior: 'smooth'
            })}/>
            <FaPerson className='icon3' onClick={() => setSelectedIcon("about")}/>
          </div>

          <section className='projects-section'>
            <div className='projects-grid'>
              {projects.map((project, index) => (
                <div className='project-card' key={index}>
                  <img src={project.image} alt={project.title} className='project-image'/>
                  <div className='project-content'>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <a href={project.link} className='project-link'>View Project →</a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className='contact-section'>
          <div className="social-icons">
           <a href="https://github.com/Tofarati262" target="_blank" rel="noopener noreferrer">
           <FaGithub size={60} />
          </a>
          <a href="http://linkedin.com/in/tofaratiolofin/" target="_blank" rel="noopener noreferrer">
          <FaLinkedin size={60} />
          </a>
          </div>
        </section>
        </>
      )}




      {/* About Page */}
      {selectedIcon === "about" && (
        <section className='about-section'>
          <h1>About Me</h1>
           <img src={Tofarati} className='Tofarati' alt="Tofarati's photo" />
          <p>
            I’m a third-year Mechanical Engineering and Computer Science student at the University of Ottawa. 
            I love working at the intersection of hardware and software. Whether that’s designing parts in SolidWorks 
            and programming in C++, Python, or JavaScript. I enjoy solving tough problems, building cool projects, 
            and learning something new along the way.
          </p>
          <button onClick={() => setSelectedIcon("home")} className="back-button">← Back</button>
        </section>
      )}
    </div>
  )
}

export default App
