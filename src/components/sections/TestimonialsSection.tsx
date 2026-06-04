import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    quote: "Excellent teaching methods and personal attention. My child's confidence improved significantly.",
    author: "Parent",
    grade: "Class 9",
  },
  {
    quote: "Weekly tests and daily assignments helped improve academic performance.",
    author: "Parent",
    grade: "Class 7",
  },
  {
    quote: "Very disciplined environment and supportive teachers.",
    author: "Parent",
    grade: "Class 10",
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Parents Say</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real stories from parents who have seen their children grow with us.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((t, i) => (
                <div key={i} className="w-full flex-shrink-0 px-4">
                  <Card className="border-border/50 shadow-md">
                    <CardContent className="p-8 md:p-12 text-center flex flex-col items-center">
                      <div className="flex gap-1 mb-6 text-yellow-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-5 h-5 fill-current" />
                        ))}
                      </div>
                      <p className="text-xl md:text-2xl font-medium text-foreground mb-8 leading-relaxed italic">
                        "{t.quote}"
                      </p>
                      <div className="w-12 h-1 bg-secondary rounded-full mb-4"></div>
                      <h4 className="font-bold text-foreground text-lg">{t.author}</h4>
                      <p className="text-muted-foreground">{t.grade}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-center gap-4 mt-8">
            <Button variant="outline" size="icon" className="rounded-full border-border/50 hover:bg-primary/5" onClick={prev}>
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full border-border/50 hover:bg-primary/5" onClick={next}>
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
