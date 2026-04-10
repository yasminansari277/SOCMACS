import { motion } from "framer-motion";
import { Briefcase, TrendingUp, Network, Award } from "lucide-react";

const features = [
  {
    title: "Industry Placement",
    desc: "98% placement rate with top MNCs and startups.",
    icon: Briefcase,
  },
  {
    title: "Career Growth",
    desc: "Mentorship programs and internship opportunities.",
    icon: TrendingUp,
  },
  {
    title: "Strong Alumni Network",
    desc: "Connected with successful professionals worldwide.",
    icon: Network,
  },
  {
    title: "Award & Recognition",
    desc: "NAAC accredited with various awards and certifications.",
    icon: Award,
  },
];

export default function FeatureSection() {
  return (
    <div className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-blue-50 to-white">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
          Why Choose <span className="text-blue-600">SOCMACS</span>?
        </h2>
        <p className="text-gray-600 text-lg mt-2">Comprehensive support for your success</p>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
        {features.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={index}
              className="group bg-white p-8 rounded-xl border border-gray-200 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-blue-500 cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="mb-4 text-blue-600 group-hover:text-blue-700 transition">
                <Icon size={28} />
              </div>

              <h3 className="text-lg font-semibold mb-2 text-gray-900 group-hover:text-blue-600 transition">
                {item.title}
              </h3>

              <p className="text-sm text-gray-600">
                {item.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}