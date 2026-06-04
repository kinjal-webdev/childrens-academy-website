import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { getWhatsAppUrl } from "@/config/whatsapp";
import { Loader2, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  studentName: z.string().min(2, { message: "Student Name must be at least 2 characters." }),
  age: z.coerce.number().min(5).max(18),
  grade: z.string().min(1, { message: "Please select a class." }),
  schoolName: z.string().min(2, { message: "School Name must be at least 2 characters." }),
  parentName: z.string().min(2, { message: "Parent Name must be at least 2 characters." }),
  parentMobile: z.string().min(10, { message: "Mobile Number must be at least 10 digits." }),
  locationPreference: z.enum(["amrut_nagar", "bhatwadi"]),
  requirement: z.enum(["all_subjects", "specific_subject"]),
  subjects: z.array(z.string()).optional(),
  additionalNotes: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const ALL_SUBJECTS = ["Mathematics", "Science", "English", "Hindi", "Marathi", "Social Studies"];

export function EnquiryForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentName: "",
      age: undefined,
      grade: "",
      schoolName: "",
      parentName: "",
      parentMobile: "",
      locationPreference: "amrut_nagar",
      requirement: "all_subjects",
      subjects: [],
      additionalNotes: "",
    },
  });

  const watchRequirement = form.watch("requirement");

  const onSubmit = (data: FormValues) => {
    setIsSubmitting(true);

    const locText = data.locationPreference === "amrut_nagar" ? "Amrut Nagar" : "Bhatwadi";
    const reqText = data.requirement === "all_subjects" ? "All Subjects" : "Specific Subject Tuition";
    const subText =
      data.requirement === "specific_subject" && data.subjects?.length
        ? data.subjects.join(", ")
        : "N/A";

    const msg = `Hello Children's Academy,

New Admission Enquiry

Student Name: ${data.studentName}
Age: ${data.age}
Class: ${data.grade}
School Name: ${data.schoolName}
Parent Name: ${data.parentName}
Mobile Number: ${data.parentMobile}
Preferred Centre: ${locText}
Requirement: ${reqText}
Selected Subjects: ${subText}

Additional Notes: ${data.additionalNotes || "None"}

Please contact us regarding admission.

Thank You.`;

    toast({
      title: "Redirecting to WhatsApp...",
      description: "Your enquiry details are ready to send.",
    });

    window.open(getWhatsAppUrl(msg), "_blank");
    form.reset();
    setIsSubmitting(false);
  };

  return (
    <section id="enquiry" className="py-20 bg-primary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-border">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Admission Enquiry</h2>
            <div className="w-16 h-1 bg-secondary mx-auto rounded-full mb-4"></div>
            <p className="text-muted-foreground">
              Fill out the form below to enquire about admissions. We'll get back to you shortly.
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="studentName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Student Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter student's name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="Years" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="grade"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Class/Grade</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select Class" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {["Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10"].map((c) => (
                              <SelectItem key={c} value={c}>{c}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="schoolName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>School Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter current school name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="parentName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Parent/Guardian Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter parent's name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="parentMobile"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mobile Number</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="Enter mobile number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="locationPreference"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Preferred Location</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="amrut_nagar" />
                            </FormControl>
                            <FormLabel className="font-normal">Amrut Nagar Centre</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="bhatwadi" />
                            </FormControl>
                            <FormLabel className="font-normal">Bhatwadi Centre</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="border-t border-border pt-6">
                <FormField
                  control={form.control}
                  name="requirement"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Requirement</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex space-x-4"
                        >
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="all_subjects" />
                            </FormControl>
                            <FormLabel className="font-normal">All Subjects</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="specific_subject" />
                            </FormControl>
                            <FormLabel className="font-normal">Specific Subject Tuition</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {watchRequirement === "specific_subject" && (
                <FormField
                  control={form.control}
                  name="subjects"
                  render={() => (
                    <FormItem>
                      <div className="mb-4">
                        <FormLabel className="text-base">Select Subjects</FormLabel>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {ALL_SUBJECTS.map((subject) => (
                          <FormField
                            key={subject}
                            control={form.control}
                            name="subjects"
                            render={({ field }) => (
                              <FormItem key={subject} className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(subject)}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([...(field.value || []), subject])
                                        : field.onChange(field.value?.filter((v) => v !== subject));
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="font-normal text-sm">{subject}</FormLabel>
                              </FormItem>
                            )}
                          />
                        ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <FormField
                control={form.control}
                name="additionalNotes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Additional Notes (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Any specific requirements or questions..."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                size="lg"
                className="w-full h-14 text-lg bg-[#25D366] hover:bg-[#25D366]/90 text-white rounded-xl shadow-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    <MessageCircle className="mr-2 h-6 w-6" /> Send Enquiry via WhatsApp
                  </>
                )}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
