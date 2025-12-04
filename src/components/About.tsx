"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "500+", label: "Établissements actifs" },
  { value: "50K+", label: "Réservations/mois" },
  { value: "99.9%", label: "Disponibilité" },
  { value: "24/7", label: "Support client" },
];

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            À propos de <span className="gradient-text">Stenelo</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Stenelo est la solution SaaS conçue pour simplifier la gestion
            quotidienne des salons de beauté, spas, barbershops, coachs sportifs
            et centres de bien-être. Notre plateforme tout-en-un centralise
            toutes vos opérations — réservations, ventes, fidélisation,
            marketing et ressources humaines — dans une interface intuitive et
            moderne. Concentrez-vous sur ce que vous faites de mieux : offrir
            une expérience exceptionnelle à vos clients.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                className="text-4xl md:text-5xl font-bold text-primary mb-2"
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  delay: index * 0.1 + 0.2,
                }}
              >
                {stat.value}
              </motion.div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
