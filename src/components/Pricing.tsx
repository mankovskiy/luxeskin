import { Check } from "lucide-react";
import { Link } from "react-router-dom";

const pricingPlans = [
  {
    name: "Single Treatment",
    description: "Perfect for trying a single procedure",
    features: [
      "One treatment session",
      "Professional consultation",
      "Aftercare advice",
    ],
  },
  {
    name: "Course Package",
    description: "Multiple treatments for best results",
    features: [
      "6 treatment sessions",
      "Customised treatment plan",
      "Priority booking",
      "10% discount on package",
      "Aftercare guidance",
    ],
    featured: true,
  },
  {
    name: "Annual Membership",
    description: "Unlimited treatments year-round",
    features: [
      "Unlimited treatments",
      "Dedicated consultant",
      "Priority 24-hour booking",
      "20% discount on all services",
      "Exclusive member events",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl md:text-5xl font-light text-accent mb-4 tracking-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-accent/60 font-light max-w-2xl mx-auto">
            Choose the package that works best for you. All prices are
            competitive and inclusive of professional consultations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-lg transition-all duration-300 animate-slideUp ${
                plan.featured
                  ? "bg-accent text-white shadow-2xl scale-100 md:scale-105"
                  : "bg-white border border-secondary/30 hover:border-accent/20"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="p-8">
                <h3
                  className={`text-2xl font-light mb-2 ${plan.featured ? "text-white" : "text-accent"}`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm font-light mb-6 ${plan.featured ? "text-white/70" : "text-accent/60"}`}
                >
                  {plan.description}
                </p>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                          plan.featured ? "bg-white/20" : "bg-accent/10"
                        }`}
                      >
                        <Check
                          size={16}
                          className={
                            plan.featured ? "text-white" : "text-accent"
                          }
                        />
                      </div>
                      <p
                        className={`text-sm font-light ${plan.featured ? "text-white/90" : "text-accent/70"}`}
                      >
                        {feature}
                      </p>
                    </div>
                  ))}
                </div>

                <Link
                  to="/book"
                  className={`block w-full py-3 font-light rounded-sm transition-all duration-300 text-center ${
                    plan.featured
                      ? "bg-white text-accent hover:bg-white/90"
                      : "bg-accent text-white hover:bg-accent/90"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-white border border-secondary/30 rounded-lg animate-fadeIn">
          <p className="text-center text-accent/60 font-light">
            Book a consultation for a personalised quote tailored to your
            specific requirements. Contact us for detailed pricing information
            on any combination of treatments.
          </p>
        </div>
      </div>
    </section>
  );
}
