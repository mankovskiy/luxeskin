import { Link } from 'react-router-dom';
import { Instagram, Facebook, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-accent text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-light tracking-tight mb-4">Luminé</h3>
            <p className="text-white/70 font-light text-sm">
              Premium aesthetic treatments delivered with care and expertise across the UK.
            </p>
          </div>

          <div>
            <h4 className="font-light text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-white/70 font-light text-sm">
              <li><Link to="/services" className="hover:text-white transition-colors">Laser Hair Removal</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Skin Treatments</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Anti-Ageing</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Facials</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-light text-lg mb-4">Company</h4>
            <ul className="space-y-2 text-white/70 font-light text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><button className="hover:text-white transition-colors">Privacy Policy</button></li>
              <li><button className="hover:text-white transition-colors">Terms of Service</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-light text-lg mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <button className="text-white/70 hover:text-white transition-colors">
                <Instagram size={20} />
              </button>
              <button className="text-white/70 hover:text-white transition-colors">
                <Facebook size={20} />
              </button>
              <button className="text-white/70 hover:text-white transition-colors">
                <Linkedin size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <p className="text-center text-white/60 font-light text-sm">
            &copy; {currentYear} Luminé Aesthetic Clinic. All rights reserved. Registered in England and Wales.
          </p>
        </div>
      </div>
    </footer>
  );
}
