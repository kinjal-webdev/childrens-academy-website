import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useEffect, useState, useRef } from "react";

export function WeeklyTestsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => setProgress(85), 500);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  const features = [
    "Weekly Evaluation Tests",
    "Topic-Based Assessments",
    "Chapter-Wise Practice",
    "Detailed Performance Reports",
    "Exam Readiness Tracking",
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-primary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Continuous Evaluation</h2>
            <div className="w-16 h-1 bg-primary rounded-full mb-6"></div>
            <p className="text-lg text-muted-foreground mb-8">
              We believe that regular testing is key to academic success. Our weekly tests help identify areas of improvement early, reducing exam stress and building confidence.
            </p>
            
            <ul className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-foreground font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/2 w-full max-w-md lg:max-w-none"
          >
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-border/50">
              <h3 className="text-xl font-bold text-foreground mb-6">Student Progress Example</h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-muted-foreground">Term 1 Readiness</span>
                    <span className="text-sm font-bold text-primary">{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-3" />
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-muted-foreground">Topic Mastery</span>
                    <span className="text-sm font-bold text-secondary">92%</span>
                  </div>
                  <Progress value={isVisible ? 92 : 0} className="h-3" indicatorClassName="bg-secondary" />
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-muted-foreground">Weekly Test Attendance</span>
                    <span className="text-sm font-bold text-green-500">100%</span>
                  </div>
                  <Progress value={isVisible ? 100 : 0} className="h-3" indicatorClassName="bg-green-500" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
