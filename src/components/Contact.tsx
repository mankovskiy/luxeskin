import { Phone, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl md:text-5xl font-light text-accent mb-4 tracking-tight">
            Get in Touch
          </h2>
          <p className="text-lg text-accent/60 font-light max-w-2xl mx-auto">
            Have questions? We're here to help. Reach out to our team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="p-8 bg-primary rounded-lg text-center hover:shadow-lg transition-all duration-300 animate-slideUp">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Phone size={24} className="text-accent" />
            </div>
            <h3 className="text-lg font-light text-accent mb-2">Phone</h3>
            <p className="text-accent/60 font-light">+44 (0) 20 1234 5678</p>
            <p className="text-xs text-accent/50 font-light mt-2">Mon-Fri 09:00 - 18:00</p>
          </div>

          <div className="p-8 bg-primary rounded-lg text-center hover:shadow-lg transition-all duration-300 animate-slideUp" style={{ animationDelay: '100ms' }}>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Mail size={24} className="text-accent" />
            </div>
            <h3 className="text-lg font-light text-accent mb-2">Email</h3>
            <p className="text-accent/60 font-light">hello@lumineaesthetic.co.uk</p>
            <p className="text-xs text-accent/50 font-light mt-2">Response within 24 hours</p>
          </div>

          <div className="p-8 bg-primary rounded-lg text-center hover:shadow-lg transition-all duration-300 animate-slideUp" style={{ animationDelay: '200ms' }}>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <MapPin size={24} className="text-accent" />
            </div>
            <h3 className="text-lg font-light text-accent mb-2">Location</h3>
            <p className="text-accent/60 font-light text-sm">123 Bond Street, London, W1S 4PH</p>
            <p className="text-xs text-accent/50 font-light mt-2">Central London</p>
          </div>
        </div>

        <div className="bg-light rounded-lg overflow-hidden h-96 animate-slideUp" style={{ animationDelay: '300ms' }}>
          <iframe
            title="Luminé Aesthetic Clinic location on Google Maps – Bond Street, London"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.847537310845!2d-0.14284322346834464!3d51.50735097176245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487605250e8bec4f%3A0x6d43b79a5de3a0cf!2sBond%20Street%2C%20London!5e0!3m2!1sen!2suk!4v1680000000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            aria-label="Map showing Luminé clinic location at Bond Street, London"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
