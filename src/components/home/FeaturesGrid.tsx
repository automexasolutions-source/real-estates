import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { 
  Shield, 
  Clock, 
  HeadphonesIcon, 
  BadgeCheck, 
  TrendingUp, 
  Globe,
  Sparkles,
  Zap
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Secure Transactions",
    description: "All transactions are encrypted and protected with bank-level security.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Browse properties and get support anytime, anywhere in the world.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: HeadphonesIcon,
    title: "Expert Support",
    description: "Our dedicated team is always ready to help you find your dream home.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: BadgeCheck,
    title: "Verified Listings",
    description: "Every property is verified by our team to ensure authenticity.",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: TrendingUp,
    title: "Market Insights",
    description: "Get real-time market data and trends to make informed decisions.",
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    icon: Globe,
    title: "Global Network",
    description: "Access properties worldwide through our extensive partner network.",
    gradient: "from-pink-500 to-rose-500",
  },
];

export function FeaturesGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary font-semibold mb-4"
          >
            <Sparkles className="h-4 w-4" />
            Why Choose Us
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4"
          >
            Built for <span className="text-primary">Excellence</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Experience the best in real estate with our premium features and dedicated service.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.1 * index, type: "spring", stiffness: 100 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <div className="h-full bg-card p-8 rounded-3xl shadow-card hover:shadow-card-hover transition-all duration-500 border border-transparent hover:border-primary/20 relative overflow-hidden">
                {/* Animated Gradient Background */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileHover={{ opacity: 0.1, scale: 2 }}
                  transition={{ duration: 0.5 }}
                  className={`absolute top-0 right-0 w-32 h-32 rounded-full bg-gradient-to-r ${feature.gradient}`}
                />

                <motion.div
                  whileHover={{ rotate: 12, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-6 shadow-lg relative z-10`}
                >
                  <feature.icon className="h-8 w-8 text-white" />
                </motion.div>

                <h3 className="text-xl font-bold text-foreground mb-3 relative z-10">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed relative z-10">
                  {feature.description}
                </p>

                <motion.div
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                  className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${feature.gradient}`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
