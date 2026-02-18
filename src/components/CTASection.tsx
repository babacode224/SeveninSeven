import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-secondary relative overflow-hidden">
      {/* Animated Background Elements */}


      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Quote */}
          <blockquote className="mb-8">
            <p className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
              "The brilliance of Africa lies in its resilience. Our technology is simply the mirror that reflects and amplifies that brilliance to the world."
            </p>
            <p className="text-lg text-muted-foreground font-semibold">— 7in7 Tech Hub</p>
          </blockquote>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0, 188, 212, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary text-white rounded-lg font-bold text-lg hover:shadow-lg transition-all duration-300 flex items-center gap-2 group"
            >
              Join Us in Building Africa's Future
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-card border-2 border-primary text-primary rounded-lg font-bold text-lg hover:bg-primary/10 transition-all duration-300"
            >
              Learn More
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
