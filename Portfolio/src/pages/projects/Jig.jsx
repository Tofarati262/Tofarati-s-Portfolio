import { Canvas, Picture, Text, Title } from '../../components/Canvas'
import { CadLink, HomeLink } from '../../components/Links'

export default function Jig({ project }) {
  return (
    <Canvas>
      <Title x={25.6} y={21.8} size={24}>ADJUSTABLE JIG</Title>
      <HomeLink x={1111.6} y={22.5} w={50.2} gap={10} shift={1.5} size={20} />
      <CadLink href={project.cadFiles} x={1111.6} y={135.1} w={50.2} gap={9.4} shift={-0.5} size={16} />
      <Picture src="project5/cad.webp" alt="CAD model of the jig and its screws" x={18.7} y={85.5} w={437.1} />
      <Text x={26.6} y={345.9} size={12} line={1.25} w={521.8}>
        <p>
          This low-cost adjustable drill jig supports drilling and tapping for door hinge
          installation. It was designed for a door manufacturer whose technicians had to hold the
          jig and drill at the same time, making the work awkward and prone to error. Problems on
          the production floor could cause delays lasting from hours to days.
        </p>
        <p>
          The jig clamps to the door, leaving both hands free to control the drill, and adjusts to
          fit different hinge heights or door thicknesses. The goal was to make hinge installation
          faster and more consistent and reduce production delays.
        </p>
      </Text>
      <Text x={620.3} y={187.1} size={20}><h2>Concept Design Sketches</h2></Text>
      <Picture src="project5/prototype.webp" alt="Prototype of the jig on a black surface" x={613.1} y={231.3} w={232.3} />
      <Picture src="project5/in-use.webp" alt="The jig clamped to a countertop" ratio="341 / 288" x={866.9} y={231.3} w={349} />
      <Picture src="project5/drawing.webp" alt="Dimensioned drawing of the jig" label="2D DRAFT" x={7.2} y={493.3} w={357.2} gap={3.9} shift={-16.9} size={20} />
      <Picture src="project5/dovetail.webp" alt="Dovetail slide detail: angled walls stop the drill bar from pulling out" x={363.4} y={501.5} w={380.8} />
      <Text x={742.1} y={554.7} size={12} line={1.25} w={476.8}>
        <p>
          My main role was mechanical design, with a focus on using 3D printing to keep the jig
          low-cost and adjustable. The jig was modeled in Onshape and made using FDM 3D printing.
          Felt lining inside the housing prevents it from scratching the door during drilling.
        </p>
      </Text>
      <Text x={742.1} y={659.1} size={12} line={1.25} w={474.8}>
        <p>
          The hardest part was creating a sliding design that could adjust along the Y-axis without
          gears or rails. Inspired by Japanese joinery, the solution uses a sliding dovetail that
          lets the jig move smoothly into position. Screws then clamp it in place to keep it steady
          while drilling.
        </p>
      </Text>
    </Canvas>
  )
}
