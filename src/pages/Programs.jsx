import { motion } from "framer-motion";
import { Code, TrendingUp, BookOpen, Award, Users, Briefcase } from "lucide-react";

const programs = [
  {
    id: 1,
    name: "Bachelor of Computer Applications",
    shortName: "BCA",
    duration: "3 Years",
    icon: Code,
    color: "from-blue-500 to-blue-600",
    highlights: [
      "Advanced programming languages",
      "Web development expertise",
      "Cloud computing fundamentals",
      "Database management systems",
    ],
    description:
      "Comprehensive program designed to develop skilled professionals in software development, web technologies, and emerging IT domains.",
    students: "1200+",
    placements: "98%",
  },
  {
    id: 2,
    name: "Bachelor of Commerce",
    shortName: "B.Com",
    duration: "3 Years",
    icon: TrendingUp,
    color: "from-green-500 to-green-600",
    highlights: [
      "Financial accounting",
      "Business management",
      "Economics principles",
      "Corporate law insights",
    ],
    description:
      "Equipping students with business acumen, financial expertise, and entrepreneurial skills for diverse career opportunities.",
    students: "900+",
    placements: "96%",
  },
  {
    id: 3,
    name: "Master of Commerce",
    shortName: "M.Com",
    duration: "2 Years",
    icon: BookOpen,
    color: "from-purple-500 to-purple-600",
    highlights: [
      "Advanced accountancy",
      "Corporate finance",
      "Business research",
      "Strategy management",
    ],
    description:
      "Postgraduate program for developing advanced expertise in commerce, finance, and business administration.",
    students: "400+",
    placements: "95%",
  },
  {
    id: 4,
    name: "MBA - Management",
    shortName: "MBA",
    duration: "2 Years",
    icon: Briefcase,
    color: "from-orange-500 to-orange-600",
    highlights: [
      "Strategic management",
      "Digital marketing",
      "Business analytics",
      "Leadership development",
    ],
    description:
      "Transform into a business leader with our industry-aligned MBA program covering modern management practices.",
    students: "500+",
    placements: "97%",
  },
];

const facilities = [
  {
    icon: Code,
    title: "Advanced Labs",
    desc: "500+ workstations with latest software and technology",
  },
  {
    icon: Users,
    title: "Expert Faculty",
    desc: "Experienced professionals with industry background",
  },
  {
    icon: Award,
    title: "Certifications",
    desc: "Industry-recognized certifications integrated with curriculum",
  },
  {
    icon: Briefcase,
    title: "Internships",
    desc: "Real-world internship opportunities with top companies",
  },
];

export default function Programs() {
  return (
    <div className="min-h-screen bg-linear-to-r from-blue-900/95 to-blue-700/95">
      {/* Header */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-linear-to-r from-blue-900/95 to-blue-700/95 -z-10" />

        <motion.div
          className="text-center text-white max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Academic <span className="text-cyan-300">Programs</span>
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 leading-relaxed">
            Choose from our comprehensive range of undergraduate and postgraduate programs designed for career excellence
          </p>
        </motion.div>
      </section>

      {/* Programs Grid */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-blue-600">Programs</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              From undergraduate to postgraduate, we offer world-class education across multiple disciplines
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {programs.map((program, index) => {
              const Icon = program.icon;
              return (
                <motion.div
                  key={program.id}
                  className={`group bg-linear-to-br ${program.color} p-8 rounded-2xl text-white shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden relative`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ translateY: -8 }}
                >
                  {/* Background Pattern */}
                  <div className="absolute top-0 right-0 opacity-10 -mr-8 -mt-8">
                    <Icon size={200} />
                  </div>

                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                          {program.shortName}
                        </h3>
                        <p className="text-sm text-white/90">{program.name}</p>
                      </div>
                      <Icon className="w-12 h-12 text-white/80" />
                    </div>

                    {/* Duration & Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-white/20">
                      <div>
                        <p className="text-xs text-white/80 uppercase tracking-wide">Duration</p>
                        <p className="text-lg font-semibold">{program.duration}</p>
                      </div>
                      <div>
                        <p className="text-xs text-white/80 uppercase tracking-wide">Students</p>
                        <p className="text-lg font-semibold">{program.students}</p>
                      </div>
                      <div>
                        <p className="text-xs text-white/80 uppercase tracking-wide">Placement</p>
                        <p className="text-lg font-semibold">{program.placements}</p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-white/95 mb-6 leading-relaxed">
                      {program.description}
                    </p>

                    {/* Highlights */}
                    <div>
                      <p className="text-sm font-semibold mb-3 uppercase tracking-wide text-white/90">
                        Key Highlights
                      </p>
                      <ul className="space-y-2">
                        {program.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-white/80 mt-1.5 shrink-0" />
                            <span className="text-sm text-white/90">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="mt-6 w-full px-4 py-2.5 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-all duration-300"
                    >
                      Learn More
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-blue-50 to-green-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Learning <span className="text-blue-600">Facilities</span>
            </h2>
            <p className="text-gray-600 text-lg">
              World-class infrastructure supporting all academic programs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((facility, index) => {
              const Icon = facility.icon;
              return (
                <motion.div
                  key={index}
                  className="p-6 bg-linear-to-br from-blue-50 to-gray-50 rounded-xl border border-gray-200 hover:border-blue-500 transition-all duration-300 group cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ translateY: -4 }}
                >
                  <Icon className="w-8 h-8 text-blue-600 mb-4 group-hover:scale-110 transition" />
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">
                    {facility.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{facility.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Ready to Begin Your Journey?
          </motion.h2>
          <motion.p
            className="text-lg text-blue-100 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Join thousands of successful graduates from SOCMACS
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition">
              Apply Now
            </button>
            <button className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition">
              Download Brochure
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
