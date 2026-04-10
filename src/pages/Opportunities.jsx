import { motion } from "framer-motion";
import { BookOpen, Cpu, Users, Utensils, Heart, Lock } from "lucide-react";

const campusFeatures = [
  {
    title: "Smart Classrooms",
    desc: "Interactive learning with modern AV equipment",
    icon: BookOpen,
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Advanced Computer Labs",
    desc: "500+ workstations with latest technology",
    icon: Cpu,
    color: "from-purple-500 to-purple-600",
  },
  {
    title: "Student Activities",
    desc: "Cultural fests, hackathons, and events",
    icon: Users,
    color: "from-pink-500 to-pink-600",
  },
  {
    title: "Hygienic Cafeteria",
    desc: "Multi-cuisine food court with quality meals",
    icon: Utensils,
    color: "from-orange-500 to-orange-600",
  },
  {
    title: "Health & Wellness",
    desc: "24/7 medical facilities and counseling",
    icon: Heart,
    color: "from-red-500 to-red-600",
  },
  {
    title: "24-Hour Security",
    desc: "CCTV surveillance and biometric access",
    icon: Lock,
    color: "from-gray-600 to-gray-700",
  },
];

export default function Opportunities() {
  return (
    <div id="about" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-gray-50 to-white">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          Campus <span className="text-blue-600">Features</span>
        </h2>
        <p className="text-gray-600 text-lg">Everything for your academic and personal growth</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {campusFeatures.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={index}
              className={`bg-linear-to-br ${feature.color} p-6 rounded-xl text-white shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, translateY: -5 }}
            >
              <Icon className="w-8 h-8 mb-4 group-hover:scale-110 transition" />
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-white/90 leading-relaxed">{feature.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}