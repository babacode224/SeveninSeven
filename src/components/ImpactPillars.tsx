import { motion } from 'framer-motion';
import { Zap, TrendingUp, Users, Globe } from 'lucide-react';

export default function ImpactPillars() {
  const pillars = [
    {
      sector: 'Healthcare',
      focus: 'AI-driven diagnostics & telemedicine',
      goal: 'Reducing mortality rates by providing "clinic-in-your-pocket" capabilities for underserved regions.',
      icon: Zap,
      color: 'from-accent-pink to-accent-purple',
    },
    {
      sector: 'Fintech & Hybrid Tech',
      focus: 'Localized payment gateways & offline transaction tools',
      goal: 'Bridging the gap between traditional cash economies and the digital future without alienating the unbanked.',
      icon: TrendingUp,
      color: 'from-accent-orange to-accent-pink',
    },
    {
      sector: 'AgriTech',
      focus: 'Supply chain optimization & data-driven yield forecasting',
      goal: 'Empowering smallholder farmers with AI tools to predict weather patterns and connect directly to markets.',
      icon: Globe,
      color: 'from-accent-green to-accent-blue',
    },
    {
      sector: 'EdTech',
      focus: 'Low-data educational platforms & skill-acquisition software',
      goal: 'Democratizing access to world-class technical education for African youth, regardless of their location.',
      icon: Users,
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
    <section className="py-20 md:py-32 bg-background">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-16 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Driving Impact Across Key Sectors
            </h2>
            <p className="text-lg text-muted-foreground">
              7in7 Tech Hub deploys its expertise across the most critical pillars of African development, building the infrastructure for a modern, digital Africa.
            </p>
          </motion.div>

          {/* Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0, 188, 212, 0.15)' }}
                  className="group p-8 rounded-xl bg-card border border-border/40 hover:border-primary/50 transition-all duration-300 cursor-pointer"
                >
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${pillar.color} mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={28} className="text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-2 text-foreground">{pillar.sector}</h3>
                  <p className="text-sm font-semibold text-primary mb-4">{pillar.focus}</p>
                  <p className="text-muted-foreground leading-relaxed">{pillar.goal}</p>

                  {/* Arrow */}
                  <div className="mt-6 flex items-center text-primary group-hover:translate-x-2 transition-transform duration-300">
                    <span className="text-sm font-semibold">Learn more</span>
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
