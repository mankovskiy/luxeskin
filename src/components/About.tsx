import { Check } from 'lucide-react';

export default function About() {
  const highlights = [
    'Registered with the Care Quality Commission (CQC)',
    'All practitioners fully trained and certified',
    'Compliant with UK Health and Safety regulations',
    'Member of professional aesthetic bodies',
  ];

  return (
    <section id="about" className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="animate-slideUp">
            <picture>
              <source
                srcSet="https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=600&fm=webp"
                type="image/webp"
              />
              <img
                src="https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Luminé aesthetic clinic interior with modern treatment rooms"
                className="w-full rounded-lg shadow-xl"
                loading="lazy"
                width="600"
                height="450"
                decoding="async"
              />
            </picture>
          </div>

          <div className="space-y-8 animate-fadeIn">
            <div>
              <h2 className="text-4xl md:text-5xl font-light text-accent mb-4 tracking-tight">
                About Luminé
              </h2>
              <p className="text-lg text-accent/60 font-light leading-relaxed mb-4">
                With over 15 years of experience in aesthetic medicine, Luminé has established itself as a leading clinic for professional, science-based treatments across the UK. Our commitment to excellence and patient satisfaction is unwavering.
              </p>
              <p className="text-lg text-accent/60 font-light leading-relaxed">
                We believe in delivering natural-looking results through a combination of expertise, premium equipment, and a patient-centric approach to care.
              </p>
            </div>

            <div className="space-y-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={16} className="text-accent" />
                  </div>
                  <p className="text-accent/70 font-light">{highlight}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
