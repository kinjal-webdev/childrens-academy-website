import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function LocationsSection() {
  const locations = [
    {
      name: "Amrut Nagar Centre",
      address: "Amrut Nagar, Ghatkopar West, Mumbai",
      desc: "Easily Accessible, Comfortable Learning Environment",
      mapQuery: "Amrut Nagar, Ghatkopar West, Mumbai",
    },
    {
      name: "Bhatwadi Centre",
      address: "Bhatwadi, Ghatkopar West, Mumbai",
      desc: "Convenient Location, Dedicated Academic Support",
      mapQuery: "Bhatwadi, Ghatkopar West, Mumbai",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Centres</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conveniently located in Ghatkopar West to serve students better.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Card className="h-full border-border hover:border-primary/20 transition-colors shadow-sm overflow-hidden flex flex-col">
                <CardHeader className="bg-primary/5 pb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <CardTitle className="text-xl text-foreground mb-1">{loc.name}</CardTitle>
                      <p className="text-sm font-medium text-muted-foreground">{loc.address}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 flex-grow flex flex-col justify-between gap-6">
                  <p className="text-foreground">{loc.desc}</p>
                  
                  <div className="w-full h-48 bg-muted rounded-xl flex flex-col items-center justify-center border border-border">
                    <MapPin className="w-8 h-8 text-muted-foreground mb-2 opacity-50" />
                    <span className="text-sm text-muted-foreground mb-4 font-medium">Map View Available</span>
                    <Button 
                      variant="outline" 
                      onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(loc.mapQuery)}`, "_blank")}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" /> View on Maps
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
