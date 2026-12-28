import { Link } from 'react-router-dom'
import { Canvas, Picture, Text, Title } from '../components/Canvas'

export default function About() {
  return (
    <Canvas className="about">
      <Title x={469.7} y={32} w={288.7} size={17.3}>About Me</Title>
      <Picture src="home/tofarati.webp" x={548.6} y={107.8} w={126.1} />
      <Text x={469.7} y={317.6} w={288.7} size={11.55}>
        <p>
          I’m a third-year Mechanical Engineering and Computer Science student at the University of Ottawa.
          I love working at the intersection of hardware and software. Whether that’s designing parts in SolidWorks
          and programming in C++, Python, or JavaScript. I enjoy solving tough problems, building cool projects,
          and learning something new along the way.
        </p>
      </Text>
      <Link to="/homepage" className="at back" style={{ '--x': 581.3, '--y': 485, '--w': 63.5 }}>← Back</Link>
    </Canvas>
  )
}
