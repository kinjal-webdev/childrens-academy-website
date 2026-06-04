import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { getWhatsAppUrl, WHATSAPP_NUMBER } from "@/config/whatsapp";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  const handleWhatsApp = () => {
    window.open(getWhatsAppUrl("Hello, I would like to know more about Children's Academy."), "_blank");
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Get in Touch</h2>
            <div className="w-16 h-1 bg-primary rounded-full mb-8"></div>
            <p className="text-lg text-muted-foreground mb-10">
              Have questions about our courses or admission process? We're here to help. Reach out to us through any of the channels below.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-1">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-1">Call Us</h4>
                  <a href={`tel:+${WHATSAPP_NUMBER}`} className="text-muted-foreground hover:text-primary transition-colors text-lg">
                    +{WHATSAPP_NUMBER.replace(/^91/, "91 ")}
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary flex-shrink-0 mt-1">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-1">Amrut Nagar Centre</h4>
                  <p className="text-muted-foreground">Amrut Nagar, Ghatkopar West, Mumbai, Maharashtra 400086</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-1">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-1">Bhatwadi Centre</h4>
                  <p className="text-muted-foreground">Bhatwadi, Ghatkopar West, Mumbai, Maharashtra 400084</p>
                </div>
              </div>
            </div>
            
            <div className="mt-10 flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8" onClick={() => document.querySelector("#enquiry")?.scrollIntoView({ behavior: "smooth" })}>
                Admission Enquiry
              </Button>
              <Button size="lg" variant="outline" className="border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10 rounded-full px-8" onClick={handleWhatsApp}>
                <MessageCircle className="w-5 h-5 mr-2" /> Chat on WhatsApp
              </Button>
            </div>
          </div>
          
          <div className="bg-muted/30 p-8 rounded-3xl border border-border">
            <h3 className="text-2xl font-bold text-foreground mb-6">Office Hours</h3>
            <ul className="space-y-4">
              <li className="flex justify-between items-center pb-4 border-b border-border/50">
                <span className="font-medium text-muted-foreground">Monday - Friday</span>
                <span className="font-bold text-foreground">10:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between items-center pb-4 border-b border-border/50">
                <span className="font-medium text-muted-foreground">Saturday</span>
                <span className="font-bold text-foreground">10:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="font-medium text-muted-foreground">Sunday</span>
                <span className="font-bold text-secondary">Closed</span>
              </li>
            </ul>
            
            <div className="mt-8 p-4 bg-primary/5 rounded-xl border border-primary/20 flex gap-4 items-start">
              <div className="mt-1">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
                </span>
              </div>
              <p className="text-sm font-medium text-foreground">
                Admissions are currently open for the academic year. Seats fill up fast, so early enquiry is recommended.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
