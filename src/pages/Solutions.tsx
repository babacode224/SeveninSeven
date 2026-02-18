import { motion } from 'framer-motion';
import { Stethoscope, CreditCard, Leaf, BookOpen, CheckCircle2 } from 'lucide-react';

export default function Solutions() {
  const solutions = [
    {
      icon: Stethoscope,
      title: 'ClinicConnect',
      subtitle: 'AI-Powered Telemedicine Platform',
      description: 'Bringing healthcare to underserved regions through intelligent diagnostics and remote consultations.',
      features: [
        'AI-driven symptom analysis',
        'Offline-first architecture',
        'Low-bandwidth support',
        'Multi-language support',
        'Integration with local pharmacies',
      ],
      color: 'from-accent-pink to-accent-purple',
    },
    {
      icon: CreditCard,
      title: 'PayFlow',
      subtitle: 'Hybrid Payment Gateway',
      description: 'Seamlessly bridge traditional cash economies with digital payments without alienating the unbanked.',
      features: [
        'USSD support',
        'Offline transactions',
        'Micro-transaction support',
        'Real-time settlement',
        'Multi-currency support',
      ],
      color: 'from-accent-orange to-accent-pink',
    },
    {
      icon: Leaf,
      title: 'HarvestAI',
      subtitle: 'Agricultural Intelligence Platform',
      description: 'Empowering farmers with data-driven insights for yield optimization and market access.',
      features: [
        'Weather forecasting',
        'Crop health monitoring',
        'Market price tracking',
        'Supply chain optimization',
        'Direct buyer connections',
      ],
      color: 'from-accent-green to-accent-blue',
    },
    {
      icon: BookOpen,
      title: 'SkillHub',
      subtitle: 'Low-Data EdTech Platform',
      description: 'Democratizing access to world-class technical education for African youth.',
      features: [
        'Low-data courses',
        'Offline learning',
        'Certification programs',
        'Peer learning',
        'Job placement support',
      ],
      color: 'from-primary to-accent-purple',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
      <section className="py-20 md:py-32 bg-gradient-to-b from-primary/10 to-background">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary">
              Our Solutions
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Purpose-built technology for Africa's most critical challenges. Each solution is engineered for resilience, accessibility, and real-world impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {solutions.map((solution, index) => {
                const Icon = solution.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ y: -12, boxShadow: '0 30px 60px rgba(0, 188, 212, 0.2)' }}
                    className="p-8 rounded-xl bg-card border border-border/40 hover:border-primary/50 transition-all duration-300 group flex flex-col"
                  >
                    {/* Icon */}
                    <motion.div
                      className={`w-16 h-16 rounded-lg bg-primary mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon size={32} className="text-white" />
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold mb-2 text-foreground">{solution.title}</h3>
                    <p className="text-sm font-semibold text-primary mb-4">{solution.subtitle}</p>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed mb-6 flex-1">{solution.description}</p>

                    {/* Features */}
                    <div className="space-y-3 pt-6 border-t border-border/40">
                      {solution.features.map((feature, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="flex items-center gap-3"
                        >
                          <CheckCircle2 size={18} className="text-primary flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* CTA */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="mt-6 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 w-full"
                    >
                      Learn More
                    </motion.button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
            className="max-w-3xl mx-auto"
          >
            <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-12 text-center">
              Why Choose 7in7 Solutions?
            </motion.h2>

            <div className="space-y-6">
              {[
                {
                  title: 'Built for Africa',
                  description: 'Every feature is designed with African users in mind—low bandwidth, offline-first, and culturally relevant.',
                },
                {
                  title: 'Proven Impact',
                  description: 'Our solutions have already transformed lives across healthcare, fintech, agriculture, and education sectors.',
                },
                {
                  title: 'Scalable & Secure',
                  description: 'Enterprise-grade security and architecture that scales from 100 to 1 million users without compromise.',
                },
                {
                  title: 'Local Support',
                  description: 'Dedicated teams in-country to ensure implementation success and continuous optimization.',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 8 }}
                  className="p-6 rounded-lg bg-card border border-border/40 hover:border-primary/50 transition-all duration-300"
                >
                  <h3 className="text-xl font-bold mb-2 text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
