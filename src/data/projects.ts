import afroShot1 from '../assets/projects/afrotech/Screenshot-1.webp'
import afroShot2 from '../assets/projects/afrotech/Screenshot-2.webp'
import afroShot3 from '../assets/projects/afrotech/Screenshot-3.webp'
import knoShot1 from '../assets/projects/kno/Screenshot-1.jpg'
import knoShot2 from '../assets/projects/kno/Screenshot-2.jpg'
import knoShot3 from '../assets/projects/kno/Screenshot-3.jpg'
import knoShot4 from '../assets/projects/kno/Screenshot-4.jpg'
import knoShot5 from '../assets/projects/kno/Screenshot-5.jpg'
import knoShot6 from '../assets/projects/kno/Screenshot-6.jpg'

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
  screenshots?: string[]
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
    description: 'A cross-platform conference networking product for iOS and Android. The React Native client works with Node.js services and Firebase authentication/data infrastructure, while the Emitty SDK supports event discovery and professional connections throughout the conference experience.',
    techStack: ['React Native', 'Firebase', 'Node.js', 'Emitty SDK'],
    screenshots: [afroShot1, afroShot2, afroShot3],
    stack: { frontend: 'React Native', backend: 'Node.js, Firebase', infrastructure: 'Firebase', integrations: 'Emitty SDK' },
    links: { appStore: 'https://apps.apple.com/us/app/afrotech-connect/id6463799977', googlePlay: 'https://play.google.com/store/apps/details?id=com.afrotech' }
  },
  {
    id: 'ohmer',
    name: 'Ohmer',
    description: 'An AI-oriented real estate platform combining a React Native mobile client with Node.js services and Firebase infrastructure. ZumRails property and market data integration supports recommendations, neighborhood insights, and analysis for buying, renting, and investment decisions.',
    techStack: ['React Native', 'Firebase', 'Node.js', 'ZumRails'],
    stack: { frontend: 'React Native', backend: 'Node.js, Firebase', infrastructure: 'Firebase', integrations: 'ZumRails API' },
    links: { appStore: 'https://apps.apple.com/us/app/ohmer/id6737749613', googlePlay: 'https://play.google.com/store/apps/details?id=com.ohmer.android' }
  },
  {
    id: 'kno',
    name: 'KNO',
    description: 'A professional connection management application built with a React Native client and Node.js services, using Firebase for authentication and data synchronization. The product helps people maintain professional relationships as contacts change roles, locations, and communication channels.',
    techStack: ['React Native', 'Firebase', 'Node.js'],
    screenshots: [knoShot1, knoShot2, knoShot3, knoShot4, knoShot5, knoShot6],
    stack: { frontend: 'React Native', backend: 'Node.js, Firebase', infrastructure: 'Firebase' },
    links: {}
  }
]

export const webProjects: Project[] = [
  {
    id: 'parkers-mobile-mechanics',
    name: "Parker's Mobile Mechanics",
    description: 'A production website for a Tulsa mobile auto-repair business, built with React and Tailwind CSS and deployed on Vercel. The site presents services, customer proof, and clear booking touchpoints to help visitors take the next step.',
    techStack: ['React', 'Tailwind CSS', 'Vite'],
    stack: { frontend: 'React, Tailwind CSS', infrastructure: 'Vercel' },
    links: { website: 'https://parkers-mobile-mechanics.vercel.app/', youtube: 'https://www.youtube.com/watch?v=Sw4MWE_5GhA' }
  },
  {
    id: 'randys-automotive-alignment',
    name: "Randy's Automotive & Alignment",
    description: 'A production website for a Tulsa automotive repair and alignment specialist, built with React and Tailwind CSS and deployed on Vercel. Service information, customer ratings, and contact paths are organized around local customer enquiries.',
    techStack: ['React', 'Tailwind CSS', 'Vite'],
    stack: { frontend: 'React, Tailwind CSS', infrastructure: 'Vercel' },
    links: { website: 'https://randys-automotive-alignment.vercel.app/', youtube: 'https://www.youtube.com/watch?v=kTCXNLmJrJY' }
  },
  {
    id: 'abbott-luxury-automotive-repair',
    name: 'Abbott Luxury Automotive Repair',
    description: 'A production website for a Tulsa luxury automotive repair business, built with React and Tailwind CSS and deployed on Vercel. It presents repair services, diagnostics, appointment enquiries, and customer reviews in a focused service-business experience.',
    techStack: ['React', 'Tailwind CSS', 'Vite'],
    stack: { frontend: 'React, Tailwind CSS', infrastructure: 'Vercel' },
    links: { website: 'https://abbott-luxury-automotive-repair.vercel.app/' }
  }
]

export const projects: Record<ProjectCategory, Project[]> = { mobile: mobileProjects, web: webProjects }
