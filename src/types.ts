export type ProjectImage = {
  src: string
  alt: string
  caption?: string
}

export type Project = {
  id: string
  title: string
  subtitle: string
  location: string
  year: string
  status: 'Concept' | 'In Progress' | 'Completed'
  area: string
  roles: string[]
  tags: string[]
  cover: ProjectImage
  gallery: ProjectImage[]
  overview: string
  highlights: string[]
}

