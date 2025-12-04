"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "🖥️",
    title: "Custom App & Landing Pages",
    items: [
      "Landing page personnalisée",
      "Catalogue de services",
      "Booking en ligne",
      "Espace client",
      "Assistant chat intégré",
    ],
  },
  {
    icon: "💵",
    title: "Point de Vente (POS)",
    items: [
      "Paiements Mobile Money & cartes",
      "Facturation électronique (email/WhatsApp)",
      "Mode hors-ligne",
      "Association du prestataire à chaque vente",
      "Gestion du cash & reçus personnalisés",
    ],
  },
  {
    icon: "⭐",
    title: "Programme de Fidélité",
    items: ["Points à chaque achat", "Suivi des récompenses"],
  },
  {
    icon: "🎫",
    title: "Memberships / Abonnements",
    items: ["Billing automatique", "Cartes membres avec QR code"],
  },
  {
    icon: "📅",
    title: "Booking & Calendrier",
    items: [
      "Réservation en ligne",
      "Prestataires & reviews",
      "Rappels automatiques",
      "Paiement anticipé",
      "Réservation à domicile ou en salon",
    ],
  },
  {
    icon: "📈",
    title: "CRM & Service Client",
    items: [
      "Fiches client",
      "Segmentation automatique",
      "Suivi des réclamations",
      "Google Reviews intégré",
    ],
  },
  {
    icon: "📣",
    title: "Marketing Automation",
    items: [
      "Email marketing",
      "Marketing réseaux sociaux",
      "Paniers abandonnés",
      "Système de parrainage",
    ],
  },
  {
    icon: "📊",
    title: "Metrics & Rapports",
    items: [
      "Rétention",
      "Vente par période",
      "Productivité par prestataire",
    ],
  },
  {
    icon: "👥",
    title: "HR Management",
    items: [
      "Présences, congés, recrutements",
      "Commissions automatiques",
      "Permissions & rôles",
    ],
  },
  {
    icon: "📦",
    title: "Inventory",
    items: ["Suivi des stocks", "Alerte de rupture"],
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Fonctionnalités <span className="gradient-text">principales</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tout ce dont vous avez besoin pour gérer et développer votre
            établissement de beauté et bien-être.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow border border-gray-100 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <motion.div
                className="text-4xl mb-4"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  delay: index * 0.05 + 0.1,
                }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <ul className="space-y-2">
                {feature.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-gray-600"
                  >
                    <svg
                      className="w-5 h-5 text-primary shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
