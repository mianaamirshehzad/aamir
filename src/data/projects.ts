export type ProjectCategory = 'mobile' | 'web'

export interface Project {
  id: string
  name: string
  description: string
  techStack: string[]
  links?: {
    appStore?: string
    googlePlay?: string
    github?: string
    website?: string
    youtube?: string
  }
}

export const mobileProjects: Project[] = [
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
    id: 'ohmer',
    name: 'Ohmer',
    description: 'Ohmer is an AI-powered real estate mobile app that helps users discover, analyze, and manage properties more efficiently. It provides smart property recommendations, neighborhood insights, and market data to support better buying, renting, and investment decisions in a single streamlined platform.',
    techStack: ['React Native', 'Firebase', 'Node.js', 'ZumRails'],
    links: {
      appStore: 'https://apps.apple.com/us/app/ohmer/id6737749613',
      googlePlay: 'https://play.google.com/store/apps/details?id=com.ohmer.android'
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

export const webProjects: Project[] = [
  {
    id: 'parkers-mobile-mechanics',
    name: "Parker's Mobile Mechanics",
    description: "Parker's Mobile Mechanics is a web platform for a Tulsa-based mobile auto repair service, built around honest work, fair pricing and on-location convenience. The site pairs a strong local brand presence with clear booking touchpoints and a 4.8-star reputation backed by hundreds of verified reviews.",
    techStack: ['React', 'Tailwind CSS', 'Vite'],
    links: {
      website: 'https://parkers-mobile-mechanics.vercel.app/',
      youtube: 'https://www.youtube.com/watch?v=Sw4MWE_5GhA'
    }
  },
  {
    id: 'randys-automotive-alignment',
    name: "Randy's Automotive & Alignment",
    description: "Randy's Automotive & Alignment is a premium web presence for a Tulsa automotive repair and alignment specialist, presenting wheel alignment, brake, oil change and diagnostics services through a clean, conversion-focused design backed by a 4.9-star customer rating.",
    techStack: ['React', 'Tailwind CSS', 'Vite'],
    links: {
      website: 'https://randys-automotive-alignment.vercel.app/',
      youtube: 'https://www.youtube.com/watch?v=kTCXNLmJrJY'
    }
  },
  {
    id: 'abbott-luxury-automotive-repair',
    name: 'Abbott Luxury Automotive Repair',
    description: 'Abbott Luxury Automotive Repair is a web platform for a Tulsa luxury auto care specialist, featuring transparent diagnostics, fair pricing, online appointment booking and social proof from verified customer reviews.',
    techStack: ['React', 'Tailwind CSS', 'Vite'],
    links: {
      website: 'https://abbott-luxury-automotive-repair.vercel.app/'
    }
  }
]

export const projects: Record<ProjectCategory, Project[]> = {
  mobile: mobileProjects,
  web: webProjects
}
