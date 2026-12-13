export type SkillCategory = {
  title: string
  icon: 'code' | 'chart' | 'database' | 'search' | 'table' | 'line' | 'globe' | 'tools'
  description: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming & Data',
    icon: 'code',
    description: 'The foundation of my analysis workflow.',
    skills: ['Python', 'SQL', 'Pandas', 'NumPy'],
  },
  {
    title: 'Business Intelligence',
    icon: 'chart',
    description: 'Turning models into decision-ready dashboards.',
    skills: ['Power BI', 'DAX', 'KPI Development', 'Data Modeling', 'Dashboard Development'],
  },
  {
    title: 'Data Analysis',
    icon: 'search',
    description: 'From raw datasets to clear, defensible insights.',
    skills: ['Exploratory Data Analysis', 'Data Cleaning', 'Data Transformation', 'Data Visualization'],
  },
  {
    title: 'Excel',
    icon: 'table',
    description: 'Fast, reliable analysis and reporting.',
    skills: ['Pivot Tables', 'Charts', 'Data Cleaning and Analysis'],
  },
  {
    title: 'Visualization',
    icon: 'line',
    description: 'Communicating patterns with Python charts.',
    skills: ['Matplotlib', 'Seaborn'],
  },
  {
    title: 'Web Development',
    icon: 'globe',
    description: 'Building practical, usable web applications.',
    skills: ['React', 'TypeScript', 'JavaScript', 'Vite', 'Tailwind CSS', 'API Integration'],
  },
  {
    title: 'Tools',
    icon: 'tools',
    description: 'The everyday toolkit behind the work.',
    skills: ['Git', 'GitHub', 'Jupyter Notebook', 'SQLite3', 'Power Query'],
  },
]
