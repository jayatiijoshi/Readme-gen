export type TechCategory = 'frontend' | 'backend' | 'mobile' | 'devops' | 'database' | 'tool' | 'language'

export interface TechStackItem {
  name: string
  slug: string
  category: TechCategory
  color: string
  logoColor: string
}

export const TECH_STACK_CATEGORIES: { id: TechCategory; label: string }[] = [
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'devops', label: 'DevOps' },
  { id: 'database', label: 'Database' },
  { id: 'tool', label: 'Tools' },
  { id: 'language', label: 'Languages' },
]

export const TECH_STACK_ITEMS: TechStackItem[] = [
  // Frontend
  { name: 'HTML5', slug: 'html5', category: 'frontend', color: '#e34c26', logoColor: '#ffffff' },
  { name: 'CSS3', slug: 'css3', category: 'frontend', color: '#264de4', logoColor: '#ffffff' },
  { name: 'JavaScript', slug: 'javascript', category: 'frontend', color: '#f7df1e', logoColor: '#000000' },
  { name: 'React', slug: 'react', category: 'frontend', color: '#20232a', logoColor: '#61DAFB' },
  { name: 'Vue.js', slug: 'vuedotjs', category: 'frontend', color: '#42b883', logoColor: '#ffffff' },
  { name: 'Angular', slug: 'angular', category: 'frontend', color: '#dd0031', logoColor: '#ffffff' },
  { name: 'Svelte', slug: 'svelte', category: 'frontend', color: '#ff3e00', logoColor: '#ffffff' },
  { name: 'TypeScript', slug: 'typescript', category: 'frontend', color: '#3178c6', logoColor: '#ffffff' },
  { name: 'Tailwind CSS', slug: 'tailwindcss', category: 'frontend', color: '#06b6d4', logoColor: '#ffffff' },
  { name: 'Bootstrap', slug: 'bootstrap', category: 'frontend', color: '#7952b3', logoColor: '#ffffff' },
  { name: 'Next.js', slug: 'nextdotjs', category: 'frontend', color: '#000000', logoColor: '#ffffff' },
  { name: 'NextUI', slug: 'nextui', category: 'frontend', color: '#4338ca', logoColor: '#ffffff' },
  { name: 'Framer Motion', slug: 'framermotion', category: 'frontend', color: '#0055ff', logoColor: '#ffffff' },
  { name: 'Redux', slug: 'redux', category: 'frontend', color: '#764abc', logoColor: '#ffffff' },
  { name: 'GraphQL', slug: 'graphql', category: 'frontend', color: '#e535ab', logoColor: '#ffffff' },
  
  // Backend
  { name: 'Node.js', slug: 'nodedotjs', category: 'backend', color: '#339933', logoColor: '#ffffff' },
  { name: 'Express', slug: 'express', category: 'backend', color: '#000000', logoColor: '#ffffff' },
  { name: 'NestJS', slug: 'nestjs', category: 'backend', color: '#e0234e', logoColor: '#ffffff' },
  { name: 'Python', slug: 'python', category: 'backend', color: '#3776ab', logoColor: '#ffffff' },
  { name: 'Django', slug: 'django', category: 'backend', color: '#092e20', logoColor: '#ffffff' },
  { name: 'Flask', slug: 'flask', category: 'backend', color: '#000000', logoColor: '#ffffff' },
  { name: 'Java', slug: 'java', category: 'backend', color: '#007396', logoColor: '#ffffff' },
  { name: 'Spring Boot', slug: 'springboot', category: 'backend', color: '#6db33f', logoColor: '#ffffff' },
  { name: 'Go', slug: 'go', category: 'backend', color: '#00add8', logoColor: '#ffffff' },
  { name: 'Rust', slug: 'rust', category: 'backend', color: '#dea584', logoColor: '#000000' },
  { name: 'PHP', slug: 'php', category: 'backend', color: '#8993be', logoColor: '#ffffff' },
  { name: 'Laravel', slug: 'laravel', category: 'backend', color: '#ff2d20', logoColor: '#ffffff' },
  { name: 'Ruby', slug: 'ruby', category: 'backend', color: '#cc342d', logoColor: '#ffffff' },
  { name: 'Rails', slug: 'rubyonrails', category: 'backend', color: '#cc0000', logoColor: '#ffffff' },
  { name: 'C#', slug: 'csharp', category: 'backend', color: '#178600', logoColor: '#ffffff' },
  { name: '.NET', slug: 'dotnet', category: 'backend', color: '#512bd4', logoColor: '#ffffff' },
  { name: 'C++', slug: 'cplusplus', category: 'backend', color: '#00599C', logoColor: '#ffffff' },
  { name: 'C', slug: 'c', category: 'backend', color: '#555555', logoColor: '#ffffff' },
  { name: 'Swift', slug: 'swift', category: 'backend', color: '#ffac45', logoColor: '#000000' },
  { name: 'Kotlin', slug: 'kotlin', category: 'backend', color: '#7F52FF', logoColor: '#ffffff' },
  
  // Mobile
  { name: 'React Native', slug: 'react', category: 'mobile', color: '#20232a', logoColor: '#61DAFB' },
  { name: 'Flutter', slug: 'flutter', category: 'mobile', color: '#02569B', logoColor: '#ffffff' },
  { name: 'SwiftUI', slug: 'swift', category: 'mobile', color: '#ffac45', logoColor: '#000000' },
  { name: 'Kotlin', slug: 'kotlin', category: 'mobile', color: '#7F52FF', logoColor: '#ffffff' },
  { name: 'Android', slug: 'android', category: 'mobile', color: '#3DDC84', logoColor: '#ffffff' },
  { name: 'iOS', slug: 'ios', category: 'mobile', color: '#000000', logoColor: '#ffffff' },
  
  // DevOps
  { name: 'Docker', slug: 'docker', category: 'devops', color: '#2496ed', logoColor: '#ffffff' },
  { name: 'Kubernetes', slug: 'kubernetes', category: 'devops', color: '#326ce5', logoColor: '#ffffff' },
  { name: 'Git', slug: 'git', category: 'devops', color: '#f05032', logoColor: '#ffffff' },
  { name: 'AWS', slug: 'amazonwebservices', category: 'devops', color: '#232f3e', logoColor: '#ffffff' },
  { name: 'Azure', slug: 'microsoftazure', category: 'devops', color: '#0078d4', logoColor: '#ffffff' },
  { name: 'Google Cloud', slug: 'googlecloud', category: 'devops', color: '#4285F4', logoColor: '#ffffff' },
  { name: 'Vercel', slug: 'vercel', category: 'devops', color: '#000000', logoColor: '#ffffff' },
  { name: 'Netlify', slug: 'netlify', category: 'devops', color: '#00c7b7', logoColor: '#ffffff' },
  { name: 'CI/CD', slug: 'githubactions', category: 'devops', color: '#e05d44', logoColor: '#ffffff' },
  { name: 'Jenkins', slug: 'jenkins', category: 'devops', color: '#d24939', logoColor: '#ffffff' },
  { name: 'Terraform', slug: 'terraform', category: 'devops', color: '#7b42bc', logoColor: '#ffffff' },
  { name: 'Ansible', slug: 'ansible', category: 'devops', color: '#ee0000', logoColor: '#ffffff' },
  { name: 'Nginx', slug: 'nginx', category: 'devops', color: '#009639', logoColor: '#ffffff' },
  { name: 'Linux', slug: 'linux', category: 'devops', color: '#fcc624', logoColor: '#000000' },
  
  // Database
  { name: 'MySQL', slug: 'mysql', category: 'database', color: '#4479a1', logoColor: '#ffffff' },
  { name: 'PostgreSQL', slug: 'postgresql', category: 'database', color: '#336791', logoColor: '#ffffff' },
  { name: 'MongoDB', slug: 'mongodb', category: 'database', color: '#47a248', logoColor: '#ffffff' },
  { name: 'Redis', slug: 'redis', category: 'database', color: '#dc380d', logoColor: '#ffffff' },
  { name: 'SQLite', slug: 'sqlite', category: 'database', color: '#003b5b', logoColor: '#ffffff' },
  { name: 'Elasticsearch', slug: 'elasticsearch', category: 'database', color: '#005571', logoColor: '#ffffff' },
  { name: 'Neo4j', slug: 'neo4j', category: 'database', color: '#31dbdc', logoColor: '#ffffff' },
  { name: 'Cassandra', slug: 'apachecassandra', category: 'database', color: '#1287b1', logoColor: '#ffffff' },
  { name: 'MSSQL', slug: 'microsoftsqlserver', category: 'database', color: '#cc2927', logoColor: '#ffffff' },
  { name: 'Oracle', slug: 'oracle', category: 'database', color: '#f80000', logoColor: '#ffffff' },
  
  // Tools
  { name: 'VS Code', slug: 'visualstudiocode', category: 'tool', color: '#007acc', logoColor: '#ffffff' },
  { name: 'IntelliJ IDEA', slug: 'intellijidea', category: 'tool', color: '#000000', logoColor: '#ffffff' },
  { name: 'WebStorm', slug: 'webstorm', category: 'tool', color: '#000000', logoColor: '#ffffff' },
  { name: 'Figma', slug: 'figma', category: 'tool', color: '#f24e1e', logoColor: '#ffffff' },
  { name: 'Adobe XD', slug: 'adobexd', category: 'tool', color: '#ff624e', logoColor: '#ffffff' },
  { name: 'Sketch', slug: 'sketch', category: 'tool', color: '#fd8c44', logoColor: '#ffffff' },
  { name: 'Postman', slug: 'postman', category: 'tool', color: '#ff6c37', logoColor: '#ffffff' },
  { name: 'Swagger', slug: 'swagger', category: 'tool', color: '#85ea2d', logoColor: '#000000' },
  { name: 'Jira', slug: 'jira', category: 'tool', color: '#0052cc', logoColor: '#ffffff' },
  { name: 'Trello', slug: 'trello', category: 'tool', color: '#0079bf', logoColor: '#ffffff' },
  { name: 'Notion', slug: 'notion', category: 'tool', color: '#000000', logoColor: '#ffffff' },
  { name: 'Slack', slug: 'slack', category: 'tool', color: '#4a154b', logoColor: '#ffffff' },
  { name: 'Zoom', slug: 'zoom', category: 'tool', color: '#3b4369', logoColor: '#ffffff' },
  
  // Languages
  { name: 'TypeScript', slug: 'typescript', category: 'language', color: '#3178c6', logoColor: '#ffffff' },
  { name: 'Python', slug: 'python', category: 'language', color: '#3776ab', logoColor: '#ffffff' },
  { name: 'JavaScript', slug: 'javascript', category: 'language', color: '#f7df1e', logoColor: '#000000' },
  { name: 'Java', slug: 'java', category: 'language', color: '#007396', logoColor: '#ffffff' },
  { name: 'C++', slug: 'cplusplus', category: 'language', color: '#00599C', logoColor: '#ffffff' },
  { name: 'C#', slug: 'csharp', category: 'language', color: '#178600', logoColor: '#ffffff' },
  { name: 'Go', slug: 'go', category: 'language', color: '#00add8', logoColor: '#ffffff' },
  { name: 'Rust', slug: 'rust', category: 'language', color: '#dea584', logoColor: '#000000' },
  { name: 'Swift', slug: 'swift', category: 'language', color: '#ffac45', logoColor: '#000000' },
  { name: 'Kotlin', slug: 'kotlin', category: 'language', color: '#7F52FF', logoColor: '#ffffff' },
  { name: 'Ruby', slug: 'ruby', category: 'language', color: '#cc342d', logoColor: '#ffffff' },
  { name: 'PHP', slug: 'php', category: 'language', color: '#8993be', logoColor: '#ffffff' },
  { name: 'Scala', slug: 'scala', category: 'language', color: '#dc322f', logoColor: '#ffffff' },
  { name: 'Haskell', slug: 'haskell', category: 'language', color: '#5e508f', logoColor: '#ffffff' },
  { name: 'R', slug: 'r', category: 'language', color: '#276dc3', logoColor: '#ffffff' },
  { name: 'Dart', slug: 'dart', category: 'language', color: '#00B4AB', logoColor: '#ffffff' },
]
