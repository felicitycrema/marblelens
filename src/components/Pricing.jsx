import { motion } from "framer-motion";
import {
  Check,
  Sparkles,
  Camera,
  Video,
} from "lucide-react";

const pricingPlans = [
  {
    title: "Starter",
    price: "R299",
    icon: Camera,
    description: "Perfect for individuals and social media creators.",
    features: [
      "10 Professionally Edited Photos",
      "Basic Retouching & Color Correction",
      "High Resolution Export",
      "48 Hour Delivery",
      "1 Revision",
    ],
    featured: false,
  },
  {
    title: "Professional",
    price: "R999",
    icon: Sparkles,
    description: "Most popular package for businesses and brands.",
    features: [
      "30 Professionally Edited Photos",
      "Advanced Retouching",
      "Skin Smoothing & Object Removal",
      "Social Media Optimized Exports",
      "Priority Support",
      "24 Hour Delivery",
      "Unlimited Revisions",
    ],
    featured: true,
  },
  {
    title: "Video Production",
    price: "R1500+",
    icon: Video,
    description: "Professional editing for reels, ads and marketing videos.",
    features: [
      "Video Editing",
      "Color Grading",
      "Motion Graphics",
      "Transitions & Effects",
      "Music Synchronization",
      "4K Export",
      "Fast Turnaround",
    ],
    featured: false,
  },
];

const Pricing = () => {
  return (
    <section
      id="pricing"
      className="py-24 px-8 bg-[#0A0F1F]"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-blue-500 uppercase tracking-widest">
            Pricing Packages
          </span>

          <h2 className="text-5xl md:text-6xl font-bold mt-4">
            Choose Your Package
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Affordable creative solutions designed for individuals,
            businesses, brands and content creators.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">

          {pricingPlans.map((plan, index) => {
            const Icon = plan.icon;

            return (
              <motion.div
                key={plan.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                }}
                whileHover={{
                  y: -10,
                }}
                className={`relative rounded-3xl p-8 border transition-all duration-300 ${
                  plan.featured
                    ? "bg-blue-600 border-blue-400 shadow-2xl shadow-blue-500/30"
                    : "bg-[#111827] border-white/10"
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-black px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}

                <div className="flex items-center gap-3 mb-6">
                  <Icon size={28} />
                  <h3 className="text-2xl font-bold">
                    {plan.title}
                  </h3>
                </div>

                <p className="text-gray-200 mb-6">
                  {plan.description}
                </p>

                <div className="mb-8">
                  <span className="text-5xl font-bold">
                    {plan.price}
                  </span>
                </div>

                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3"
                    >
                      <Check
                        size={18}
                        className="text-green-400 mt-1"
                      />

                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-4 rounded-xl font-semibold transition ${
                    plan.featured
                      ? "bg-white text-black hover:bg-gray-100"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  Get Started
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Custom Quote */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-20 text-center bg-white/5 border border-white/10 rounded-3xl p-10"
        >
          <h3 className="text-3xl font-bold mb-4">
            Need a Custom Package?
          </h3>

          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            Large projects, monthly content creation, social media
            management, branding packages and commercial productions
            are quoted individually.
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition">
            Request Custom Quote
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default Pricing;