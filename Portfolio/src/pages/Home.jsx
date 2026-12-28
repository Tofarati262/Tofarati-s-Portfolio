import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, PictureLink } from '../components/Canvas'
import { useRandomBounce } from '../components/useRandomBounce'
import { image } from '../data/images'
import { projects } from '../data/projects'

// Where each project's picture and name sit on the canvas.
const spots = [
  { x: 126, y: 303.3, w: 139.3, gap: 34, shift: 25.1, size: 12 },
  { x: 473.4, y: 303.3, w: 277.7, gap: 34, shift: -12.3, size: 12 },
  { x: 920.1, y: 336.1, w: 240.8, gap: 44.2, shift: 10.8, size: 12 },
  { x: 49.2, y: 580.9, w: 292, gap: 19.6, shift: -3.6, size: 12 },
  { x: 494.8, y: 581.5, w: 253.7, gap: 52.1, shift: -36.1, size: 12 },
  { x: 974.4, y: 580.6, w: 154.7, gap: 48.6, shift: 10.8, size: 12 },
]

export default function Home() {
  const canvas = useRef(null)
  useRandomBounce(canvas, '.tile img')

  return (
    <Canvas ref={canvas} className="home">
      <div className="at folder folder-red" style={{ '--x': 18.4, '--y': 7.2, backgroundImage: `url(${image('icons/folder-red.webp')})` }}>
        <a href="https://www.linkedin.com/in/tofaratiolofin/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://github.com/Tofarati262" target="_blank" rel="noopener noreferrer">Github</a>
      </div>
      <div className="at picture hero" style={{ '--x': 543, '--y': 35.9, '--w': 113.7, '--gap': 13.7, '--shift': -5.6, '--size': 24 }}>
        <img src={image('home/tofarati.webp')} alt="" />
        <h1 className="label">Tofarati Olofin</h1>
      </div>
      <Link to="/about" className="at folder folder-blue" style={{ '--x': 1115.8, '--y': 11.3, backgroundImage: `url(${image('icons/folder-blue.webp')})` }}>
        About Me
      </Link>

      {projects.map((project, i) => (
        <PictureLink key={project.path} className="tile" to={project.path} src={project.cover} label={project.title} {...spots[i]} />
      ))}
    </Canvas>
  )
}
