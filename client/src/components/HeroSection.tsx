import { Github, Linkedin, Award } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start mb-12">
      <div className="lg:col-span-2">
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-6 rounded-2xl backdrop-blur-sm border border-gray-800">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Hi, I'm <span className="text-teal-400">Nceba</span> Ralarala
          </h1>
          <p className="text-gray-400 mb-5 leading-relaxed">
            Hardworking and reliable person with experience in data analysis, system development tutoring, customer
            service, and merchandising.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View Projects
            </a>
            <a
              href="https://www.linkedin.com/in/nceba-ralarala-79938b18b/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Linkedin className="w-5 h-5 mr-2" /> LinkedIn
            </a>
            <a
              href="https://github.com/ncebzit"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Github className="w-5 h-5 mr-2" /> GitHub
            </a>
            <a
              href="https://www.credly.com/users/nceba-ralarala/badges"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Award className="w-5 h-5 mr-2" /> Credly
            </a>
          </div>
        </div>
      </div>

      <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-800 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-20 h-20 rounded-xl bg-gradient-to-tr from-teal-500 to-amber-500 flex items-center justify-center text-3xl font-bold">
            NR
          </div>
          <div>
            <h3 className="text-xl font-bold">
              Nceba <span className="text-teal-400">Ralarala</span>
            </h3>
            <p className="text-sm text-gray-400">Data Analyst & System Developer</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="text-sm font-semibold text-gray-400 mb-2">CERTIFICATION</h4>
            <div className="bg-gray-900/50 text-teal-400 text-sm px-4 py-2 rounded-full inline-flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>CompTIA Data+ (DA0-001) — Oct 2025</span>
              <img
                src="/comptia-data-ce.jpg"
                alt="CompTIA Data+ Certified"
                className="h-6 w-auto ml-1"
                title="CompTIA Data+ Certified"
              />
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-400 mb-2">TOP TOOLS</h4>
            <div className="flex flex-wrap gap-2">
              <span className="skill-tag">Java</span>
              <span className="skill-tag">SQL</span>
              <span className="skill-tag">Power BI</span>
              <span className="skill-tag">Tableau</span>
              <span className="skill-tag">Excel</span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-400 mb-2">CURRENT PROJECTS</h4>
            <p className="text-sm text-gray-400">
              Web portfolio • Retail Sales dashboard • Employee performance report
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
