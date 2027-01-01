export interface SkillCategory {
  category: string
  items: string[]
}

export const skills: SkillCategory[] = [
  { category: 'Mobile Development', items: ['React Native', 'TypeScript', 'Expo / EAS', 'React Navigation', 'Reanimated', 'Redux', 'Firebase Cloud Messaging', 'Android & iOS Release Workflows'] },
  { category: 'Frontend Development', items: ['React', 'JavaScript (ES6+)', 'HTML', 'CSS', 'Tailwind CSS', 'Responsive UI'] },
  { category: 'Backend & APIs', items: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL', 'Socket.io', 'Authentication', 'Firebase'] },
  { category: 'Databases & Integrations', items: ['SQL', 'MySQL', 'MongoDB', 'Third-party SDKs', 'Payment Integrations', 'Push Notifications'] },
  { category: 'Tools & Delivery', items: ['Git', 'GitHub', 'Android Studio', 'Xcode', 'Gradle', 'CocoaPods', 'CircleCI', 'Agile Development'] },
  { category: 'Additional Technologies', items: ['Java', 'Spring Boot', 'C# / .NET'] },
]
