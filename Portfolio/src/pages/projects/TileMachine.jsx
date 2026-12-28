import { Canvas, Picture, Text, Title } from '../../components/Canvas'
import { CodeLink, DemoLink, HomeLink } from '../../components/Links'

export default function TileMachine({ project }) {
  return (
    <Canvas>
      <Title x={18} y={4.2} size={24}>Armored Tile Mounting Machine</Title>
      <HomeLink x={1119.3} y={9.5} w={50.7} gap={2.6} shift={1.6} size={20} />
      <Picture src="project3/prototype.webp" alt="The prototype, with black tiles mounted on an MDF board" x={34.8} y={76} w={450.9} />
      <Text x={56} y={303.9} size={14} w={460}>
        <p>
          Designed and CAD-modeled a vehicle-mounted automated armor tile-layering machine with
          impact-absorbing tiles and tile-placement mechanisms, enabling accurate grid-based
          installation of armor to protect critical assets like base walls, cars, trucks and
          buildings.
        </p>
      </Text>
      <Picture src="project3/cad.webp" label="SolidWorks CAD Assembly" above x={38} y={410.8} w={372.8} gap={3.3} shift={-4.8} size={14} />
      <CodeLink href={project.github} x={56} y={691.7} w={71.8} gap={19.5} shift={19} size={20} />
      <DemoLink href={project.youtube} x={262.9} y={706.4} w={69.7} gap={22.6} shift={10} size={20} />
      <Text x={862.7} y={104.2} size={32}><h2>Application</h2></Text>
      <Picture src="project3/concept.webp" alt="A truck feeding armor tiles along its side with a rack and pinion" x={768.7} y={166.1} w={317.8} />
      <Text x={689.5} y={456} size={14} w={459.5}>
        <p>
          The goal of this project was to design an electromechanical armor system that replaces its
          own damaged tiles after a blast or bullet impact. My role covered mechanical system design
          and electronics integration.
        </p>
        <p>
          Breakable clips hold each armor tile in place. When a clip breaks, the damaged tile
          releases and the one above slots into its place, while a motor-driven rack and pinion
          feeds in new tiles. An Arduino Mega controls the system through a motor driver, using an
          ultrasonic sensor to detect tile feeding and an inertial measurement unit (IMU) for system
          stabilization.
        </p>
        <p>
          The prototype used 3D printed PLA parts mounted on an MDF board that simulated a wall.
        </p>
        <p>
          There were two main challenges: failed prints and unreliable tile detection. Applying glue
          stick to the print bed improved adhesion and reduced failures. Remounting the ultrasonic
          sensor at a better angle let it detect each tile as it was fed in.
        </p>
      </Text>
    </Canvas>
  )
}
