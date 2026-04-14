import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sophie Mitchell',
    location: 'London',
    rating: 5,
    text: 'Absolutely delighted with my laser hair removal results. The team was professional and the clinic atmosphere was so welcoming. Highly recommended.',
  },
  {
    name: 'Emma Watson',
    location: 'Manchester',
    rating: 5,
    text: 'My skin has never looked better. The anti-ageing treatments have made such a noticeable difference. I\'ve already booked my next appointment.',
  },
  {
    name: 'Jessica Chen',
    location: 'Birmingham',
    rating: 5,
    text: 'The level of care and professionalism is exceptional. Every staff member is knowledgeable and made me feel completely comfortable throughout.',
  },
  {
    name: 'Rachel Brown',
    location: 'Leeds',
    rating: 5,
    text: 'I\'ve tried other clinics before, but the results here are far superior. The consultants really listen and customise treatments to your needs.',
  },
  {
    name: 'Laura Santos',
    location: 'Bristol',
    rating: 5,
    text: 'My acne scars have significantly faded after just three treatments. This clinic is worth every penny. Fantastic experience.',
  },
  {
    name: 'Amanda Price',
    location: 'Edinburgh',
    rating: 5,
    text: 'The clinic is impeccably clean, modern and inviting. The staff genuinely cares about your results. I\'ve already referred three friends.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl md:text-5xl font-light text-accent mb-4 tracking-tight">
            What Our Clients Say
          </h2>
          <p className="text-lg text-accent/60 font-light max-w-2xl mx-auto">
            Real reviews from satisfied clients across the UK
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-6 bg-primary rounded-lg hover:shadow-md transition-all duration-300 animate-slideUp"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="text-accent/70 font-light leading-relaxed mb-6">
                "{testimonial.text}"
              </p>
              <div>
                <p className="text-sm font-light text-accent">{testimonial.name}</p>
                <p className="text-xs text-accent/60 font-light">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
