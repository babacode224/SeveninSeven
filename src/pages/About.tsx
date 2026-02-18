import { motion } from 'framer-motion';
import { Award, Target, Users, Zap } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Mission-Driven',
      description: 'Every solution we build is designed to solve real problems affecting real people across Africa.',
      color: 'from-accent-pink to-accent-purple',
    },
    {
      icon: Users,
      title: 'Community-Focused',
      description: 'We believe in co-creating solutions with communities, ensuring technology serves their needs.',
      color: 'from-accent-orange to-accent-pink',
    },
    {
      icon: Zap,
      title: 'Innovation-Driven',
      description: 'We push boundaries with cutting-edge AI, hybrid tech, and localized solutions.',
      color: 'from-accent-green to-accent-blue',
    },
    {
      icon: Award,
      title: 'Excellence-Focused',
      description: 'We maintain the highest standards of quality, security, and user experience.',
      color: 'from-primary to-accent-purple',
    },
  ];

  const milestones = [
    { year: '2018', event: '7in7 Tech Hub Founded' },
    { year: '2019', event: 'First Healthcare Solution Launched' },
    { year: '2020', event: 'Expanded to FinTech & AgriTech' },
    { year: '2021', event: 'EdTech Platform Released' },
    { year: '2022', event: '1000+ Lives Impacted' },
    { year: '2024', event: 'Pan-African Expansion' },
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
              About 7in7 Tech Hub
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Reimagining technology for Africa, one solution at a time. We're building the digital infrastructure that empowers millions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
            className="max-w-4xl mx-auto"
          >
            <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-8">
              Our Story
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground leading-relaxed mb-6"
            >
              7in7 Tech Hub was born from a simple observation: technology companies around the world were building solutions for Western markets, ignoring the unique challenges and opportunities of Africa. We decided to change that.
            </motion.p>
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              Founded in 2018, we've spent the last six years understanding the African market deeply. We've lived in the communities we serve, worked with local partners, and built solutions that actually work in low-bandwidth environments, with limited electricity, and for users with varying levels of digital literacy.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-16 text-center">
              Our Core Values
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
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
                    <h3 className="text-2xl font-bold mb-3 text-foreground">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-16 text-center">
              Our Journey
            </motion.h2>

            <div className="max-w-3xl mx-auto">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex gap-8 mb-8 relative"
                >
                  {/* Timeline dot */}
                  <div className="flex flex-col items-center">
                    <motion.div
                      className="w-4 h-4 rounded-full bg-primary"
                      whileHover={{ scale: 1.5 }}
                    />
                    {index < milestones.length - 1 && (
                      <div className="w-1 h-16 bg-primary/50 mt-4" />
                    )}
                  </div>

                  {/* Content */}
                  <motion.div
                    whileHover={{ x: 8 }}
                    className="pb-8 flex-1"
                  >
                    <p className="text-2xl font-bold text-primary mb-2">{milestone.year}</p>
                    <p className="text-lg text-foreground">{milestone.event}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
