import { useState } from 'react';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your enquiry. We will be in touch shortly.');
    setFormData({ name: '', email: '', phone: '', service: '', date: '', message: '' });
  };

  return (
    <section id="booking" className="py-20 bg-light">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fadeIn">
          <h2 className="text-4xl md:text-5xl font-light text-accent mb-4 tracking-tight">
            Book Your Consultation
          </h2>
          <p className="text-lg text-accent/60 font-light">
            Take the first step towards your aesthetic goals. Our team will be in touch within 24 hours.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-lg shadow-lg animate-slideUp">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-light text-accent mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:outline-none focus:border-accent/50 font-light transition-colors duration-300"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-light text-accent mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:outline-none focus:border-accent/50 font-light transition-colors duration-300"
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-light text-accent mb-2">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:outline-none focus:border-accent/50 font-light transition-colors duration-300"
                placeholder="+44 (0) 20 1234 5678"
              />
            </div>
            <div>
              <label className="block text-sm font-light text-accent mb-2">Service of Interest</label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:outline-none focus:border-accent/50 font-light transition-colors duration-300 bg-white"
              >
                <option value="">Select a service</option>
                <option value="laser-hair">Laser Hair Removal</option>
                <option value="skin-treatments">Skin Treatments</option>
                <option value="anti-ageing">Anti-Ageing</option>
                <option value="facials">Facials</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-light text-accent mb-2">Preferred Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:outline-none focus:border-accent/50 font-light transition-colors duration-300"
            />
          </div>

          <div>
            <label className="block text-sm font-light text-accent mb-2">Additional Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:outline-none focus:border-accent/50 font-light transition-colors duration-300 resize-none"
              placeholder="Tell us about your aesthetic concerns or goals..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-accent text-white font-light rounded-lg hover:bg-accent/90 transition-colors duration-300"
          >
            Book Consultation
          </button>

          <p className="text-xs text-accent/60 font-light text-center">
            We respect your privacy. Your information will only be used to contact you about your consultation.
          </p>
        </form>
      </div>
    </section>
  );
}
