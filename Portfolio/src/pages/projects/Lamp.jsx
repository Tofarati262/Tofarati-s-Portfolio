import { Canvas, Picture, Text, Title } from '../../components/Canvas'
import { CadLink, HomeLink } from '../../components/Links'

export default function Lamp({ project }) {
  return (
    <Canvas>
      <Title x={352.5} y={132} size={24}>IKEA LAMP ASSEMBLY CAD RECONSTRUCTION</Title>
      <HomeLink x={1118.9} y={9.2} w={50.2} gap={10} shift={1.5} size={20} />
      <CadLink href={project.cadFiles} x={1117.8} y={109.6} w={50.2} gap={9.5} shift={-0.5} size={16} />
      <Picture src="project4/drawing.webp" alt="Assembly drawing of the lamp with its parts list" x={256.1} y={191.6} w={495.9} />
      <Picture src="project4/lamp.webp" alt="The real lamp" x={840.2} y={191.6} w={125} />
      <Picture src="project4/cad.webp" alt="The lamp rebuilt in SolidWorks" x={783.8} y={359.6} w={228.5} />
      <Text centered x={369.3} y={567.6} size={12} line={1.25} w={518}>
        <p>
          The goal of this project was to reverse engineer an IKEA desk lamp by recreating every
          part and the full assembly in SolidWorks. Each part was measured with calipers and rulers,
          then modeled and assembled to match the real lamp.
        </p>
        <p>
          The main challenge was making the arm move like the real one. Concentric mates solved this
          by limiting the joints to their real range. The final model has 18 parts and matches the
          lamp’s overall dimensions within 0.2 inches of tolerance.
        </p>
      </Text>
    </Canvas>
  )
}
