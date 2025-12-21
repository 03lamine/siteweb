import { Cpu, Zap, Battery, Code } from 'lucide-react';
import { Skill } from '../types';

export default function Skills() {
  const skills: Skill[] = [
    {
      category: 'Automatisme Industriel',
      items: [
        'Automates programmables (API)',
        'Régulation et asservissement',
        'Informatique industrielle'
      ],
      icon: 'Cpu',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      category: 'Électrique & Électronique',
      items: [
        'Maintenance industrielle',
        'Électrotechnique',
        'Schémas électriques'
      ],
      icon: 'Zap',
      color: 'from-amber-500 to-orange-500'
    },
    {
      category: 'Énergie & Systèmes',
      items: [
        'Énergies renouvelables',
        'Pneumatique',
        'Optimisation énergétique'
      ],
      icon: 'Battery',
      color: 'from-green-500 to-emerald-500'
    },
    {
      category: 'Outils & Technologies',
      items: [
        'Programmation PLC',
        'SCADA',
        'Maintenance préventive'
      ],
      icon: 'Code',
      color: 'from-slate-600 to-slate-800'
    }
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return Cpu;
      case 'Zap': return Zap;
      case 'Battery': return Battery;
      case 'Code': return Code;
      default: return Cpu;
    }
  };

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Compétences Techniques
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-blue-600 mx-auto mb-6"></div>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Maîtrise complète des technologies d'automatisation industrielle et des systèmes électriques
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => {
              const Icon = getIcon(skill.icon);
              return (
                <div
                  key={index}
                  className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all duration-300 hover:transform hover:scale-105"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${skill.color} rounded-xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-amber-400">{skill.category}</h3>
                  <ul className="space-y-2">
                    {skill.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-300">
                        <span className="text-amber-400 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
