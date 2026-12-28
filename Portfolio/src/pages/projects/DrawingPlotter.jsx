import { Canvas, Picture, Text, Title } from '../../components/Canvas'
import { CodeLink, DemoLink, HomeLink } from '../../components/Links'

export default function DrawingPlotter({ project }) {
  return (
    <Canvas>
      <Title x={12.8} y={13.7} size={24}>Remote Controlled Drawing Plotter</Title>
      <HomeLink x={1111.6} y={11.3} w={50.2} gap={10} shift={1.5} size={20} />
      <Picture src="project2/easysketch.webp" alt="The finished EasySketch on a school desk" x={18.4} y={83.9} w={438.1} />
      <Text x={18.4} y={378.4} size={14} w={520.8}>
        <p>
          This remote-controlled gantry plotter helps high school students with limited upper-body
          control take part in art class. Using a joystick and camera for gesture control, they can
          draw and erase on a board without holding a pen.
        </p>
        <p>
          I worked in a team of three and led the system integration and mechanical design. I chose
          a gantry because it allowed easy X and Y movement for drawing similar to a 3D printer. Two
          motors drive the Y-axis through pulleys, one drives the X-axis through a lead screw, and
          two servos operate the drawing and erasing tools. The frame is made from wood and MDF,
          with sheet metal covering the electronics and aluminum rods linking the tool holder to the
          drive system.
        </p>
        <p>
          The bearing holders, tool holder, pulley clips and screw coupler were designed in
          SolidWorks and 3D printed by me. We made the other parts using a band saw, mill and lathe.
        </p>
        <p>
          We had two main problems. The remote controller kept losing connection because loose wires
          shorted when touched, so we insulated them with electrical tape. The camera model also
          struggled to recognize facial gestures from people with darker skin. Brighter lighting
          helped, but it was only a workaround.
        </p>
        <p>
          The final prototype let users draw and control the machine with facial gestures. Next, I
          would secure the wiring with proper connectors and use a gesture model trained and tested
          on a wider range of skin tones.
        </p>
      </Text>
      <Text x={762.5} y={98} size={20}><h2>Concept Design Sketches</h2></Text>
      <Picture src="project2/sketch-mechanisms.webp" alt="Sketches of the carriage and retractable pen mechanisms" x={594.7} y={132} w={221.5} />
      <Picture src="project2/sketch-frame.webp" alt="Sketches of the frame, rails and wiring" x={852.6} y={148.4} w={327.5} />
      <CodeLink href={project.github} x={652} y={470.8} w={71.6} gap={31} shift={-3.1} size={20} />
      <DemoLink href={project.youtube} x={649.9} y={672.5} w={69.6} gap={41.2} shift={-7.7} size={20} />
      <Picture src="project2/circuit.webp" label="ELECTRONIC SCHEMATIC" x={809.6} y={471.9} w={370.5} gap={8} shift={7.7} size={20} />
    </Canvas>
  )
}
