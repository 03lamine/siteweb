import { X, CheckCircle } from 'lucide-react';
import { Project } from '../types';
import { useEffect } from 'react';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp">
        <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>

        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                {project.category}
              </span>
              <h2 className="text-3xl font-bold text-slate-900 mt-4 mb-2">
                {project.title}
              </h2>
              <p className="text-blue-600 font-medium">{project.subtitle}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-slate-600" />
            </button>
          </div>

          <div className="mb-8">
            <p className="text-lg text-slate-700 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <span className={`w-1 h-8 bg-gradient-to-b ${project.color} rounded-full`}></span>
              Détails de réalisation
            </h3>

            <div className="space-y-4">
              {project.details.map((detail, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl border border-slate-200 hover:border-blue-300 transition-all"
                >
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700 leading-relaxed">{detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200">
            <button
              onClick={onClose}
              className={`w-full px-6 py-3 bg-gradient-to-r ${project.color} text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300`}
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
