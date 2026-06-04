import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Target, FileSignature, HelpCircle } from "lucide-react";

export function CoursesOffered() {
  const courses = [
    { class: "Class 5", level: "Primary" },
    { class: "Class 6", level: "Middle School" },
    { class: "Class 7", level: "Middle School" },
    { class: "Class 8", level: "Secondary" },
    { class: "Class 9", level: "Secondary" },
    { class: "Class 10", level: "Board Year" },
  ];

  const features = [
    { icon: <BookOpen className="w-4 h-4 text-primary" />, text: "Strong Foundation" },
    { icon: <Target className="w-4 h-4 text-secondary" />, text: "Regular Practice" },
    { icon: <FileSignature className="w-4 h-4 text-primary" />, text: "Weekly Tests" },
    { icon: <HelpCircle className="w-4 h-4 text-secondary" />, text: "Daily Homework Support" },
  ];

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Courses Offered</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive SSC curriculum coaching tailored for each grade level.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, i) => (
            <motion.div
              key={course.class}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Card className="h-full border-border hover:border-secondary/50 hover:shadow-lg transition-all duration-300 group overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-primary to-secondary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-2xl text-primary mb-1">{course.class}</CardTitle>
                      <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{course.level} SSC</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-3 text-sm text-foreground">
                        <div className="bg-muted p-1.5 rounded-full">
                          {feature.icon}
                        </div>
                        <span className="font-medium">{feature.text}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
