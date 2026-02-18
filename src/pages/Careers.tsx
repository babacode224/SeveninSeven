import { motion } from 'framer-motion';
import { Heart, Zap, Users, TrendingUp, MapPin, Briefcase } from 'lucide-react';

export default function Careers() {
  const benefits = [
    {
      icon: Heart,
      title: 'Meaningful Work',
      description: 'Work on solutions that directly impact millions of lives across Africa.',
      color: 'from-accent-pink to-accent-purple',
    },
    {
      icon: Zap,
      title: 'Innovation Culture',
      description: 'Collaborate with brilliant minds pushing the boundaries of technology.',
      color: 'from-accent-orange to-accent-pink',
    },
    {
      icon: Users,
      title: 'Diverse Team',
      description: 'Work alongside talented professionals from across Africa and the world.',
      color: 'from-accent-green to-accent-blue',
    },
    {
      icon: TrendingUp,
      title: 'Growth Opportunities',
      description: 'Continuous learning and career development in a fast-growing company.',
      color: 'from-primary to-accent-purple',
    },
  ];

  const openPositions = [
    {
      title: 'Senior AI Engineer',
      department: 'Engineering',
      location: 'Nairobi, Kenya',
      type: 'Full-time',
    },
    {
      title: 'Product Manager',
      department: 'Product',
      location: 'Lagos, Nigeria',
      type: 'Full-time',
    },
    {
      title: 'Healthcare Solutions Specialist',
      department: 'Solutions',
      location: 'Kampala, Uganda',
      type: 'Full-time',
    },
    {
      title: 'Data Scientist',
      department: 'Data & Analytics',
      location: 'Johannesburg, South Africa',
      type: 'Full-time',
    },
    {
      title: 'Community Manager',
      department: 'Community',
      location: 'Remote (Africa)',
      type: 'Full-time',
    },
    {
      title: 'DevOps Engineer',
      department: 'Infrastructure',
      location: 'Nairobi, Kenya',
      type: 'Full-time',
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
      <section className="py-20 md:py-32 bg-gradient-to-b from-primary/10 to-background">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary">
              Join Our Team
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Help us build technology that transforms Africa. We're looking for passionate, talented individuals who believe in our mission.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-16 text-center">
              Why Join 7in7?
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0, 188, 212, 0.15)' }}
                    className="p-8 rounded-xl bg-card border border-border/40 hover:border-primary/50 transition-all duration-300 group"
                  >
                    <motion.div
                      className={`w-14 h-14 rounded-lg bg-primary mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon size={28} className="text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-3 text-foreground">{benefit.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-16 text-center">
              Open Positions
            </motion.h2>

            <div className="max-w-4xl mx-auto space-y-4">
              {openPositions.map((position, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 8, boxShadow: '0 10px 30px rgba(0, 188, 212, 0.1)' }}
                  className="p-6 rounded-xl bg-card border border-border/40 hover:border-primary/50 transition-all duration-300 group cursor-pointer"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                        {position.title}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Briefcase size={16} />
                          {position.department}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={16} />
                          {position.location}
                        </div>
                        <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                          {position.type}
                        </div>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 whitespace-nowrap"
                    >
                      Apply Now
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Culture */}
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
              Our Culture
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground leading-relaxed mb-6"
            >
              At 7in7, we believe that great technology comes from diverse, passionate teams. We foster a culture of:
            </motion.p>

            <motion.ul
              variants={containerVariants}
              className="space-y-4"
            >
              {[
                'Radical transparency and open communication',
                'Continuous learning and skill development',
                'Work-life balance and well-being',
                'Diversity, equity, and inclusion',
                'Ownership and accountability',
                'Collaboration and mutual support',
              ].map((item, index) => (
                <motion.li
                  key={index}
                  variants={itemVariants}
                  className="flex items-center gap-3 text-lg text-muted-foreground"
                >
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
