import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useRef } from 'react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  image: string;
  rating: number;
}

export default function TestimonialsSectionEnhanced() {
  const ref = useRef(null);


  const testimonials: Testimonial[] = [
    {
      quote: "7in7 Tech Hub transformed how we approach healthcare delivery in rural areas. Their telemedicine solution has reached over 5,000 patients in the past year alone.",
      author: "Dr. Amara Okonkwo",
      role: "Healthcare Director, East Africa",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amara",
      rating: 5,
    },
    {
      quote: "The fintech platform they built for us seamlessly bridges the gap between traditional commerce and digital payments. Our transaction volume increased by 300%.",
      author: "James Kipchoge",
      role: "CEO, Market Solutions Ltd",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
      rating: 5,
    },
    {
      quote: "Working with 7in7 on our agricultural data platform was game-changing. Farmers now have real-time insights to optimize their yields and reduce waste.",
      author: "Zainab Hassan",
      role: "Founder, AgriConnect Kenya",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Zainab",
      rating: 5,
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
      {/* Animated Background Elements */}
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
              Trusted by Industry Leaders
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear from partners and clients who are transforming their sectors with our solutions.
            </p>
          </motion.div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{
                  y: -12,
                  boxShadow: '0 30px 60px rgba(233, 30, 99, 0.3)',
                  borderColor: 'rgba(233, 30, 99, 0.8)',
                }}
                initial={{ scale: 0.8, y: 20, rotateX: 10 }}
                whileInView={{ scale: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 flex flex-col group"
              >
                {/* Stars */}
                <motion.div
                  className="flex gap-1 mb-4"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                    >
                      <Star size={18} className="fill-accent-orange text-accent-orange" />
                    </motion.div>
                  ))}
                </motion.div>

                {/* Quote */}
                <motion.p
                  className="text-muted-foreground leading-relaxed mb-6 flex-1 italic"
                  initial={{ scale: 0.8 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  "{testimonial.quote}"
                </motion.p>

                {/* Author */}
                <motion.div
                  className="flex items-center gap-4 pt-6 border-t border-border"
                  initial={{ scale: 0.8, x: -20 }}
                  whileInView={{ scale: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <motion.div
                    className="w-12 h-12 rounded-full bg-primary flex items-center justify-center overflow-hidden flex-shrink-0 group-hover:scale-110 transition-transform"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <img src={testimonial.image} alt={testimonial.author} className="w-full h-full" />
                  </motion.div>
                  <div>
                    <p className="font-bold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
