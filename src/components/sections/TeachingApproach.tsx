import { motion } from "framer-motion";
import { BookOpen, FileText, FileSignature, LineChart, MessageSquare, HelpCircle, GraduationCap, Award } from "lucide-react";

export function TeachingApproach() {
  const steps = [
    { title: "Daily Classroom Learning", icon: <BookOpen className="w-6 h-6" /> },
    { title: "Daily Assignments", icon: <FileText className="w-6 h-6" /> },
    { title: "Weekly Tests", icon: <FileSignature className="w-6 h-6" /> },
    { title: "Performance Analysis", icon: <LineChart className="w-6 h-6" /> },
    { title: "Parent Updates", icon: <MessageSquare className="w-6 h-6" /> },
    { title: "Doubt Solving", icon: <HelpCircle className="w-6 h-6" /> },
    { title: "Exam Preparation", icon: <GraduationCap className="w-6 h-6" /> },
    { title: "Academic Improvement", icon: <Award className="w-6 h-6" /> },
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Teaching Approach</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A systematic, step-by-step process designed to ensure consistent academic growth.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Desktop horizontal line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-muted -translate-y-1/2 rounded-full"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 lg:gap-8">
            {steps.slice(0, 4).map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative flex flex-col items-center text-center z-10"
              >
                <div className="w-16 h-16 rounded-full bg-white border-4 border-primary text-primary flex items-center justify-center mb-4 shadow-lg shadow-primary/20">
                  {step.icon}
                </div>
                <div className="bg-white px-4 py-2 rounded-lg border border-border shadow-sm">
                  <span className="font-bold text-muted-foreground text-xs block mb-1">STEP {i + 1}</span>
                  <h3 className="font-semibold text-foreground text-sm">{step.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="hidden md:block h-16"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 lg:gap-8 mt-8 md:mt-0">
            {steps.slice(4, 8).map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i + 4) * 0.1, duration: 0.5 }}
                className="relative flex flex-col items-center text-center z-10"
              >
                <div className="w-16 h-16 rounded-full bg-white border-4 border-secondary text-secondary flex items-center justify-center mb-4 shadow-lg shadow-secondary/20">
                  {step.icon}
                </div>
                <div className="bg-white px-4 py-2 rounded-lg border border-border shadow-sm">
                  <span className="font-bold text-muted-foreground text-xs block mb-1">STEP {i + 5}</span>
                  <h3 className="font-semibold text-foreground text-sm">{step.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Mobile vertical line connecting the steps */}
          <div className="md:hidden absolute top-0 bottom-0 left-1/2 w-1 bg-muted -translate-x-1/2 -z-10 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
