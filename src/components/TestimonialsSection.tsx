import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  image: string;
  rating: number;
}

export default function TestimonialsSection() {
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
          <motion.div variants={itemVariants} className="mb-16 text-center">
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
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0, 188, 212, 0.1)' }}
                className="p-8 rounded-xl bg-card border border-border/40 hover:border-primary/50 transition-all duration-300 flex flex-col"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={18} className="fill-accent-orange text-accent-orange" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-muted-foreground leading-relaxed mb-6 flex-1 italic">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-border/40">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent-orange flex items-center justify-center overflow-hidden">
                    <img src={testimonial.image} alt={testimonial.author} className="w-full h-full" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
