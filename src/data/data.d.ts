export type Skill = {
  name: string
  icon: string
  level: number
}

export type Job = {
  name: string
  position: string
  location: string
  startDate: string
  endDate: string | null
  isPresent: boolean
  duties: string[]
}

export type Project = {
  name: string
  codeName: string
  url: string
  framework: string
  frameIcon: string
  purpose: string[]
  projectImage: string
}

export type Contact = {
  name: string
  link: string
  handle: string
  icon: string
}

declare const data: {
  person: {
    contact: Contact[]
    skillSet: Skill[]
    [key: string]: unknown
  }
  work: Job[]
  projects: Project[]
  [key: string]: unknown
}

export default data
