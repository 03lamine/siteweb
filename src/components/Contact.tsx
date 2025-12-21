import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: Phone,
      label: 'Téléphone',
      value: '70 737 63 36',
      href: 'tel:+221707376336',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Mail,
      label: 'Email',
      value: '03laminediallo@gmail.com',
      href: 'mailto:03laminediallo@gmail.com',
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: MapPin,
      label: 'Localisation',
      value: 'Dakar, Sénégal',
      href: '#',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Contactez-Moi
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-blue-600 mx-auto mb-6"></div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Je serais ravi d'échanger avec vous sur vos besoins en automatisation industrielle, maintenance électrique ou projets énergétiques
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.href}
                className="group block p-8 bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl border border-slate-200 hover:border-blue-300 transition-all duration-300 hover:shadow-xl text-center"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${info.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <info.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{info.label}</h3>
                <p className="text-slate-600">{info.value}</p>
              </a>
            ))}
          </div>

          <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 rounded-2xl p-12 text-white text-center">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-3xl font-bold mb-6">Disponibilité Immédiate</h3>
              <p className="text-xl text-blue-200 mb-8 leading-relaxed">
                Prêt à intégrer votre équipe et à apporter mes compétences techniques pour vos projets d'automatisation, de maintenance industrielle et d'optimisation énergétique.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="mailto:03laminediallo@gmail.com"
                  className="flex items-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-amber-500/50"
                >
                  <Send className="w-5 h-5" />
                  Envoyer un email
                </a>
                <a
                  href="tel:+221707376336"
                  className="flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 font-semibold rounded-lg transition-all duration-300"
                >
                  <Phone className="w-5 h-5" />
                  Appeler maintenant
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
