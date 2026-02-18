import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const principles = [
    {
      title: 'Accessible',
      description: 'Designed for varying levels of digital literacy and device capabilities.',
      color: 'from-accent-pink to-accent-purple',
    },
    {
      title: 'Resilient',
      description: 'Engineered to function seamlessly in low-connectivity or high-latency environments.',
      color: 'from-accent-orange to-accent-pink',
    },
    {
      title: 'Empathetic',
      description: 'Centered on the actual pain points of the common user, ensuring technology serves humanity.',
      color: 'from-accent-blue to-primary',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/20">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-accent-purple to-accent-orange bg-clip-text text-transparent">
              Re-engineering the African Experience
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              7in7 Tech Hub Limited is a mission-driven technology powerhouse dedicated to re-engineering the African experience through high-impact, localized digital solutions. We specialize in the development of advanced software, Artificial Intelligence (AI), and hybrid technical frameworks designed specifically for the "common African user."
            </p>
          </motion.div>

          {/* Core Philosophy */}
          <motion.div variants={itemVariants} className="mb-16 p-8 rounded-xl bg-card border border-border/40 hover:border-primary/50 transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4 text-primary">Our Core Philosophy: Built for the Continent</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              While global technology often assumes high-bandwidth environments and Western consumer behaviors, 7in7 Tech Hub operates on the ground. We identify systemic friction points in African society and apply lean, robust, and intelligent technology to resolve them.
            </p>
            <p className="text-foreground font-semibold italic">
              "Our existence is defined by a single mandate: Solving real problems, not creating digital noise."
            </p>
          </motion.div>

          {/* The 7in7 Approach */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-8 text-center">The 7in7 Approach</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {principles.map((principle, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0, 188, 212, 0.1)' }}
                  className="p-6 rounded-xl bg-card border border-border/40 hover:border-primary/50 transition-all duration-300 group"
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${principle.color} mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <CheckCircle2 size={24} className="text-white" />
                  </div>
                  <h4 className="text-lg font-bold mb-2 text-foreground">{principle.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{principle.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
