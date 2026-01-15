import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Phone, MessageCircle, Calendar, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EnhancedCTA() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section
      ref={containerRef}
      className="py-16 sm:py-20 md:py-28 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          style={{ y }}
          className="relative rounded-[2rem] sm:rounded-[3rem] overflow-hidden"
        >
          {/* Animated Gradient Background */}
          <div className="absolute inset-0 gradient-hero" />

          {/* Animated Orbs */}
          <motion.div
            animate={{
              x: [0, 80, 0],
              y: [0, -40, 0],
              scale: [1, 1.15, 1],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-0 right-0 w-[300px] sm:w-[400px] md:w-[500px] h-[300px] sm:h-[400px] md:h-[500px] bg-secondary/30 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -50, 0],
              y: [0, 80, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute bottom-0 left-0 w-[250px] sm:w-[350px] md:w-[400px] h-[250px] sm:h-[350px] md:h-[400px] bg-primary-foreground/10 rounded-full blur-3xl"
          />

          <div className="relative z-10 p-6 sm:p-10 md:p-16 lg:p-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
              {/* Left Column: Text + Buttons */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8 }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground font-semibold mb-5 sm:mb-6 backdrop-blur-sm border border-primary-foreground/20 text-sm sm:text-base"
                >
                  <Sparkles className="h-4 w-4 animate-pulse" />
                  Let's Get Started
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 }}
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4 sm:mb-6 leading-tight text-center lg:text-left"
                >
                  Ready to Find Your{" "}
                  <span className="text-secondary">Dream Home?</span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 }}
                  className="text-base sm:text-lg md:text-xl text-primary-foreground/80 mb-8 sm:mb-10 max-w-md mx-auto lg:mx-0 text-center lg:text-left leading-relaxed"
                >
                  Let our expert agents guide you through every step. Your perfect
                  home is just a click away.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start"
                >
                  <Link to="/properties" className="w-full sm:w-auto">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        size="lg"
                        variant="secondary"
                        className="h-12 sm:h-14 px-6 sm:px-8 rounded-2xl shadow-xl gap-2 text-sm sm:text-base w-full sm:w-auto"
                      >
                        Browse Properties
                        <ArrowRight className="h-5 w-5" />
                      </Button>
                    </motion.div>
                  </Link>

                  <Link to="/contact" className="w-full sm:w-auto">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        size="lg"
                        variant="outline"
                        className="h-12 sm:h-14 bg-blue-600 px-6 sm:px-8 rounded-2xl border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground gap-2 text-sm sm:text-base w-full sm:w-auto"
                      >
                        Contact Us
                      </Button>
                    </motion.div>
                  </Link>
                </motion.div>
              </motion.div>

              {/* Right Column: Info Cards */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="space-y-4 sm:space-y-6 mt-10 lg:mt-0"
              >
                {[
                  {
                    icon: Phone,
                    title: "Call Us Anytime",
                    value: "(555) 123-4567",
                    desc: "Available 24/7",
                  },
                  {
                    icon: MessageCircle,
                    title: "Live Chat",
                    value: "Start a Conversation",
                    desc: "Instant Support",
                  },
                  {
                    icon: Calendar,
                    title: "Schedule Visit",
                    value: "Book a Tour",
                    desc: "Virtual or In-Person",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 8 }}
                    className="bg-primary-foreground/10 backdrop-blur-md rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 text-center sm:text-left border border-primary-foreground/10 hover:border-secondary/50 transition-all duration-300 cursor-pointer"
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary flex items-center justify-center shrink-0 shadow-md sm:shadow-lg mb-3 sm:mb-0"
                    >
                      <item.icon className="h-6 w-6 sm:h-7 sm:w-7 text-secondary-foreground" />
                    </motion.div>
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm text-primary-foreground/60 mb-1">
                        {item.title}
                      </p>
                      <p className="text-base sm:text-lg font-semibold text-primary-foreground group-hover:text-secondary transition-colors">
                        {item.value}
                      </p>
                    </div>
                    <span className="text-[10px] sm:text-xs text-primary-foreground/50 bg-primary-foreground/10 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
                      {item.desc}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
