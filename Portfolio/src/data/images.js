const files = import.meta.glob('../assets/**/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
})

export const image = (name) => files[`../assets/${name}`]
