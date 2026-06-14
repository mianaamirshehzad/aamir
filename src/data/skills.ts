export interface SkillCategory {
  category: string
  items: string[]
}

export const skills: SkillCategory[] = [
  {
    category: 'Frontend',
    items: ['React', 'React Native', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'CSS', 'HTML']
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'Firebase', 'REST APIs']
  },
  {
    category: 'Tools & Ecosystem',
    items: ['Expo', 'Git', 'GitHub', 'CI/CD']
  }
]
