import { motion } from 'framer-motion';
import { Zap, TrendingUp, Globe, Users } from 'lucide-react';
import { useRef } from 'react';

interface ImpactPillarsEnhancedProps {
  healthcareImage?: string;
  fintechImage?: string;
  agricultureImage?: string;
  educationImage?: string;
}

export default function ImpactPillarsEnhanced({
  healthcareImage,
  fintechImage,
  agricultureImage,
  educationImage,
}: ImpactPillarsEnhancedProps) {
  const ref = useRef(null);


  const pillars = [
    {
      sector: 'Healthcare',
      focus: 'AI-driven diagnostics & telemedicine',
      goal: 'Reducing mortality rates by providing "clinic-in-your-pocket" capabilities for underserved regions.',
      icon: Zap,
      color: 'from-accent-green to-accent-cyan',
      bgColor: 'bg-accent-green',
      delay: 0,
      image: healthcareImage,
    },
    {
      sector: 'Fintech & Hybrid Tech',
      focus: 'Localized payment gateways & offline transaction tools',
      goal: 'Bridging the gap between traditional cash economies and the digital future without alienating the unbanked.',
      icon: TrendingUp,
      color: 'from-accent-yellow to-accent-green',
      bgColor: 'bg-accent-yellow',
      delay: 0.1,
      image: fintechImage,
    },
    {
      sector: 'AgriTech',
      focus: 'Supply chain optimization & data-driven yield forecasting',
      goal: 'Empowering smallholder farmers with AI tools to predict weather patterns and connect directly to markets.',
      icon: Globe,
      color: 'from-accent-cyan to-accent-blue',
      bgColor: 'bg-accent-cyan',
      delay: 0.2,
      image: agricultureImage,
    },
    {
      sector: 'EdTech',
      focus: 'Low-data educational platforms & skill-acquisition software',
      goal: 'Democratizing access to world-class technical education for African youth, regardless of their location.',
      icon: Users,
      color: 'from-accent-purple to-accent-blue',
      bgColor: 'bg-accent-blue',
      delay: 0.3,
      image: educationImage,
    },
  ];

  const containerVariants = {
    hidden: { scale: 0.8 },
    visible: {
      scale: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { scale: 0.8, y: 20 },
    visible: {
      scale: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };



  return (
    <section ref={ref} className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Animated Background Elements - SOLID COLORS NO OPACITY */}


      <div className="container relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-16 text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              transition={{ duration: 0.8 }}
              className="h-1 bg-accent-green mb-6 mx-auto"
              style={{ maxWidth: '100px' }}
            />
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-accent-green">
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
                  whileHover={{
                    y: -12,
                    boxShadow: '0 30px 60px rgba(76, 175, 80, 0.3)',
                    borderColor: 'rgba(76, 175, 80, 0.8)',
                  }}
                  initial={{ scale: 0.8, y: 20 }}
                  whileInView={{ scale: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: pillar.delay }}
                  className="relative rounded-xl bg-zinc-900 border-2 border-transparent hover:border-accent-green transition-all duration-300 cursor-pointer group overflow-hidden min-h-[400px] flex flex-col justify-end"
                >
                  {/* Background Image with Overlay */}
                  {pillar.image && (
                    <>
                      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                        <img
                          src={pillar.image}
                          alt={pillar.sector}
                          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-500"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-80" />
                    </>
                  )}

                  {/* Content */}
                  <div className="relative p-8 z-10">
                    {/* Icon */}
                    <motion.div
                      className={`w-14 h-14 rounded-lg ${pillar.bgColor} mb-6 flex items-center justify-center group-hover:scale-125 transition-transform duration-300 shadow-lg`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon size={28} className="text-white" />
                    </motion.div>

                    {/* Sector Title */}
                    <h3 className="text-2xl font-bold mb-2 text-white">{pillar.sector}</h3>

                    {/* Focus Area */}
                    <p className="text-sm font-semibold mb-4 text-accent-green">
                      {pillar.focus}
                    </p>

                    {/* Goal */}
                    <p className="text-sm text-gray-300 leading-relaxed mb-6 group-hover:text-white transition-colors duration-300">{pillar.goal}</p>

                    {/* Learn More Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      className={`text-sm font-semibold text-white ${pillar.bgColor} px-4 py-2 rounded-lg transition-all duration-300 hover:shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0`}
                    >
                      Learn more
                    </motion.button>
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
