import { motion } from "framer-motion";
import { CheckCircle2, ClipboardList } from "lucide-react";

export function DailyAssignmentsSection() {
  const features = [
    "Daily Practice Worksheets",
    "Homework Assistance",
    "Subject Reinforcement",
    "Continuous Learning",
    "Strong Concept Building",
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Daily Assignments</h2>
            <div className="w-16 h-1 bg-secondary rounded-full mb-6"></div>
            <p className="text-lg text-muted-foreground mb-8">
              Learning shouldn't stop at the classroom. Our structured daily assignments ensure students practice what they learn, reinforcing concepts and building strong study habits.
            </p>
            
            <ul className="space-y-4">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-secondary" />
                  </div>
                  <span className="text-foreground font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/2 w-full flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-secondary/20 blur-3xl rounded-full"></div>
              <div className="bg-white border-2 border-secondary/20 p-8 rounded-3xl shadow-xl relative z-10 w-full max-w-sm">
                <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6">
                  <ClipboardList className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Practice Makes Perfect</h3>
                <p className="text-muted-foreground mb-6">Structured daily work tailored to each student's pace.</p>
                <div className="space-y-3">
                  {[1, 2, 3].map((_, i) => (
                    <div key={i} className="h-3 bg-muted rounded-full w-full"></div>
                  ))}
                  <div className="h-3 bg-muted rounded-full w-2/3"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
