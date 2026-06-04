import { GraduationCap, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/config/whatsapp";

export function Footer() {
  const handleWhatsApp = () => {
    window.open(getWhatsAppUrl("Hello, I would like to know more about Children's Academy."), "_blank");
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-900 pt-16 pb-8 border-t-4 border-secondary text-slate-300">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <GraduationCap className="text-white w-6 h-6" />
              </div>
              <span className="font-bold text-xl text-white tracking-tight">Children's Academy</span>
            </div>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Building strong foundations for academic success through personal attention, discipline, and concept-based learning.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary"></span> Quick Links
            </h4>
            <ul className="space-y-3">
              {["Home", "Courses", "Subjects", "Why Us", "Contact"].map((link) => (
                <li key={link}>
                  <button 
                    onClick={() => scrollToSection(`#${link.toLowerCase().replace(" ", "-")}`)}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary"></span> Subject Tuitions
            </h4>
            <ul className="space-y-3">
              {["Mathematics", "Science", "English", "Hindi", "Marathi", "Social Studies"].map((subject) => (
                <li key={subject} className="text-slate-400 text-sm">
                  {subject}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#25D366]"></span> Reach Out
            </h4>
            <p className="text-sm text-slate-400 mb-4">
              Have questions? Chat with our admission counselor directly on WhatsApp.
            </p>
            <button 
              onClick={handleWhatsApp}
              className="inline-flex items-center justify-center w-full px-4 py-3 bg-[#25D366] hover:bg-[#25D366]/90 text-white rounded-lg font-medium transition-colors text-sm shadow-sm"
            >
              <MessageCircle className="w-5 h-5 mr-2" /> WhatsApp Us
            </button>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Children's Academy. All Rights Reserved.</p>
          <div className="flex gap-4">
            <span>Designed for Excellence</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
