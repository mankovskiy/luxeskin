import { Zap, Droplet, Clock, Sparkles } from 'lucide-react';

const services = [
  {
    icon: Zap,
    title: 'Laser Hair Removal',
    description: 'Advanced laser technology for permanent hair reduction. Safe, effective and suitable for all skin types.',
  },
  {
    icon: Droplet,
    title: 'Skin Treatments',
    description: 'Professional treatments including chemical peels and microdermabrasion for radiant, healthy skin.',
  },
  {
    icon: Clock,
    title: 'Anti-Ageing',
    description: 'Combat fine lines and wrinkles with our range of anti-ageing procedures and treatments.',
  },
  {
    icon: Sparkles,
    title: 'Facials',
    description: 'Customised facial treatments tailored to your skin type and concerns for optimal results.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl md:text-5xl font-light text-accent mb-4 tracking-tight">
            Our Services
          </h2>
          <p className="text-lg text-accent/60 font-light max-w-2xl mx-auto">
            Comprehensive aesthetic treatments delivered by certified professionals using state-of-the-art equipment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group p-8 bg-primary rounded-lg hover:shadow-lg transition-all duration-300 animate-slideUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                  <Icon size={24} className="text-accent" />
                </div>
                <h3 className="text-lg font-light text-accent mb-3">{service.title}</h3>
                <p className="text-sm text-accent/60 font-light leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
