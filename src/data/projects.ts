export type ProjectCategory = 'mobile' | 'web'

export interface ProjectStack {
  frontend?: string
  backend?: string
  database?: string
  infrastructure?: string
  integrations?: string
}

export interface Project {
  id: string
  name: string
  description: string
  techStack: string[]
  stack?: ProjectStack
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
    description:
      'End-to-end conference networking platform with a React Native client for iOS and Android, Node.js services, and Firebase for authentication and data infrastructure. The Emitty SDK integration powers event discovery and professional connection features across the conference lifecycle.',
    techStack: ['React Native', 'Firebase', 'Node.js', 'Emitty SDK'],
    stack: {
      frontend: 'React Native',
      backend: 'Node.js, Firebase',
      infrastructure: 'Firebase',
      integrations: 'Emitty SDK',
    },
    links: {
      appStore: 'https://apps.apple.com/us/app/afrotech-connect/id6463799977',
      googlePlay: 'https://play.google.com/store/apps/details?id=com.afrotech'
    }
  },
  {
    id: 'ohmer',
    name: 'Ohmer',
    description:
      'AI-powered real estate platform with a React Native client, Node.js backend services, and Firebase infrastructure. ZumRails integration feeds property and market data into smart recommendations, neighborhood insights, and analysis that support buying, renting, and investment decisions on iOS and Android.',
    techStack: ['React Native', 'Firebase', 'Node.js', 'ZumRails'],
    stack: {
      frontend: 'React Native',
      backend: 'Node.js, Firebase',
      infrastructure: 'Firebase',
      integrations: 'ZumRails API',
    },
    links: {
      appStore: 'https://apps.apple.com/us/app/ohmer/id6737749613',
      googlePlay: 'https://play.google.com/store/apps/details?id=com.ohmer.android'
    }
  },
  {
    id: 'kno',
    name: 'KNO',
    description:
      'Professional connection management app built with a React Native client and Node.js services, backed by Firebase for authentication and data synchronization. It helps professionals maintain relationships as people change jobs, locations, and communication channels.',
    techStack: ['React Native', 'Firebase', 'Node.js'],
    stack: {
      frontend: 'React Native',
      backend: 'Node.js, Firebase',
      infrastructure: 'Firebase',
    },
    // KNO doesn't have live store links listed, we can provide a default github or request info link
    links: {}
  }
]

export const webProjects: Project[] = [
  {
    id: 'parkers-mobile-mechanics',
    name: "Parker's Mobile Mechanics",
    description:
      "Production web platform for a Tulsa-based mobile auto repair business, built with React and Tailwind CSS and deployed on Vercel. The conversion-focused build pairs a strong local brand presence with clear booking touchpoints and review social proof.",
    techStack: ['React', 'Tailwind CSS', 'Vite'],
    stack: {
      frontend: 'React, Tailwind CSS',
      infrastructure: 'Vercel',
    },
    links: {
      website: 'https://parkers-mobile-mechanics.vercel.app/',
      youtube: 'https://www.youtube.com/watch?v=Sw4MWE_5GhA'
    }
  },
  {
    id: 'randys-automotive-alignment',
    name: "Randy's Automotive & Alignment",
    description:
      "Production web platform for a Tulsa automotive repair and alignment specialist, built with React and Tailwind CSS and deployed on Vercel. Presents wheel alignment, brake, oil change, and diagnostics services through a clean, conversion-focused design backed by customer ratings.",
    techStack: ['React', 'Tailwind CSS', 'Vite'],
    stack: {
      frontend: 'React, Tailwind CSS',
      infrastructure: 'Vercel',
    },
    links: {
      website: 'https://randys-automotive-alignment.vercel.app/',
      youtube: 'https://www.youtube.com/watch?v=kTCXNLmJrJY'
    }
  },
  {
    id: 'abbott-luxury-automotive-repair',
    name: 'Abbott Luxury Automotive Repair',
    description:
      'Production web platform for a Tulsa luxury auto care specialist, built with React and Tailwind CSS and deployed on Vercel. Communicates transparent diagnostics and fair pricing with online appointment booking and social proof from verified customer reviews.',
    techStack: ['React', 'Tailwind CSS', 'Vite'],
    stack: {
      frontend: 'React, Tailwind CSS',
      infrastructure: 'Vercel',
    },
    links: {
      website: 'https://abbott-luxury-automotive-repair.vercel.app/'
    }
  }
]

export const projects: Record<ProjectCategory, Project[]> = {
  mobile: mobileProjects,
  web: webProjects
}