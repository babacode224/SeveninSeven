import { motion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useRef } from 'react';

export default function AboutSectionEnhanced() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.95]);

  const containerVariants = {
    hidden: { scale: 0.8 },
    visible: {
      scale: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { scale: 0.8, y: 20 },
    visible: {
      scale: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const principles = [
    {
      title: 'Accessible',
      description: 'Designed for varying levels of digital literacy and device capabilities.',
      color: 'from-accent-green to-accent-cyan',
      delay: 0,
    },
    {
      title: 'Resilient',
      description: 'Engineered to function seamlessly in low-connectivity or high-latency environments.',
      color: 'from-accent-yellow to-accent-green',
      delay: 0.1,
    },
    {
      title: 'Empathetic',
      description: 'Centered on the actual pain points of the common user, ensuring technology serves humanity.',
      color: 'from-accent-purple to-accent-blue',
      delay: 0.2,
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary relative overflow-hidden">
      {/* Animated Background - SOLID COLORS */}


      <div className="container relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <motion.div
            variants={itemVariants}
            className="mb-16 text-center"
            style={{ scale }}
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              transition={{ duration: 0.8 }}
              className="h-1 bg-accent-green mb-6 mx-auto"
              style={{ maxWidth: '100px' }}
            />
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-accent-green">
              Re-engineering the African Experience
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              7in7 Tech Hub Limited is a mission-driven technology powerhouse dedicated to re-engineering the African experience through high-impact, localized digital solutions. We specialize in the development of advanced software, Artificial Intelligence (AI), and hybrid technical frameworks designed specifically for the "common African user."
            </p>
          </motion.div>

          {/* Core Philosophy - SOLID BACKGROUND */}
          <motion.div
            variants={itemVariants}
            whileHover={{ boxShadow: '0 20px 60px rgba(76, 175, 80, 0.3)' }}
            className="mb-16 p-8 rounded-xl bg-accent-green border-2 border-accent-green hover:border-accent-green transition-all duration-300"
          >
            <motion.h3
              className="text-2xl font-bold mb-4 text-white"
              whileHover={{ x: 5 }}
            >
              Our Core Philosophy: Built for the Continent
            </motion.h3>
            <p className="text-white leading-relaxed mb-6">
              While global technology often assumes high-bandwidth environments and Western consumer behaviors, 7in7 Tech Hub operates on the ground. We identify systemic friction points in African society and apply lean, robust, and intelligent technology to resolve them.
            </p>
            <motion.p
              className="text-white font-semibold italic"
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              "Our existence is defined by a single mandate: Solving real problems, not creating digital noise."
            </motion.p>
          </motion.div>

          {/* The 7in7 Approach */}
          <motion.div variants={itemVariants}>
            <motion.h3
              className="text-2xl font-bold mb-8 text-center text-accent-green"
              initial={{ scale: 0.8, y: 10 }}
              whileInView={{ scale: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              The 7in7 Approach
            </motion.h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {principles.map((principle, index) => (
                <motion.div
                  key={index}
                  whileHover={{
                    y: -12,
                    boxShadow: '0 20px 50px rgba(76, 175, 80, 0.25)',
                    borderColor: 'rgba(76, 175, 80, 0.8)',
                  }}
                  initial={{ scale: 0.8, y: 20 }}
                  whileInView={{ scale: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: principle.delay }}
                  className="p-6 rounded-xl bg-card border-2 border-border transition-all duration-300 group hover:border-accent-green"
                >
                  <motion.div
                    className={`w-12 h-12 rounded-lg bg-accent-green mb-4 flex items-center justify-center group-hover:scale-125 transition-transform duration-300`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <CheckCircle2 size={24} className="text-white" />
                  </motion.div>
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
