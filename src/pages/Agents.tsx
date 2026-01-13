import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Star, ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { agents } from "@/lib/data";

export default function Agents() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-28 pb-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Meet Our Expert Agents
            </h1>
            <p className="text-lg text-muted-foreground">
              Our team of experienced real estate professionals is here to help you find
              your perfect property or sell your home for the best price.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Agents Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {agents.map((agent, index) => (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                {/* Image */}
                {/* <div className="relative aspect-square overflow-hidden">
                  <img
                    src={agent.image}
                    alt={agent.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div> */}

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold">{agent.name}</h3>
                      <p className="text-sm text-muted-foreground">{agent.title}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-gold/10 px-2 py-1 rounded-lg">
                      <Star className="h-4 w-4 fill-gold text-gold" />
                      <span className="text-sm font-medium">{agent.rating}</span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4">
                    {agent.reviewCount} reviews · {agent.propertiesCount} properties
                  </p>

                  <div className="space-y-2 mb-6">
                    <a
                      href={`tel:${agent.phone}`}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      {agent.phone}
                    </a>
                    <a
                      href={`mailto:${agent.email}`}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      {agent.email}
                    </a>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1 gap-2">
                      <Phone className="h-4 w-4" />
                      Call
                    </Button>
                    <Button className="flex-1 gap-2">
                      <Mail className="h-4 w-4" />
                      Email
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Want to Join Our Team?
            </h2>
            <p className="text-muted-foreground mb-6">
              We're always looking for talented real estate professionals to join our
              growing team. If you're passionate about helping people find their dream
              homes, we'd love to hear from you.
            </p>
            <Link to="/contact">
              <Button size="lg" className="gap-2 shadow-primary-glow">
                Apply Now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
