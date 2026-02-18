import { motion } from 'framer-motion';
import { Linkedin, Twitter } from 'lucide-react';
import { useRef } from 'react';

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

export default function TeamSectionEnhanced() {
  const ref = useRef(null);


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



  return (
    <section ref={ref} className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary relative overflow-hidden">
      {/* Animated Background */}


      <div className="container relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-16 text-center">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              transition={{ duration: 0.8 }}
              className="h-1 bg-primary mb-6 mx-auto"
              style={{ maxWidth: '100px' }}
            />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Meet Our Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Passionate innovators and technologists dedicated to transforming Africa's digital landscape.
            </p>
          </motion.div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -12 }}
                initial={{ scale: 0.8, y: 20, rotateY: 10 }}
                whileInView={{ scale: 1, y: 0, rotateY: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                {/* Image Container */}
                <div className="relative mb-6 overflow-hidden rounded-xl bg-primary p-1">
                  <motion.div
                    className="bg-card rounded-lg overflow-hidden aspect-square flex items-center justify-center relative"
                    whileHover={{ scale: 1.05 }}
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </motion.div>

                  {/* Overlay with Social Links */}
                  <motion.div
                    className="absolute inset-0 bg-black/60 group-hover:bg-primary transition-colors flex items-end justify-center p-4 rounded-lg"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                  >
                    <motion.div
                      className="flex gap-3"
                      initial={{ y: 20 }}
                      whileHover={{ y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      {member.social.linkedin && (
                        <motion.a
                          href={member.social.linkedin}
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 bg-primary rounded-lg hover:bg-accent-orange transition-colors"
                        >
                          <Linkedin size={18} className="text-white" />
                        </motion.a>
                      )}
                      {member.social.twitter && (
                        <motion.a
                          href={member.social.twitter}
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 bg-primary rounded-lg hover:bg-accent-orange transition-colors"
                        >
                          <Twitter size={18} className="text-white" />
                        </motion.a>
                      )}
                    </motion.div>
                  </motion.div>

                  {/* Animated Border */}
                  <motion.div
                    className="absolute inset-0 rounded-xl border-2 border-transparent bg-primary bg-clip-border group-hover:border-primary"
                    style={{
                      borderImage: 'none',
                    }}
                  />
                </div>

                {/* Info */}
                <motion.div
                  initial={{ scale: 0.8 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="text-lg font-bold text-foreground mb-1">{member.name}</h3>
                  <p className="text-sm text-primary font-semibold mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
