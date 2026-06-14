export interface Project {
  id: string
  name: string
  description: string
  techStack: string[]
  links?: {
    appStore?: string
    googlePlay?: string
    github?: string
  }
}

export const projects: Project[] = [
  {
    id: 'afrotech-connect',
    name: 'AfroTech Connect',
    description: 'AfroTech Connect is a companion platform designed to enhance the conference experience by helping professionals engage with the AfroTech community, expand their network, discover opportunities and stay connected before, during and after the event.',
    techStack: ['React Native', 'Firebase', 'Node.js', 'Emitty SDK'],
    links: {
      appStore: 'https://apps.apple.com/us/app/afrotech-connect/id6463799977',
      googlePlay: 'https://play.google.com/store/apps/details?id=com.afrotech'
    }
  },
  {
    id: 'kno',
    name: 'KNO',
    description: 'KNO simplifies the way professionals, clients and personal contacts stay connected in a world where people frequently change jobs, locations and communication channels.',
    techStack: ['React Native', 'Firebase', 'Node.js'],
    // KNO doesn't have live store links listed, we can provide a default github or request info link
    links: {}
  }
]
