import { useState } from "react";
import { Mail, Linkedin, Github, Award, Download, MapPin } from "lucide-react";
import { toast } from "sonner";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // EmailJS integration
      const emailjs = (window as any).emailjs;
      if (!emailjs) {
        throw new Error("EmailJS not loaded");
      }

      await emailjs.send("service_pv51l6k", "template_wwri65b", {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });

      // Send auto-reply
      await emailjs.send("service_pv51l6k", "template_auto_reply", {
        to_name: formData.name,
        to_email: formData.email,
      });

      toast.success("✅ Your message has been sent successfully!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("❌ Oops! Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  return (
    <section id="contact" className="mb-16">
      <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-gray-800/50 p-8 rounded-2xl border border-gray-800 backdrop-blur-sm">
          <h3 className="text-xl font-bold mb-6">Send me a message</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm text-gray-400 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-900/50 border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 text-foreground"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-gray-400 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-900/50 border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 text-foreground"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm text-gray-400 mb-1">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full bg-gray-900/50 border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 text-foreground"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm text-gray-400 mb-1">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full bg-gray-900/50 border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 text-foreground"
              />
            </div>
            <div className="flex gap-4">
              <button type="submit" disabled={isSubmitting} className="btn-primary">
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
              <a href="mailto:ncebaralarala@gmail.com" className="btn-secondary">
                <Mail className="w-5 h-5 mr-2" /> Email Me
              </a>
            </div>
          </form>
        </div>

        <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-800 backdrop-blur-sm">
          <h3 className="text-xl font-bold mb-6">Contact Info</h3>
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-gray-400 mb-2">EMAIL</h4>
              <a href="mailto:ncebaralarala@gmail.com" className="text-teal-400 hover:text-teal-300">
                ncebaralarala@gmail.com
              </a>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-400 mb-2">SOCIAL</h4>
              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/in/nceba-ralarala-79938b18b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-teal-400"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com/ncebzit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-teal-400"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://www.credly.com/users/nceba-ralarala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-teal-400"
                >
                  <Award className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-400 mb-2">LOCATION</h4>
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4" />
                <p>Cape Town, South Africa</p>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-400 mb-2">RESUME</h4>
              <a
                href="/Nceba_Ralarala_CV.pdf"
                download="Nceba_Ralarala_CV.pdf"
                className="btn-secondary w-full"
              >
                <Download className="w-5 h-5 mr-2" /> Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
