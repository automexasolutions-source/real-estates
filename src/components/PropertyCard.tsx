import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, MapPin, Bed, Bath, Square, ArrowRight } from "lucide-react";
import { Property, formatPrice } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
  variant?: "default" | "featured";
}

export function PropertyCard({ property, variant = "default" }: PropertyCardProps) {
  const isFeatured = variant === "featured";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Link
        to={`/properties/${property.id}`}
        className={cn(
          "group block bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300",
          isFeatured && "lg:flex"
        )}
      >
        {/* Image */}
        <div
          className={cn(
            "relative overflow-hidden",
            isFeatured ? "lg:w-1/2 aspect-[4/3] lg:aspect-auto" : "aspect-[4/3]"
          )}
        >
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            <Badge
              variant="secondary"
              className="bg-secondary text-secondary-foreground font-medium"
            >
              {property.status === "for-sale" ? "For Sale" : "For Rent"}
            </Badge>
            {property.featured && (
              <Badge className="bg-gold text-foreground font-medium">Featured</Badge>
            )}
          </div>

          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              // Handle favorite
            }}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-card/90 backdrop-blur-sm hover:bg-card shadow-md transition-all hover:scale-110"
          >
            <Heart className="h-5 w-5 text-muted-foreground hover:text-coral" />
          </button>

          {/* Price on Image */}
          <div className="absolute bottom-4 left-4">
            <span className="text-2xl font-bold text-primary-foreground drop-shadow-lg">
              {formatPrice(property.price)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className={cn("p-5", isFeatured && "lg:w-1/2 lg:p-8 lg:flex lg:flex-col lg:justify-center")}>
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                {property.type}
              </p>
              <h3
                className={cn(
                  "font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2",
                  isFeatured ? "text-xl lg:text-2xl" : "text-lg"
                )}
              >
                {property.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-muted-foreground mb-4">
            <MapPin className="h-4 w-4 shrink-0" />
            <span className="text-sm truncate">{property.location}</span>
          </div>

          {isFeatured && (
            <p className="text-muted-foreground text-sm mb-6 line-clamp-2 lg:line-clamp-3">
              {property.description}
            </p>
          )}

          {/* Features */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Bed className="h-4 w-4" />
              <span>{property.bedrooms} Beds</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath className="h-4 w-4" />
              <span>{property.bathrooms} Baths</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Square className="h-4 w-4" />
              <span>{property.sqft.toLocaleString()} sqft</span>
            </div>
          </div>

          {isFeatured && (
            <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={property.agent.image}
                  alt={property.agent.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-medium">{property.agent.name}</p>
                  <p className="text-xs text-muted-foreground">{property.agent.title}</p>
                </div>
              </div>
              <Button size="sm" className="gap-2">
                View Details
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
