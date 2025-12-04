"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sophie Martin",
    role: "Propriétaire, Salon Élégance Paris",
    image: "SM",
    content:
      "Depuis que nous utilisons Stenelo, notre gestion quotidienne est devenue un jeu d'enfant. Les réservations en ligne ont augmenté de 40% et nos clients adorent le système de fidélité !",
    rating: 5,
  },
  {
    name: "Karim Benali",
    role: "Gérant, BarberKing Lyon",
    image: "KB",
    content:
      "Le POS est incroyablement rapide et le mode hors-ligne nous a sauvés plusieurs fois. L'équipe support est toujours là quand on en a besoin. Je recommande à 100% !",
    rating: 5,
  },
  {
    name: "Marie Dupont",
    role: "Directrice, Spa Zenith Bordeaux",
    image: "MD",
    content:
      "Stenelo a transformé notre façon de gérer les abonnements et les memberships. Le billing automatique nous fait gagner des heures chaque semaine. Une vraie révolution !",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ce que disent nos <span className="gradient-text">clients</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez pourquoi des centaines d'établissements font confiance à
            Stenelo pour leur gestion quotidienne.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow border border-gray-100"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -5 }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...new Array(testimonial.rating)].map((_, i) => (
                  <motion.svg
                    key={`star-${testimonial.name}-${i}`}
                    className="w-5 h-5 text-accent-gold"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + i * 0.1 }}
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </motion.svg>
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold">
                  {testimonial.image}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
