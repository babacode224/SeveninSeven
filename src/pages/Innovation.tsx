import { motion } from 'framer-motion';
import { Cpu, Database, Shield, Zap, Brain, Network } from 'lucide-react';

export default function Innovation() {
  const technologies = [
    {
      icon: Brain,
      title: 'Artificial Intelligence',
      description: 'Custom ML models optimized for African contexts, including medical diagnostics, crop prediction, and market analysis.',
      color: 'from-accent-pink to-accent-purple',
    },
    {
      icon: Cpu,
      title: 'Edge Computing',
      description: 'Processing power at the edge to enable offline functionality and reduce bandwidth requirements.',
      color: 'from-accent-orange to-accent-pink',
    },
    {
      icon: Database,
      title: 'Hybrid Data Architecture',
      description: 'Seamless sync between offline and online data, ensuring no data loss in low-connectivity environments.',
      color: 'from-accent-green to-accent-blue',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Military-grade encryption and compliance with international security standards.',
      color: 'from-primary to-accent-purple',
    },
    {
      icon: Zap,
      title: 'Low-Bandwidth Optimization',
      description: 'Proprietary compression and streaming technologies that work on 2G networks.',
      color: 'from-accent-cyan to-primary',
    },
    {
      icon: Network,
      title: 'Distributed Systems',
      description: 'Resilient architecture that continues functioning even during network disruptions.',
      color: 'from-accent-orange to-accent-green',
    },
  ];

  const approach = [
    {
      step: '01',
      title: 'Research',
      description: 'Deep immersion in local communities to understand real problems and constraints.',
    },
    {
      step: '02',
      title: 'Design',
      description: 'User-centric design that prioritizes simplicity and accessibility.',
    },
    {
      step: '03',
      title: 'Build',
      description: 'Agile development with continuous feedback from end-users.',
    },
    {
      step: '04',
      title: 'Deploy',
      description: 'Careful rollout with local teams ensuring smooth adoption.',
    },
    {
      step: '05',
      title: 'Iterate',
      description: 'Continuous improvement based on real-world usage patterns and feedback.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-secondary">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary">
              Innovation at 7in7
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Cutting-edge technology meets deep local understanding. We innovate not for innovation's sake, but to solve real problems.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-16 text-center">
              Our Technology Stack
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {technologies.map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0, 188, 212, 0.15)' }}
                    className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 group"
                  >
                    <motion.div
                      className={`w-14 h-14 rounded-lg bg-primary mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon size={28} className="text-white" />
                    </motion.div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">{tech.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{tech.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Innovation Process */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-secondary to-background">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-16 text-center">
              Our Innovation Process
            </motion.h2>

            <div className="max-w-4xl mx-auto">
              {/* Desktop Timeline */}
              <div className="hidden md:block">
                <div className="flex justify-between items-start relative">
                  {/* Connecting Line */}
                  <div className="absolute top-8 left-0 right-0 h-1 bg-primary" />

                  {approach.map((item, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className="flex flex-col items-center relative z-10 flex-1"
                    >
                      {/* Circle */}
                      <motion.div
                        className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-6 relative"
                        whileHover={{ scale: 1.2 }}
                      >
                        <span className="text-white font-bold text-lg">{item.step}</span>
                      </motion.div>

                      {/* Content */}
                      <div className="text-center">
                        <h3 className="text-lg font-bold mb-2 text-foreground">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Mobile Timeline */}
              <div className="md:hidden space-y-8">
                {approach.map((item, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex gap-6"
                  >
                    <motion.div
                      className="w-16 h-16 rounded-full bg-primary flex items-center justify-center flex-shrink-0"
                      whileHover={{ scale: 1.1 }}
                    >
                      <span className="text-white font-bold text-lg">{item.step}</span>
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-bold mb-2 text-foreground">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Research & Development */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
            className="max-w-3xl mx-auto"
          >
            <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-8">
              Research & Development
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground leading-relaxed mb-6"
            >
              We invest heavily in R&D, dedicating 25% of our resources to exploring emerging technologies and understanding evolving African market dynamics. Our research teams work closely with universities, NGOs, and community organizations to stay ahead of the curve.
            </motion.p>
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              From AI model optimization for edge devices to hybrid payment systems that work offline, we're constantly pushing the boundaries of what's possible in resource-constrained environments.
            </motion.p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
