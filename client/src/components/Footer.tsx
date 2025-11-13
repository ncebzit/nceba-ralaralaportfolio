import { Github, Linkedin, Award, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900/80 border-t border-gray-800 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold mb-2">
              <span className="text-teal-400">Nceba</span> Ralarala
            </h3>
            <p className="text-gray-400 text-sm">Data Analyst & System Developer</p>
          </div>

          <div className="flex gap-6">
            <a
              href="https://www.linkedin.com/in/nceba-ralarala-79938b18b/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-teal-400 transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="https://github.com/ncebzit"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-teal-400 transition-colors duration-200"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://www.credly.com/users/nceba-ralarala/badges"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-teal-400 transition-colors duration-200"
              aria-label="Credly"
            >
              <Award className="w-6 h-6" />
            </a>
            <a
              href="mailto:ncebaralarala@gmail.com"
              className="text-gray-400 hover:text-teal-400 transition-colors duration-200"
              aria-label="Email"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-800 text-center text-gray-400 text-sm">
          <p>&copy; {currentYear} Nceba Ralarala. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
