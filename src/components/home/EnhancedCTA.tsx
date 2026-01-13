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
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 10]);

  return (
    <section ref={containerRef} className="py-24 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          style={{ y }}
          className="relative rounded-[3rem] overflow-hidden"
        >
          {/* Animated Gradient Background */}
          <div className="absolute inset-0 gradient-hero" />
          
          {/* Animated Orbs */}
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/30 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -50, 0],
              y: [0, 100, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-foreground/10 rounded-full blur-3xl"
          />

          <div className="relative z-10 p-10 md:p-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8 }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground font-semibold mb-6 backdrop-blur-sm border border-primary-foreground/20"
                >
                  <Sparkles className="h-4 w-4 animate-pulse" />
                  Let's Get Started
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight"
                >
                  Ready to Find Your{" "}
                  <span className="text-secondary">Dream Home?</span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 }}
                  className="text-xl text-primary-foreground/80 mb-10"
                >
                  Let our expert agents guide you through every step. Your perfect home is just a click away.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 }}
                  className="flex flex-wrap gap-4"
                >
                  <Link to="/properties">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button size="lg" variant="secondary" className="h-14 px-8 rounded-2xl shadow-xl gap-2 text-base">
                        Browse Properties
                        <ArrowRight className="h-5 w-5" />
                      </Button>
                    </motion.div>
                  </Link>
                  <Link to="/contact">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        size="lg"
                        variant="outline"
                        className="h-14 px-8 rounded-2xl border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground gap-2 text-base"
                      >
                        Contact Us
                      </Button>
                    </motion.div>
                  </Link>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="space-y-6"
              >
                {[
                  { icon: Phone, title: "Call Us Anytime", value: "(555) 123-4567", desc: "Available 24/7" },
                  { icon: MessageCircle, title: "Live Chat", value: "Start a Conversation", desc: "Instant Support" },
                  { icon: Calendar, title: "Schedule Visit", value: "Book a Tour", desc: "Virtual or In-Person" },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 10 }}
                    className="bg-primary-foreground/10 backdrop-blur-md rounded-2xl p-6 flex items-center gap-5 cursor-pointer group border border-primary-foreground/10 hover:border-secondary/50 transition-all duration-300"
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center shrink-0 shadow-lg"
                    >
                      <item.icon className="h-7 w-7 text-secondary-foreground" />
                    </motion.div>
                    <div className="flex-1">
                      <p className="text-sm text-primary-foreground/60 mb-1">{item.title}</p>
                      <p className="text-lg font-semibold text-primary-foreground group-hover:text-secondary transition-colors">
                        {item.value}
                      </p>
                    </div>
                    <span className="text-xs text-primary-foreground/50 bg-primary-foreground/10 px-3 py-1 rounded-full">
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
