import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Search, Home, FileCheck, Key, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Search Properties",
    description: "Browse thousands of properties with our advanced search filters and find your perfect match.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Home,
    number: "02",
    title: "Schedule Tours",
    description: "Book virtual or in-person tours with our verified agents at your convenience.",
    color: "from-emerald-500 to-emerald-600",
  },
  {
    icon: FileCheck,
    number: "03",
    title: "Complete Paperwork",
    description: "Our experts handle all the legal documentation and verification processes.",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Key,
    number: "04",
    title: "Get Your Keys",
    description: "Close the deal and get the keys to your new dream home!",
    color: "from-orange-500 to-orange-600",
  },
];

export function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0.2, 0.8], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold mb-4"
          >
            🚀 Simple Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4"
          >
            How It <span className="text-primary">Works</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Finding your dream home has never been easier. Follow these simple steps to start your journey.
          </motion.p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-primary to-secondary"
            />
          </div>

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.15, duration: 0.6 }}
                className={`lg:grid lg:grid-cols-2 lg:gap-16 items-center ${
                  index % 2 === 0 ? "" : "lg:direction-rtl"
                }`}
              >
                <div className={`${index % 2 === 0 ? "lg:text-right lg:pr-16" : "lg:text-left lg:pl-16 lg:col-start-2"} mb-8 lg:mb-24`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="inline-block"
                  >
                    <div className="bg-card p-8 rounded-3xl shadow-card hover:shadow-card-hover transition-all duration-300 relative group">
                      {/* Glow Effect */}
                      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
                      
                      <div className="relative z-10">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                          className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center mb-6 shadow-lg ${
                            index % 2 === 0 ? "lg:ml-auto" : ""
                          }`}
                        >
                          <step.icon className="h-8 w-8 text-white" />
                        </motion.div>

                        <div className="flex items-center gap-3 mb-3">
                          <span className={`text-5xl font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent opacity-30`}>
                            {step.number}
                          </span>
                        </div>

                        <h3 className="text-2xl font-bold text-foreground mb-3">
                          {step.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Center Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.4 + index * 0.15, type: "spring" }}
                  className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center justify-center"
                  style={{ top: `${12.5 + index * 25}%` }}
                >
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center shadow-lg z-10`}>
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
