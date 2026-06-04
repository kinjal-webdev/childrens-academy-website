import { motion, useInView } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Users, Calendar, FileText, CheckCircle } from "lucide-react";

function Counter({ end, label, icon, prefix = "", suffix = "" }: { end: number, label: string, icon: React.ReactNode, prefix?: string, suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [end, isInView]);

  return (
    <div ref={ref} className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-border/50 text-center">
      <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
        {icon}
      </div>
      <div className="text-4xl font-bold text-foreground mb-2">
        {prefix}{count}{suffix}
      </div>
      <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}

export function StatisticsSection() {
  const stats = [
    { icon: <Users className="w-6 h-6" />, end: 500, suffix: "+", label: "SSC Students Guided" },
    { icon: <Calendar className="w-6 h-6" />, end: 10, suffix: "+", label: "Years of Teaching" },
    { icon: <FileText className="w-6 h-6" />, end: 1000, suffix: "+", label: "Weekly Tests" },
    { icon: <CheckCircle className="w-6 h-6" />, end: 50, suffix: "k+", label: "Assignments Done" },
  ];

  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Counter
                icon={stat.icon}
                end={stat.end}
                suffix={stat.suffix}
                label={stat.label}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
