import { Canvas, Text, Title } from '../components/Canvas'
import { HomeLink } from '../components/Links'

export default function NotFound() {
  return (
    <Canvas>
      <Title x={14} y={13} size={24}>Page not found</Title>
      <HomeLink x={1110} y={11} w={51} gap={10} shift={1.5} size={20} />
      <Text x={14} y={100} size={14}><p>There is nothing at this address.</p></Text>
    </Canvas>
  )
}
