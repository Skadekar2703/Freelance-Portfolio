import type { TechCategory } from '../types/portfolio';

export const TECH_CATEGORIES: TechCategory[] = [
  {
    title: 'Programming Languages',
    subtitle: 'Core languages for mobile, web & backend',
    items: [
      { name: 'C++', iconKey: 'cpp' },
      { name: 'Java', iconKey: 'java' },
      { name: 'Kotlin', iconKey: 'kotlin' },
      { name: 'Dart', iconKey: 'dart' },
      { name: 'Python', iconKey: 'python' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'TypeScript', iconKey: 'typescript' },
      { name: 'PHP', iconKey: 'php' },
      { name: 'SQL', iconKey: 'sql' },
    ],
  },
  {
    title: 'Frontend Development',
    subtitle: 'Interfaces & responsive web experiences',
    items: [
      { name: 'HTML5', iconKey: 'html' },
      { name: 'CSS3', iconKey: 'css' },
      { name: 'React.js', iconKey: 'react' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
      { name: 'Vite', iconKey: 'vite' },
    ],
  },
  {
    title: 'Mobile Development',
    subtitle: 'Native Android & cross-platform apps',
    items: [
      { name: 'Android Development', iconKey: 'android' },
      { name: 'Jetpack Compose', iconKey: 'compose' },
      { name: 'Flutter', iconKey: 'flutter' },
      { name: 'Android Studio', iconKey: 'androidstudio' },
      { name: 'Gradle', iconKey: 'gradle' },
    ],
  },
  {
    title: 'Backend Development',
    subtitle: 'APIs, server logic & scalable architecture',
    items: [
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'Laravel', iconKey: 'laravel' },
      { name: 'Spring Boot', iconKey: 'springboot' },
      { name: 'FastAPI', iconKey: 'fastapi' },
      { name: 'REST APIs', iconKey: 'api' },
    ],
  },
  {
    title: 'Database & Cloud',
    subtitle: 'Auth, Firestore, Storage & relational data',
    items: [
      { name: 'MongoDB', iconKey: 'mongodb' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'Firebase', iconKey: 'firebase' },
      { name: 'Supabase', iconKey: 'supabase' },
    ],
  },
  {
    title: 'Architecture & Libraries',
    subtitle: 'State management, networking & security',
    items: [
      { name: 'MVVM', iconKey: 'mvvm' },
      { name: 'Kotlin Coroutines', iconKey: 'coroutines' },
      { name: 'StateFlow', iconKey: 'stateflow' },
      { name: 'LiveData', iconKey: 'livedata' },
      { name: 'Retrofit', iconKey: 'retrofit' },
      { name: 'Room Database', iconKey: 'room' },
      { name: 'JWT Authentication', iconKey: 'jwt' },
    ],
  },
  {
    title: 'Tools & Deployment',
    subtitle: 'Version control, design, testing & hosting',
    items: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Postman', iconKey: 'postman' },
      { name: 'Figma', iconKey: 'figma' },
      { name: 'Vercel', iconKey: 'vercel' },
      { name: 'Netlify', iconKey: 'netlify' },
      { name: 'Hostinger', iconKey: 'hostinger' },
      { name: 'cPanel', iconKey: 'cpanel' },
    ],
  },
];
