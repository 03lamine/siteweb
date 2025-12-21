import { Eye, Droplet, Shield, Sun, Activity } from 'lucide-react';
import { Project } from '../types';

interface ProjectsProps {
  onProjectClick: (project: Project) => void;
}

export default function Projects({ onProjectClick }: ProjectsProps) {
  const projects: Project[] = [
    {
      id: 1,
      title: 'Contrôle de Niveau d\'un Réservoir',
      subtitle: 'Projet de fin d\'études (BTS Automatisme)',
      category: 'Automatisation Hydraulique',
      description: 'Automatisation complète d\'un système de gestion hydraulique avec contrôle automatique du niveau d\'eau.',
      details: [
        'Étude fonctionnelle et analyse des besoins du système',
        'Programmation de l\'automate pour contrôle automatique',
        'Pilotage de la pompe par API avec régulation',
        'Élaboration des schémas électriques et câblage complet',
        'Tests fonctionnels et mise en service du système'
      ],
      icon: 'Droplet',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      title: 'Protection Contre les Surtensions',
      subtitle: 'Sécurisation des installations électriques',
      category: 'Sécurité Électrique',
      description: 'Analyse des risques et mise en place de dispositifs de protection contre les surtensions.',
      details: [
        'Identification des sources de surtensions potentielles',
        'Étude approfondie des dispositifs de protection (parafoudres, parasurtenseurs)',
        'Choix et dimensionnement adapté des protections',
        'Sécurisation complète des installations industrielles',
        'Documentation technique et recommandations'
      ],
      icon: 'Shield',
      color: 'from-amber-500 to-orange-500'
    },
    {
      id: 3,
      title: 'Système Solaire Autonome',
      subtitle: 'Dimensionnement d\'installation photovoltaïque',
      category: 'Énergie Renouvelable',
      description: 'Conception d\'un système d\'alimentation électrique autonome par énergie solaire.',
      details: [
        'Analyse énergétique complète et calcul de consommation',
        'Dimensionnement précis des panneaux photovoltaïques',
        'Sélection optimale de la capacité batterie',
        'Choix du régulateur et de l\'onduleur adaptés',
        'Plans d\'installation et optimisation du rendement'
      ],
      icon: 'Sun',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      id: 4,
      title: 'conception d un système éclairage automatique',
      subtitle: 'Installation photovoltaïque autonome',
      category: 'Énergie Solaire',
      description: 'Conception et mise en œuvre d\'une installation solaire complète pour une autonomie énergétique optimale.',
      details: [
        'Étude des besoins énergétiques et analyse du site',
        'Dimensionnement des panneaux solaires et du parc batterie',
        'Choix des composants adaptés et dimensionnement',
        'Conception des schémas électriques et câblage',
        'Tests fonctionnels et mise en service',
        'Documentation technique et recommandations'
      ],
      icon: 'Sun',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 5,
      title: 'Automatisation du système de contrôle d\'étanchéité',
      subtitle: 'Système de Palettisation d\'une ligne de production',
      category: 'Automatisation Industrielle',
      description: 'Mise en place d\'un système automatisé pour le contrôle d\'étanchéité et la palettisation sur une ligne de production industrielle.',
      details: [
        'Conception et mise en œuvre du système de contrôle d\'étanchéité',
        'Automatisation du processus de palettisation des produits finis',
        'Programmation des automates et supervision du système',
        'Mise en place des capteurs et actionneurs nécessaires',
        'Tests de validation et mise en service de l\'installation'
      ],
      icon: 'Activity',
      color: 'from-purple-500 to-indigo-500'
    }
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Droplet': return Droplet;
      case 'Shield': return Shield;
      case 'Sun': return Sun;
      case 'Activity': return Activity;
      default: return Activity;
    }
  };

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Projets Réalisés
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-blue-600 mx-auto mb-6"></div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Découvrez mes réalisations techniques en automatisme, électricité et énergie
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => {
              const Icon = getIcon(project.icon);
              return (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl overflow-hidden border border-slate-200 hover:border-blue-300 transition-all duration-300 hover:shadow-2xl"
                >
                  <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>

                  <div className="p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-16 h-16 bg-gradient-to-br ${project.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <span className="text-xs font-semibold text-slate-500 bg-white px-3 py-1 rounded-full">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900 mb-2">
                      {project.title}
                    </h3>

                    <p className="text-sm text-blue-600 font-medium mb-4">
                      {project.subtitle}
                    </p>

                    <p className="text-slate-600 leading-relaxed mb-6">
                      {project.description}
                    </p>

                    <div className="flex gap-2">
  <button
    onClick={() => onProjectClick(project)}
    className={`${project.id <= 4 ? 'w-1/2' : 'w-full'} flex items-center justify-center gap-2 px-4 py-3 bg-slate-100 text-slate-700 font-medium rounded-lg hover:bg-slate-200 transition-all duration-300`}
  >
    <Eye className="w-4 h-4" />
    Détails
  </button>
  {project.id === 3 && (
    <a
      href="siteweb/public/pdf/projet_3.pdf" // Remplacez par le chemin de votre vidéo
      target="_blank"
      rel="noopener noreferrer"
      className="w-1/2 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      Voir le pdf
    </a>
  )}
  {project.id === 4 && (
    <a
      href="public/video/projet_4.mp4" // Remplacez par le chemin de votre vidéo
      target="_blank"
      rel="noopener noreferrer"
      className="w-1/2 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      Voir la vidéo
    </a>
  )}
  {project.id <= 2 || project.id === 5 ? (
    <a
      href={`public/pdf/projet_${project.id}.pdf`}
      target="_blank"
      rel="noopener noreferrer"
      className={`w-1/2 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r ${
        project.id === 1 ? 'from-blue-500 to-cyan-500' : 
        project.id === 2 ? 'from-amber-500 to-orange-500' :
        'from-purple-500 to-indigo-500'
      } text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300`}
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      Voir le PDF
    </a>
  ) : null}
</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
