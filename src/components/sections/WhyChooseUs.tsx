import { motion } from "framer-motion";
import { Users, FileText, CheckCircle2, UserCheck, UsersRound, LineChart, Lightbulb, GraduationCap, BookOpen, MessagesSquare } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function WhyChooseUs() {
  const features = [
    { icon: <UserCheck className="w-6 h-6 text-primary" />, title: "Experienced Teachers", desc: "Highly qualified faculty dedicated to student success." },
    { icon: <FileText className="w-6 h-6 text-secondary" />, title: "Weekly Tests", desc: "Regular evaluation to track and improve performance." },
    { icon: <CheckCircle2 className="w-6 h-6 text-primary" />, title: "Daily Assignments", desc: "Continuous practice to reinforce daily learning." },
    { icon: <Users className="w-6 h-6 text-secondary" />, title: "Personal Attention", desc: "Focus on every student's individual learning needs." },
    { icon: <UsersRound className="w-6 h-6 text-primary" />, title: "Small Batch Sizes", desc: "Ensuring better interaction and doubt clearance." },
    { icon: <LineChart className="w-6 h-6 text-secondary" />, title: "Progress Tracking", desc: "Regular updates to parents on student growth." },
    { icon: <Lightbulb className="w-6 h-6 text-primary" />, title: "Concept-Based", desc: "Focus on understanding rather than rote learning." },
    { icon: <GraduationCap className="w-6 h-6 text-secondary" />, title: "SSC Board Focus", desc: "Specialized curriculum aligned with board requirements." },
    { icon: <BookOpen className="w-6 h-6 text-primary" />, title: "Individual Subjects", desc: "Flexible options for specific subject tuitions." },
    { icon: <MessagesSquare className="w-6 h-6 text-secondary" />, title: "Doubt Solving", desc: "Dedicated sessions for clarifying complex topics." },
  ];

  return (
    <section id="why-us" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Children's Academy?</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We provide a comprehensive learning ecosystem designed to bring out the best in every student.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
            >
              <Card className="h-full border-border/50 hover:border-primary/20 hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
