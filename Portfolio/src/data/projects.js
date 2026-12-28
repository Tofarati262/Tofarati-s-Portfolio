// The project list for the homepage, and each project's links.
// The text and pictures of each project page are in src/pages/projects.
//
// `cover` is a path inside src/assets.

export const projects = [
  {
    path: '/project1',
    title: 'Scientific Calculator PCB Package Design and Firmware Code',
    cover: 'project1/pcb.webp',
    github: 'https://github.com/Tofarati262/ESP32-C6-CALCULATOR-PROTOTYPE-2',
    youtube: 'https://youtu.be/IbMCT5FYYWQ',
  },
  {
    path: '/project2',
    title: 'Remote Controlled Sketching Machine',
    cover: 'project2/easysketch.webp',
    github: 'https://github.com/Tofarati262/REMOTE-CONTROLLED-DRAWING-TOOL',
    youtube: 'https://youtu.be/zn2ht_giBzI',
  },
  {
    path: '/project3',
    title: 'Armored Tile Mounting Machine',
    cover: 'project3/prototype.webp',
    github: 'https://github.com/Tofarati262/Robotic-Tile-Layering-System-',
    youtube: 'https://youtu.be/mhdiNVb1XBM',
  },
  {
    path: '/project4',
    title: 'Ikea Lamp CAD Reconstruction',
    cover: 'project4/drawing.webp',
    cadFiles: 'https://github.com/Tofarati262/IKEA-LAMP-CAD',
  },
  {
    path: '/project5',
    title: 'ADJUSTABLE DRILL GUIDE',
    cover: 'project5/cad.webp',
    cadFiles: 'https://github.com/Tofarati262/Adjustable-Drill-Guide',
  },
  {
    path: '/project6',
    title: 'Drone Flight Path Python Application',
    cover: 'project6/logo.webp',
    github: 'https://github.com/Tofarati262/Flight_Path_Plotter',
  },
]

// Every page's address and browser-tab title. vite.config.js uses this list
// to give each page its own HTML file in the build.
export const pages = [
  { path: '/homepage', title: 'Tofarati Olofin' },
  { path: '/about', title: 'About Me | Tofarati Olofin' },
  ...projects.map(({ path, title }) => ({ path, title: `${title} | Tofarati Olofin` })),
]
