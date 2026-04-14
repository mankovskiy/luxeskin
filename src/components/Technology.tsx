// import { Shield, Gauge, Award } from 'lucide-react';

// const technologies = [
//   {
//     icon: Gauge,
//     title: 'Cutting-Edge Equipment',
//     description: 'Latest generation laser and treatment systems imported from leading manufacturers worldwide.',
//   },
//   {
//     icon: Shield,
//     title: 'Safety Certified',
//     description: 'All equipment meets stringent UK and EU medical device standards for absolute safety.',
//   },
//   {
//     icon: Award,
//     title: 'Proven Results',
//     description: 'Clinically tested treatments with proven efficacy backed by independent clinical studies.',
//   },
// ];

// export default function Technology() {
//   return (
//     <section id="technology" className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16 animate-fadeIn">
//           <h2 className="text-4xl md:text-5xl font-light text-accent mb-4 tracking-tight">
//             Advanced Technology
//           </h2>
//           <p className="text-lg text-accent/60 font-light max-w-2xl mx-auto">
//             We invest in the latest aesthetic technology to ensure you receive the safest, most effective treatments available.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {technologies.map((tech, index) => {
//             const Icon = tech.icon;
//             return (
//               <div
//                 key={index}
//                 className="p-8 border border-secondary/30 rounded-lg hover:border-accent/20 hover:bg-primary/50 transition-all duration-300 animate-slideUp"
//                 style={{ animationDelay: `${index * 100}ms` }}
//               >
//                 <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
//                   <Icon size={24} className="text-accent" />
//                 </div>
//                 <h3 className="text-xl font-light text-accent mb-3">{tech.title}</h3>
//                 <p className="text-accent/60 font-light leading-relaxed">{tech.description}</p>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }
