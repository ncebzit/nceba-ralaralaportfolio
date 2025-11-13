export default function ExperienceSection() {
  const experiences = [
    {
      company: "CAPACITI",
      role: "Data Analyst",
      period: "July 2025 — Present",
      description:
        "Cleaned and prepared datasets using Excel and Python (Pandas), ensuring data quality and consistency for analysis. Conducted exploratory data analysis (EDA) to identify trends, patterns, and outliers in business and customer data. Created interactive dashboards and visualizations using Power BI and Tableau to support decision-making.",
      skills: ["Excel", "Python", "Power BI", "Tableau", "SQL", "Data Analysis"],
      initials: "DA",
    },
    {
      company: "takealot Group",
      role: "Online Shopping & Delivery Assistance",
      period: "2020 — 2024",
      description:
        "Managed customer support inquiries and escalations, collaborated with cross-functional teams to improve response times, and consistently met service targets while educating customers to prevent recurring issues.",
      skills: ["Customer Service", "Problem Solving", "Communication", "Team Collaboration"],
      initials: "TG",
    },
    {
      company: "CTU Solutions",
      role: "Facilitator (System Programming & Web Development)",
      period: "2019 — 2020",
      description:
        "Facilitated Java programming courses, designed assessments, provided feedback, and supported learners through practical coding sessions while contributing to curriculum improvements.",
      skills: ["Java Programming", "Training", "Assessment Design", "Technical Instruction"],
      initials: "TG",
    },
  ];

  return (
    <section id="experience" className="mb-16">
      <h2 className="text-3xl font-bold mb-8">Experience</h2>

      <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-800 backdrop-blur-sm">
        {experiences.map((exp, index) => (
          <div key={index}>
            <div className="flex gap-6">
              <div className="bg-gray-900/50 w-14 h-14 rounded-xl flex items-center justify-center shrink-0">
                <span className="text-xl font-bold">{exp.initials}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold">
                  {exp.company} — {exp.role}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{exp.period}</p>
                <p className="text-gray-300 mb-4">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className="skill-tag-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {index < experiences.length - 1 && <div className="border-t border-gray-800 my-6"></div>}
          </div>
        ))}
      </div>
    </section>
  );
}
