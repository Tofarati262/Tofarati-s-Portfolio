import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { pages, projects } from './data/projects'
import About from './pages/About'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Calculator from './pages/projects/Calculator'
import DrawingPlotter from './pages/projects/DrawingPlotter'
import FlightPath from './pages/projects/FlightPath'
import Jig from './pages/projects/Jig'
import Lamp from './pages/projects/Lamp'
import TileMachine from './pages/projects/TileMachine'
import './App.css'

const projectPages = {
  '/project1': Calculator,
  '/project2': DrawingPlotter,
  '/project3': TileMachine,
  '/project4': Lamp,
  '/project5': Jig,
  '/project6': FlightPath,
}

export default function App() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '')
    const page = pages.find((p) => p.path === path)
    document.title = page?.title ?? 'Tofarati Olofin'
    // Back and forward keep the browser's own scroll position.
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [pathname, navigationType])

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/homepage" replace />} />
      <Route path="/homepage" element={<Home />} />
      <Route path="/about" element={<About />} />
      {projects.map((project) => {
        const Page = projectPages[project.path]
        return <Route key={project.path} path={project.path} element={<Page project={project} />} />
      })}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
