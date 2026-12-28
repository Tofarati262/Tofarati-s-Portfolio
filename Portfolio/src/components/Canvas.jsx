import { Link } from 'react-router-dom'
import { image } from '../data/images'

// Every page is drawn on the same 1228 by 823 canvas as the design mockups.
// x, y, w and size are in canvas units, and the canvas scales with the window.
// On small screens the positions are ignored and the items stack in order.

const place = ({ x, y, w, size, line = 1.21, gap, shift }) => ({
  '--x': x,
  '--y': y,
  '--w': w,
  '--size': size,
  '--line': line,
  '--gap': gap,
  '--shift': shift,
})

export function Canvas({ ref, className = '', children }) {
  return (
    <div className="frame">
      <main ref={ref} className={`canvas ${className}`}>{children}</main>
    </div>
  )
}

export function Title({ children, ...at }) {
  return <h1 className="at title" style={place(at)}>{children}</h1>
}

export function Text({ centered, children, ...at }) {
  return <div className={centered ? 'at text centered' : 'at text'} style={place(at)}>{children}</div>
}

// A picture with an optional label. `shift` moves the label sideways from the
// picture's centre, `gap` is the space between them, and `ratio` crops the
// picture from the top.
export function Picture({ src, alt = '', label, heading, above, ratio, ...at }) {
  const Label = heading ? 'h2' : 'span'
  return (
    <div className={above ? 'at picture above' : 'at picture'} style={place(at)}>
      {above && label && <Label className="label">{label}</Label>}
      <img src={image(src)} alt={alt} style={ratio && { aspectRatio: ratio, objectFit: 'cover', objectPosition: 'top' }} />
      {!above && label && <Label className="label">{label}</Label>}
    </div>
  )
}

// A picture and label that together link to a page (`to`) or a website (`href`).
export function PictureLink({ to, href, src, label, className = 'icon', ...at }) {
  const Tag = to ? Link : 'a'
  const target = to ? { to } : { href, target: '_blank', rel: 'noopener noreferrer' }
  return (
    <Tag {...target} className={`at picture ${className}`} style={place(at)}>
      <img src={image(src)} alt="" />
      <span className="label">{label}</span>
    </Tag>
  )
}
