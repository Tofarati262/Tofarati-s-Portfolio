import { useState, useEffect } from 'react'
import Tofarati from './assets/Tofarati.png'
import './App.css'
import { FaTools } from "react-icons/fa";
import { BiSolidPhoneCall } from "react-icons/bi";
import { FaPerson } from "react-icons/fa6";

import ESP32 from './assets/Project Thumbnails/ESP32.png'
import Fligthplotter from './assets/Project Thumbnails/FlightPlotter.png'
import Easysketch from './assets/Project Thumbnails/EasySketch.png'
import drillguide from './assets/Project Thumbnails/drillguide.png'

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.title = "Tofarati Olofin"; // ✅ tab name
  }, []);

  const projects = [
    {
      title: "ESP32 Scientific Calculator",
      image: ESP32,
      description: "IoT project with ESP32 for embedded systems.",
      link: "#"
    },
    {
      title: "Flight Plotter",
      image: Fligthplotter,
      description: "A tool for visualizing drone flight paths.",
      link: "#"
    },
    {
      title: "EasySketch",
      image: Easysketch,
      description: "Educational prototyping and sketching kit.",
      link: "#"
    },
    {
      title: "Adjustable Drill Guide",
      image: drillguide,
      description: "Mechanical fixture for precision drilling.",
      link: "#"
    }
  ];

  return (
    <>
      <div>
        <h1>Tofarati Olofin</h1>
        <img src={Tofarati} className='Tofarati' alt="Tofarati's photo" />

        {/* Navbar icons */}
        <div className='Navbar'>
          <FaTools className='icon1'/>
          <BiSolidPhoneCall className='icon2'/>
          <FaPerson className='icon3'/>
        </div>

        {/* Projects Section */}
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
      </div>
    </>
  )
}

export default App
