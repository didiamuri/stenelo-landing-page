"use client";

import { motion } from "framer-motion";

const plans = [
  {
    name: "Basic",
    price: "29",
    description: "Idéal pour les petits établissements qui démarrent",
    features: [
      "Jusqu'à 2 prestataires",
      "Réservations en ligne",
      "Point de vente (POS)",
      "Fiches clients basiques",
      "Rappels automatiques",
      "Support email",
    ],
    cta: "Commencer gratuitement",
    popular: false,
  },
  {
    name: "Pro",
    price: "79",
    description: "Pour les établissements en croissance",
    features: [
      "Jusqu'à 10 prestataires",
      "Toutes les fonctionnalités Basic",
      "Programme de fidélité",
      "Marketing automation",
      "CRM avancé",
      "Rapports & analytics",
      "Intégrations (WhatsApp, Google)",
      "Support prioritaire",
    ],
    cta: "Essayer 14 jours gratuit",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Sur mesure",
    description: "Pour les grandes structures et franchises",
    features: [
      "Prestataires illimités",
      "Toutes les fonctionnalités Pro",
      "Multi-établissements",
      "API & intégrations custom",
      "HR Management complet",
      "Inventory management",
      "Onboarding personnalisé",
      "Account manager dédié",
    ],
    cta: "Contacter les ventes",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Des tarifs <span className="gradient-text">transparents</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choisissez le plan qui correspond à vos besoins. Pas de frais
            cachés, annulez à tout moment.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              className={`relative rounded-3xl p-8 ${
                plan.popular
                  ? "bg-primary text-white shadow-2xl shadow-primary/25 md:scale-105"
                  : "bg-gray-50 text-gray-900"
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: plan.popular ? 0 : -10 }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent-gold text-gray-900 px-4 py-1 rounded-full text-sm font-semibold">
                  Plus populaire
                </div>
              )}

              <div className="mb-6">
                <h3
                  className={`text-2xl font-bold mb-2 ${
                    plan.popular ? "text-white" : "text-gray-900"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm ${
                    plan.popular ? "text-white/80" : "text-gray-500"
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                {plan.price === "Sur mesure" ? (
                  <div
                    className={`text-3xl font-bold ${
                      plan.popular ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Sur mesure
                  </div>
                ) : (
                  <div className="flex items-baseline gap-1">
                    <span
                      className={`text-5xl font-bold ${
                        plan.popular ? "text-white" : "text-gray-900"
                      }`}
                    >
                      €{plan.price}
                    </span>
                    <span
                      className={plan.popular ? "text-white/80" : "text-gray-500"}
                    >
                      /mois
                    </span>
                  </div>
                )}
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <svg
                      className={`w-5 h-5 shrink-0 mt-0.5 ${
                        plan.popular ? "text-white" : "text-primary"
                      }`}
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
                    <span
                      className={`text-sm ${
                        plan.popular ? "text-white/90" : "text-gray-600"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <motion.button
                type="button"
                className={`w-full py-4 rounded-xl font-semibold transition-all ${
                  plan.popular
                    ? "bg-white text-primary hover:bg-gray-100"
                    : "bg-primary text-white hover:bg-primary-dark"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
