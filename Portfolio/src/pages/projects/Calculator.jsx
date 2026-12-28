import { Canvas, Picture, Text, Title } from '../../components/Canvas'
import { CodeLink, DemoLink, HomeLink } from '../../components/Links'

export default function Calculator({ project }) {
  return (
    <Canvas>
      <Title x={7.2} y={9.1} size={24} w={499.8}>ESP32-C6 SCIENTIFIC CALCULATOR PCB AND PACKAGE DESIGN</Title>
      <HomeLink x={1108.8} y={8.2} w={51.3} gap={10.1} shift={1} size={20} />
      <Text x={7.2} y={101.3} size={14} w={547}>
        <p>
          This is a handheld device that performs scientific calculations, a macro pad and
          microcontroller. I built it end to end, from schematic to finished enclosure.
        </p>
        <p>
          I designed the schematic and 4-layer PCB in Altium around an ESP32, integrating a TFT LCD,
          button matrix, potentiometer, GPIO breakout, and Li Po charging using the
          MCP73831T-2ACI/OT integrated circuit.
        </p>
        <p>
          Four layers gave me solid ground planes, cleaner power distribution and simpler routing.
          The boards were fabricated by JLCPCB, and I soldered, assembled, and tested them by hand.
          I wrote the firmware in C++ to handle key scanning, the display, calculations and macro
          pad input. I designed the enclosure in Fusion 360 and 3D printed it in PLA, refining the
          fit over 5 different iterations.
        </p>
        <p>
          The hardest problem was Li Po charging. The charge LED stayed off, so I probed the circuit
          with a multimeter and found an electrical short and thermal heating issues. Adding
          capacitance close to the IC fixed it. The finished device charges reliably and runs
          calculator operations. Next, I would improve thermal management around the power planes.
        </p>
      </Text>
      <CodeLink href={project.github} x={794.7} y={141.7} w={71.9} gap={8.5} shift={5.1} size={20} />
      <DemoLink href={project.youtube} x={1098.6} y={155} w={69.8} gap={13.7} shift={-7.2} size={20} />
      <Picture src="project1/pcb.webp" label="4-Layer Altium PCB" above x={6.2} y={508.2} w={259.8} gap={5.8} shift={-35.9} size={20} />
      <Picture src="project1/assembly.webp" label="FUSION 360 ASSEMBLY EXPLODED VIEW" x={763.9} y={258.7} w={442.5} gap={10.6} shift={-3.1} size={20} />
      <Picture src="project1/schematic.webp" label="ALTIUM 2D ELECTRONIC SCHEMATIC" x={763.9} y={605.7} w={442.5} gap={10.6} shift={-11.3} size={20} />
    </Canvas>
  )
}
