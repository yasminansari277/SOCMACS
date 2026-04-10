import { motion } from "framer-motion";
import { Award, Users, Globe, BookOpen, Lightbulb, Heart } from "lucide-react";

const stats = [
  { number: "1998", label: "Founded", description: "Established" },
  { number: "5000+", label: "Students", description: "Currently Enrolled" },
  { number: "98%", label: "Placement", description: "Success Rate" },
  { number: "200+", label: "Partners", description: "Industry & Academic" },
];

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Embracing cutting-edge technologies and progressive teaching methodologies",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Users,
    title: "Inclusivity",
    description: "Creating an environment where every student can thrive and excel",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Globe,
    title: "Global Focus",
    description: "Preparing students for international career opportunities",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Heart,
    title: "Excellence",
    description: "Commitment to highest standards in academics and character building",
    color: "from-pink-500 to-red-500",
  },
];

const achievements = [
  {
    title: "NAAC Accreditation",
    desc: "Recognized for academic excellence and institutional practices",
    icon: "🏆",
  },
  {
    title: "Industry Partnerships",
    desc: "Collaborations with 200+ companies ensuring quality placements",
    icon: "🤝",
  },
  {
    title: "World-Class Infrastructure",
    desc: "24-acre campus with 500+ advanced computer labs and facilities",
    icon: "🏢",
  },
  {
    title: "Faculty Excellence",
    desc: "Highly qualified professors with PhD degrees and industry experience",
    icon: "👨‍🎓",
  },
  {
    title: "Student Success",
    desc: "Alumni placed in leading companies like Google, Microsoft, TCS, Infosys",
    icon: "🚀",
  },
  {
    title: "Campus Life",
    desc: "Vibrant cultural events, hackathons, sports, and extracurriculars",
    icon: "🎭",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-linear-to-r from-blue-900/95 to-blue-700/95">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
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
            About <span className="text-cyan-300">SOCMACS</span>
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 leading-relaxed">
            School of Commerce, Management & Computer Studies - A premier institute committed to excellence, innovation, and holistic development
          </p>
        </motion.div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-white to-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <motion.div
              className="p-8 bg-linear-to-br from-blue-50 to-blue-100 rounded-2xl border border-blue-200"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="w-8 h-8 text-blue-600" />
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">
                To provide quality education that empowers students with knowledge, skills, and values necessary for meaningful contributions to society. We are dedicated to fostering critical thinking, innovation, and ethical leadership in an inclusive and supportive environment.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              className="p-8 bg-linear-to-br from-purple-50 to-purple-100 rounded-2xl border border-purple-200"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <Globe className="w-8 h-8 text-purple-600" />
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Our Vision</h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">
                To be recognized as a leading institution that nurtures global citizens and industry-ready professionals. We envision a campus where academic excellence, innovation, and holistic development converge to create transformative educational experiences.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Stats */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-blue-600 via-blue-700 to-blue-800 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl -ml-48 -mb-48" />
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            SOCMACS by Numbers
          </motion.h2>

          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <h3 className="text-4xl sm:text-5xl font-bold mb-2 text-cyan-300">
                  {stat.number}
                </h3>
                <p className="text-lg font-semibold text-white">{stat.label}</p>
                <p className="text-sm text-blue-100">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-blue-50 to-purple-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Core <span className="text-blue-600">Values</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              These principles guide everything we do and shape our institutional culture
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  className={`bg-linear-to-br ${value.color} p-6 rounded-xl text-white shadow-lg hover:shadow-xl transition-all duration-300`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ translateY: -8 }}
                >
                  <Icon className="w-10 h-10 mb-4 text-white/90" />
                  <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                  <p className="text-white/90 text-sm leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-white to-green-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Key <span className="text-blue-600">Achievements</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Milestones that define our commitment to excellence
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                className="p-6 bg-white rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-4xl mb-4">{achievement.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {achievement.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {achievement.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History & Overview */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-blue-600">Journey</span>
            </h2>
          </motion.div>

          <motion.div
            className="bg-linear-to-br from-blue-50 to-gray-50 p-8 rounded-xl border border-blue-200"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p className="text-lg">
                <span className="font-semibold text-blue-600">Established in 1998</span>, SOCMACS has grown from a vision to provide quality education into one of India's premier educational institutions. Our journey reflects decades of commitment to academic excellence, innovation, and student development.
              </p>

              <p>
                With a sprawling <span className="font-semibold">24-acre campus</span> equipped with state-of-the-art infrastructure, we provide an environment that fosters both academic and personality development. Our facilities include <span className="font-semibold">500+ advanced computer labs</span>, a <span className="font-semibold">25,000+ book library</span>, modern auditorium, and comfortable hostel accommodations.
              </p>

              <p>
                Our <span className="font-semibold">expert faculty members</span> bring a wealth of industry experience and academic rigor to the classroom. With PhD holders, industry veterans, and research scholars, our faculty is dedicated to mentoring the next generation of leaders and professionals.
              </p>

              <p>
                The success of SOCMACS is reflected in our <span className="font-semibold">98% placement rate</span> and strong alumni network. Our graduates work in leading companies worldwide including Google, Microsoft, Infosys, TCS, and many more, making significant contributions to their respective fields.
              </p>

              <p>
                Beyond academics, we believe in <span className="font-semibold">holistic development</span>. Our vibrant campus life includes cultural festivals, technical hackathons, sports competitions, and various clubs that help students discover their talents and build leadership skills.
              </p>
            </div>
          </motion.div>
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
            Join Our Community
          </motion.h2>
          <motion.p
            className="text-lg text-blue-100 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Experience excellence, innovation, and personal growth at SOCMACS
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition">
              Explore Programs
            </button>
            <button className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition">
              Contact Admissions
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
