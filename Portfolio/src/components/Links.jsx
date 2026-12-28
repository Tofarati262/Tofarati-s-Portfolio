import { PictureLink } from './Canvas'

export function HomeLink(at) {
  return <PictureLink to="/homepage" src="icons/folder-home.webp" label="Home" {...at} />
}

export function CadLink({ href, ...at }) {
  return <PictureLink href={href} src="icons/folder-red.webp" label="CAD FILES" {...at} />
}

export function CodeLink({ href, label = 'Firmware Code', ...at }) {
  return <PictureLink href={href} src="icons/github.webp" label={label} {...at} />
}

export function DemoLink({ href, ...at }) {
  return <PictureLink href={href} src="icons/youtube.webp" label="Project Demo" {...at} />
}
