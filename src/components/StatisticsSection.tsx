import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface StatItem {
  value: number;
  label: string;
  suffix?: string;
}

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = value / 50;
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function StatisticsSection() {
  const stats: StatItem[] = [
    { value: 50, label: 'Active Projects', suffix: '+' },
    { value: 1000, label: 'Lives Impacted', suffix: '+' },
    { value: 15, label: 'Team Members', suffix: '+' },
    { value: 5, label: 'Strategic Sectors', suffix: '' },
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
    <section className="py-20 md:py-32 bg-gradient-to-b from-secondary/20 to-background">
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
              Our Growing Impact
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Measurable progress towards building Africa's digital future, one solution at a time.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="p-8 rounded-xl bg-card border border-border/40 hover:border-primary/50 transition-all duration-300 text-center group"
              >
                {/* Icon Background */}
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary to-accent-orange mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <div className="text-white text-2xl font-bold">
                    {index + 1}
                  </div>
                </div>

                {/* Value */}
                <div className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-primary to-accent-orange bg-clip-text mb-2">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>

                {/* Label */}
                <p className="text-muted-foreground font-semibold">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
