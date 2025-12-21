import { Project, Skill, Education } from './types';

export const profileData = {
  name: 'Mouhamadou Lamine',
  lastName: 'DIALLO',
  title: 'Technicien Supérieur en Automatisme',
  description: 'Licence 3 en Ingénierie Électrique | Expert en automatisation industrielle et systèmes électriques',
  location: 'Dakar, Sénégal',
  phone: '70 737 63 36',
  email: '03laminediallo@gmail.com',
  availability: 'Disponible immédiatement',
  about: {
    title: 'À propos de moi',
    content: [
      'Je suis un technicien supérieur en automatisme passionné par les systèmes électriques et l\'automatisation industrielle.',
      'Avec une solide formation en ingénierie électrique, je maîtrise les technologies les plus récentes dans le domaine de l\'automatisation et de la programmation des automates.',
      'Mon expérience m\'a permis de développer des compétences en conception, mise en service et maintenance des systèmes automatisés.'
    ]
  },
  socialLinks: [
    { name: 'LinkedIn', url: '#' },
    { name: 'GitHub', url: '#' },
    { name: 'Twitter', url: '#' }
  ]
};

export const projects: Project[] = [
  {
    id: 1,
    title: 'Projet 1',
    subtitle: 'Description courte du projet 1',
    category: 'Automatisme',
    description: 'Description détaillée du projet 1',
    details: [
      'Détail 1 du projet',
      'Détail 2 du projet',
      'Détail 3 du projet'
    ],
    icon: '⚡',
    color: 'bg-blue-500'
  },
  // Ajoutez d'autres projets ici
];

export const skills: Skill[] = [
  {
    category: 'Programmation',
    items: ['Ladder', 'ST', 'FBD', 'IL', 'SFC'],
    icon: '💻',
    color: 'bg-blue-500'
  },
  {
    category: 'Outils',
    items: ['TIA Portal', 'Step 7', 'WinCC', 'Eplan'],
    icon: '🛠️',
    color: 'bg-green-500'
  },
  // Ajoutez d'autres compétences ici
];

export const education: Education[] = [
  {
    degree: 'Licence 3 en Ingénierie Électrique',
    period: '2020 - 2023',
    institution: 'Nom de l\'université',
    description: 'Description du cursus et des compétences acquises.'
  },
  // Ajoutez d'autres formations ici
];

export const contactInfo = {
  email: '03laminediallo@gmail.com',
  phone: '+221 70 737 63 36',
  address: 'Dakar, Sénégal',
  workingHours: 'Lun - Ven: 9h - 18h',
  socialMedia: [
    { name: 'LinkedIn', icon: 'linkedin', url: '#' },
    { name: 'GitHub', icon: 'github', url: '#' },
    { name: 'Twitter', icon: 'twitter', url: '#' }
  ]
};