import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, Building, Building2, Warehouse, Castle, Mountain } from "lucide-react";
import { categories } from "@/lib/data";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Home,
  Building,
  Building2,
  Warehouse,
  Castle,
  Mountain,
};

export function CategoriesSection() {
  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-secondary font-medium mb-2 block">Browse Categories</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Find Your Perfect Property Type
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
            Whether you're looking for a cozy apartment or a sprawling estate, we have the
            perfect property waiting for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-6">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon] || Home;
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/properties?type=${category.name.toLowerCase()}`}
                  className="group block bg-card rounded-2xl px-1 py-6 text-center shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <Icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="font-medium md:font-semibold -ml-2 md:ml-0 text-sm md:text-xl text-foreground mb-1">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {category.count.toLocaleString()} listings
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
