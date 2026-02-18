import { motion } from 'framer-motion';
import { Linkedin, Twitter } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  social: {
    linkedin?: string;
    twitter?: string;
  };
}

export default function TeamSection() {
  const team: TeamMember[] = [
    {
      name: "Amara Okonkwo",
      role: "Founder & CEO",
      bio: "Visionary leader with 15+ years in African tech innovation and digital transformation.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amara&scale=80",
      social: {
        linkedin: "#",
        twitter: "#",
      },
    },
    {
      name: "Kwame Mensah",
      role: "CTO & Co-Founder",
      bio: "AI specialist and software architect passionate about building resilient systems for Africa.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kwame&scale=80",
      social: {
        linkedin: "#",
        twitter: "#",
      },
    },
    {
      name: "Zainab Hassan",
      role: "Head of Product",
      bio: "Product strategist focused on user-centric design and solving real African problems.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Zainab&scale=80",
      social: {
        linkedin: "#",
        twitter: "#",
      },
    },
    {
      name: "James Kipchoge",
      role: "Head of Partnerships",
      bio: "Strategic relationship builder connecting 7in7 with key stakeholders across the continent.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=James&scale=80",
      social: {
        linkedin: "#",
        twitter: "#",
      },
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

  const colors = [
    { border: 'from-accent-green to-accent-cyan', bg: 'bg-accent-green', button: 'from-accent-green to-accent-cyan' },
    { border: 'from-accent-yellow to-accent-green', bg: 'bg-accent-yellow', button: 'from-accent-yellow to-accent-green' },
    { border: 'from-accent-cyan to-accent-blue', bg: 'bg-accent-cyan', button: 'from-accent-cyan to-accent-blue' },
    { border: 'from-accent-purple to-accent-blue', bg: 'bg-accent-purple', button: 'from-accent-purple to-accent-blue' },
  ];

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/20">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-accent-green via-accent-yellow to-accent-purple bg-clip-text text-transparent">
              Meet Our Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Passionate innovators and technologists dedicated to transforming Africa's digital landscape.
            </p>
          </motion.div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => {
              const color = colors[index % colors.length];
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className="group"
                >
                  {/* Image Container - SOLID BORDER NO OPACITY */}
                  <div className={`relative mb-6 overflow-hidden rounded-xl bg-gradient-to-br ${color.border} p-1`}>
                    <div className={`${color.bg} rounded-lg overflow-hidden aspect-square flex items-center justify-center`}>
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    {/* Social Icons Container - SOLID BACKGROUND */}
                    <motion.div 
                      className="absolute inset-0 bg-card flex items-end justify-center p-4"
                      initial={{ scale: 0.8 }}
                      whileHover={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex gap-3">
                        {member.social.linkedin && (
                          <a
                            href={member.social.linkedin}
                            className={`p-2 bg-gradient-to-br ${color.button} rounded-lg hover:shadow-lg transition-all duration-300`}
                          >
                            <Linkedin size={18} className="text-white" />
                          </a>
                        )}
                        {member.social.twitter && (
                          <a
                            href={member.social.twitter}
                            className={`p-2 bg-gradient-to-br ${color.button} rounded-lg hover:shadow-lg transition-all duration-300`}
                          >
                            <Twitter size={18} className="text-white" />
                          </a>
                        )}
                      </div>
                    </motion.div>
                  </div>

                  {/* Info */}
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-1">{member.name}</h3>
                    <p className={`text-sm font-semibold mb-3 bg-gradient-to-r ${color.button} bg-clip-text text-transparent`}>{member.role}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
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
