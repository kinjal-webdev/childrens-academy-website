import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Calculator, FlaskConical, Languages, Globe2, BookA } from "lucide-react";

export function SubjectTuitions() {
  const subjects = [
    { name: "Mathematics", icon: <Calculator className="w-8 h-8" />, color: "bg-blue-100 text-blue-700" },
    { name: "Science", icon: <FlaskConical className="w-8 h-8" />, color: "bg-green-100 text-green-700" },
    { name: "English", icon: <Languages className="w-8 h-8" />, color: "bg-purple-100 text-purple-700" },
    { name: "Hindi", icon: <BookA className="w-8 h-8" />, color: "bg-orange-100 text-orange-700" },
    { name: "Marathi", icon: <BookA className="w-8 h-8" />, color: "bg-red-100 text-red-700" },
    { name: "Social Studies", icon: <Globe2 className="w-8 h-8" />, color: "bg-amber-100 text-amber-700" },
  ];

  return (
    <section id="subjects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Subject Tuitions</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-4"></div>
          <p className="text-lg font-medium text-foreground max-w-2xl mx-auto mb-2">
            Separate Tuition Available For Individual Subjects
          </p>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose specific subjects where your child needs the most focus and guidance.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {subjects.map((subject, i) => (
            <motion.div
              key={subject.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              <Card className="h-full border-border/50 hover:border-primary/30 hover:shadow-md transition-all duration-300 text-center group cursor-default">
                <CardContent className="p-6">
                  <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 ${subject.color}`}>
                    {subject.icon}
                  </div>
                  <h3 className="font-semibold text-foreground">{subject.name}</h3>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
