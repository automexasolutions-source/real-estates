import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/PropertyCard";
import { properties } from "@/lib/data";

export function FeaturedProperties() {
  const featuredProperties = properties.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-secondary font-medium mb-2 block">Featured Listings</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Discover Premium Properties
            </h2>
            <p className="text-muted-foreground mt-3 max-w-lg">
              Explore our handpicked selection of exceptional homes, each offering unique features
              and prime locations.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Link to="/properties">
              <Button variant="outline" className="gap-2">
                View All Properties
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Featured Property - Large */}
        <div className="mb-8">
          <PropertyCard property={featuredProperties[0]} variant="featured" />
        </div>

        {/* Property Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProperties.slice(1).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
