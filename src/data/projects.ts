import type { Project } from '../types'

import { onlinePhotos } from './onlinePhotos'

export const projects: Project[] = [
  {
    id: 'courtyard-villa',
    title: 'Courtyard Villa',
    subtitle: 'A quiet sequence of light, stone, and shadow',
    location: 'Kochi, IN',
    year: '2026',
    status: 'Completed',
    area: '4,200 sq ft',
    roles: ['Architecture', 'Interiors', 'Landscape'],
    tags: ['Residential', 'Courtyard', 'Minimal'],
    cover: {
      src: onlinePhotos.courtyardCover,
      alt: 'Courtyard Villa cover photo',
      caption: 'Warm limestone tones with a shaded courtyard core.',
    },
    gallery: [
      {
        src: onlinePhotos.courtyard1,
        alt: 'Courtyard Villa gallery image 1',
        caption: 'Entry procession calibrated for privacy and calm.',
      },
      {
        src: onlinePhotos.courtyard2,
        alt: 'Courtyard Villa gallery image 2',
        caption: 'Timber screening for shade, rhythm, and warmth.',
      },
      {
        src: onlinePhotos.courtyard3,
        alt: 'Courtyard Villa gallery image 3',
        caption: 'Stair as a sculpted object in soft daylight.',
      },
      {
        src: onlinePhotos.courtyardCover,
        alt: 'Courtyard Villa gallery image 4',
        caption: 'Deep overhangs tuned for monsoon light and rain.',
      },
    ],
    overview:
      'Designed as a series of sheltered rooms around an open-to-sky courtyard, this home prioritizes quiet luxury: restrained material palettes, deep reveals, and a deliberate rhythm of light.',
    highlights: [
      'Courtyard-driven ventilation and daylight',
      'Large-format stone + timber accents',
      'Layered privacy from street to garden',
    ],
  },
  {
    id: 'obsidian-office',
    title: 'Obsidian Office',
    subtitle: 'A contemporary workplace with a gallery-like calm',
    location: 'Bengaluru, IN',
    year: '2025',
    status: 'Completed',
    area: '12,800 sq ft',
    roles: ['Architecture', 'Interiors', 'Brand Spatial'],
    tags: ['Commercial', 'Workplace', 'Dark'],
    cover: {
      src: onlinePhotos.officeCover,
      alt: 'Obsidian Office cover photo',
      caption: 'Dark volume with champagne highlights and linear glow.',
    },
    gallery: [
      {
        src: onlinePhotos.office1,
        alt: 'Obsidian Office gallery image 1',
        caption: 'Monolithic envelope, warm internal lighting.',
      },
      {
        src: onlinePhotos.office2,
        alt: 'Obsidian Office gallery image 2',
        caption: 'Client-facing reception with calibrated glow.',
      },
      {
        src: onlinePhotos.office3,
        alt: 'Obsidian Office gallery image 3',
        caption: 'Material library and display wall for presentations.',
      },
      {
        src: onlinePhotos.officeCover,
        alt: 'Obsidian Office gallery image 4',
        caption: 'Screening elements to soften large volumes.',
      },
    ],
    overview:
      'A premium workplace experience focused on clarity and focus. Dark, tactile surfaces are paired with warm metallic accents and a clean wayfinding strategy for clients and teams.',
    highlights: [
      'Reception + boardroom designed for client confidence',
      'Acoustic zoning for deep work + collaboration',
      'High-contrast palette with soft specular accents',
    ],
  },
  {
    id: 'ribbon-residence',
    title: 'Ribbon Residence',
    subtitle: 'A linear plan shaped by a single stone gesture',
    location: 'Trivandrum, IN',
    year: '2026',
    status: 'In Progress',
    area: '5,050 sq ft',
    roles: ['Architecture', 'Interiors'],
    tags: ['Residential', 'Linear', 'Stone'],
    cover: {
      src: onlinePhotos.ribbonCover,
      alt: 'Ribbon Residence cover photo',
      caption: 'A continuous band guiding structure and movement.',
    },
    gallery: [
      {
        src: onlinePhotos.ribbon1,
        alt: 'Ribbon Residence gallery image 1',
        caption: 'A continuous wall organizes room sequences.',
      },
      {
        src: onlinePhotos.ribbon2,
        alt: 'Ribbon Residence gallery image 2',
        caption: 'Roof geometry balancing shade and openness.',
      },
      {
        src: onlinePhotos.ribbon3,
        alt: 'Ribbon Residence gallery image 3',
        caption: 'Vertical circulation as a sculptural moment.',
      },
      {
        src: onlinePhotos.ribbonCover,
        alt: 'Ribbon Residence gallery image 4',
        caption: 'Evening ambience studies for outdoor edges.',
      },
    ],
    overview:
      'A single stone ribbon becomes the structural and spatial anchor—organizing views, defining thresholds, and creating a calm, continuous experience from entry to garden.',
    highlights: [
      'Long-span social zone with concealed services',
      'Stone ribbon as structural + wayfinding element',
      'Passive shading via deep overhangs',
    ],
  },
  {
    id: 'atelier-studio',
    title: 'Atelier Studio',
    subtitle: 'An intimate studio space with golden daylight',
    location: 'Calicut, IN',
    year: '2024',
    status: 'Completed',
    area: '2,300 sq ft',
    roles: ['Interiors', 'Lighting', 'FF&E'],
    tags: ['Studio', 'Interiors', 'Warm'],
    cover: {
      src: onlinePhotos.studioCover,
      alt: 'Atelier Studio cover photo',
      caption: 'A warm, bright atmosphere with quiet textures.',
    },
    gallery: [
      {
        src: onlinePhotos.studio1,
        alt: 'Atelier Studio gallery image 1',
        caption: 'Natural light with controlled glare and warmth.',
      },
      {
        src: onlinePhotos.studio2,
        alt: 'Atelier Studio gallery image 2',
        caption: 'Sample storage and shelves designed as a backdrop.',
      },
      {
        src: onlinePhotos.studio3,
        alt: 'Atelier Studio gallery image 3',
        caption: 'Joinery + screening details for texture and depth.',
      },
      {
        src: onlinePhotos.studioCover,
        alt: 'Atelier Studio gallery image 4',
        caption: 'Quiet surfaces and warm stone tones.',
      },
    ],
    overview:
      'A small studio designed like a boutique gallery: calm surfaces, warm daylight, and detailed joinery. The space is optimized for client presentations and daily craft.',
    highlights: [
      'Gallery lighting approach with warm color rendering',
      'Built-in storage to keep surfaces clean',
      'Client-facing presentation wall + sample library',
    ],
  },
]

export const allTags = Array.from(new Set(projects.flatMap((p) => p.tags))).sort((a, b) =>
  a.localeCompare(b),
)

