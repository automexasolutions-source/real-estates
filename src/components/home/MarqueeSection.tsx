import { motion } from "framer-motion";
import { Building2, Home, MapPin, Key, Shield, Award } from "lucide-react";

const features = [
  { icon: Building2, text: "Premium Properties" },
  { icon: Home, text: "Verified Listings" },
  { icon: MapPin, text: "Prime Locations" },
  { icon: Key, text: "Easy Access" },
  { icon: Shield, text: "Secure Deals" },
  { icon: Award, text: "Award Winning" },
];

export function MarqueeSection() {
  return (
    <section className="py-8 bg-primary overflow-hidden">
      <div className="flex">
        <motion.div
          animate={{ x: [0, -1920] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
          className="flex shrink-0 gap-16 pr-16"
        >
          {[...features, ...features, ...features, ...features].map((feature, index) => (
            <div key={index} className="flex items-center gap-3 text-primary-foreground whitespace-nowrap">
              <feature.icon className="h-6 w-6" />
              <span className="text-lg font-semibold">{feature.text}</span>
              <span className="text-secondary">★</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
