import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

interface StatItem {
  value: number;
  label: string;
  suffix?: string;
  icon: string;
}

function Counter({ value, suffix = '', inView }: { value: number; suffix?: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const increment = value / 60;
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [value, inView]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function StatisticsSectionEnhanced() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const [inView, setInView] = useState(false);

  const stats: StatItem[] = [
    { value: 50, label: 'Active Projects', suffix: '+', icon: '🚀' },
    { value: 1000, label: 'Lives Impacted', suffix: '+', icon: '❤️' },
    { value: 15, label: 'Team Members', suffix: '+', icon: '👥' },
    { value: 5, label: 'Strategic Sectors', suffix: '', icon: '🎯' },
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

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.95]);

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-b from-secondary/20 to-background relative overflow-hidden"
      onMouseEnter={() => setInView(true)}
    >
      {/* Animated Background */}
      <div className="container relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          onViewportEnter={() => setInView(true)}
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
                whileHover={{
                  y: -12,
                  boxShadow: '0 20px 50px rgba(233, 30, 99, 0.25)',
                }}
                style={{ scale: index === 0 ? scale : undefined }}
                className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 text-center group"
              >
                {/* Icon */}
                <motion.div
                  className="text-5xl mb-4"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {stat.icon}
                </motion.div>

                {/* Value */}
                <motion.div
                  className="text-4xl md:text-5xl font-bold text-primary mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <Counter value={stat.value} suffix={stat.suffix} inView={inView} />
                </motion.div>

                {/* Label */}
                <p className="text-muted-foreground font-semibold">{stat.label}</p>

                {/* Animated Background Dot */}
                <motion.div
                  className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary"
                  animate={{
                    scale: [1, 1.5, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
