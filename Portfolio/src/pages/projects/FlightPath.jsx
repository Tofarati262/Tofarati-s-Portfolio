import { Canvas, Picture, Text, Title } from '../../components/Canvas'
import { CodeLink, HomeLink } from '../../components/Links'

export default function FlightPath({ project }) {
  return (
    <Canvas>
      <Title x={14} y={13.2} size={24}>Drone Flight Path Python Application</Title>
      <HomeLink x={1110} y={11} w={51} gap={10.2} shift={1.5} size={20} />
      <Text x={14} y={101.6} size={14} w={527}>
        <p>
          A tool for visualizing drone flight paths.
        </p>
        <p>
          This Python application uses Pygame to create an interactive drawing environment. Draw a
          path inside the perimeter box, erase it, zoom in and out, and export the X and Y
          coordinates to a CSV file.
        </p>
      </Text>
      <Picture src="project6/logo.webp" alt="The application’s logo: a drone, a cursor and the word DRAW" x={114} y={280} w={320} />
      <CodeLink href={project.github} label="Python Code" x={881} y={120} w={72} gap={11.2} shift={0} size={20} />
      <Picture src="project6/interface.webp" label="Drawing Window" x={660} y={270} w={514} gap={15.2} shift={0} size={20} />
    </Canvas>
  )
}
