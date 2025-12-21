import { GraduationCap, Calendar, Building2 } from 'lucide-react';
import { Education as EducationType } from '../types';

export default function Education() {
  const education: EducationType[] = [
    {
      degree: 'Licence 3 en Ingénierie Électrique',
      period: 'En cours',
      institution: 'Formation universitaire',
      description: 'Formation approfondie en ingénierie électrique, systèmes de puissance et installations industrielles'
    },
    {
      degree: 'BTS en Automatisme',
      period: '2022-2024',
      institution: 'CFPT Sénégal-Japon',
      description: 'Spécialisation en automatisation industrielle, programmation d\'automates et maintenance'
    },
    {
      degree: 'Baccalauréat Scientifique S2',
      period: '2021-2022',
      institution: 'Collège Moderne Jean de La Fontaine',
      description: 'Formation scientifique solide avec mention'
    }
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Formation Académique
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-blue-600 mx-auto mb-6"></div>
          </div>

          <div className="space-y-6">
            {education.map((edu, index) => (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-amber-400/50 transition-all duration-300 hover:bg-white/10"
              >
                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-blue-600 rounded-full flex items-center justify-center border-4 border-slate-900 group-hover:scale-110 transition-transform duration-300">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="ml-8">
                  <div className="flex flex-wrap items-center gap-4 mb-3">
                    <h3 className="text-2xl font-bold text-amber-400">
                      {edu.degree}
                    </h3>
                    <span className="flex items-center gap-2 text-sm text-blue-200 bg-blue-500/20 px-3 py-1 rounded-full">
                      <Calendar className="w-4 h-4" />
                      {edu.period}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-300 mb-4">
                    <Building2 className="w-4 h-4" />
                    <span className="font-medium">{edu.institution}</span>
                  </div>

                  <p className="text-slate-300 leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
