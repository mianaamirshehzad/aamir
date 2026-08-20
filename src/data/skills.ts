export interface SkillCategory {
  category: string
  items: string[]
}

export const skills: SkillCategory[] = [
  {
    category: 'Frontend',
    items: ['React', 'React Native', 'TypeScript', 'JavaScript (ES6)', 'HTML', 'CSS', 'Tailwind CSS', 'Redux'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Firebase', 'Social Authentication'],
  },
  {
    category: 'Databases',
    items: ['MySQL', 'MongoDB', 'SQL'],
  },
  {
    category: 'Mobile',
    items: ['React Native', 'Expo CLI', 'Xcode', 'Android Studio', 'Java', 'Kotlin', 'Firebase'],
  },
  {
    category: 'Engineering & Tools',
    items: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'CI/CD (CircleCI)', 'Google Cloud Platform (GCP)', 'Agile Development', 'Copilot', 'Cursor'],
  },
]