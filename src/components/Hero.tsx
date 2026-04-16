import { Link } from "react-router-dom";
import heroImage from "../images/hero.jpg";

// const HERO_WEBP =
//   "https://images.pexels.com/photos/3808217/pexels-photo-3808217.jpeg?auto=compress&cs=tinysrgb&w=800&fm=webp";
// const HERO_JPEG = `${import.meta.env.BASE_URL}images/hero.jpg`;
// "https://images.pexels.com/photos/3808217/pexels-photo-3808217.jpeg?auto=compress&cs=tinysrgb&w=800";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-16 bg-gradient-to-b from-primary via-light to-white overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-1/4 w-72 h-72 bg-secondary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-20">
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h1 className="text-5xl md:text-6xl font-light text-accent leading-tight tracking-tight mb-4">
                Advanced Aesthetic Treatments in the UK
              </h1>
              <p className="text-lg text-accent/60 font-light leading-relaxed">
                Laser, skin and beauty experts delivering professional aesthetic
                treatments with cutting-edge technology.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/book"
                className="px-8 py-3 bg-accent text-white font-light rounded-sm hover:bg-accent/90 transition-all duration-300 hover:shadow-lg text-center"
              >
                Book Consultation
              </Link>
              <Link
                to="/services"
                className="px-8 py-3 border border-accent text-accent font-light rounded-sm hover:bg-accent/5 transition-colors duration-300 text-center"
              >
                Learn More
              </Link>
            </div>

            <div className="flex gap-8 pt-4">
              <div>
                <p className="text-2xl font-light text-accent">500+</p>
                <p className="text-sm text-accent/60 font-light">
                  Treatments Monthly
                </p>
              </div>
              <div>
                <p className="text-2xl font-light text-accent">98%</p>
                <p className="text-sm text-accent/60 font-light">
                  Client Satisfaction
                </p>
              </div>
              <div>
                <p className="text-2xl font-light text-accent">15+</p>
                <p className="text-sm text-accent/60 font-light">
                  Years Experience
                </p>
              </div>
            </div>
          </div>

          <div className="relative h-96 md:h-full animate-slideUp">
            <picture>
              {/* <source srcSet={HERO_WEBP} type="image/webp" /> */}
              <img
                src={heroImage}
                alt="Professional aesthetic treatment being performed at Luminé clinic"
                className="w-full h-full object-cover rounded-lg shadow-2xl"
                // fetchPriority="high"
                width="800"
                height="600"
                decoding="sync"
                loading="eager"
              />
            </picture>
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"
              aria-hidden="true"
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}
