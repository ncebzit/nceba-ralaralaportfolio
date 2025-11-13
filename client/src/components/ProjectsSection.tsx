import { PieChart, BarChart2, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function ProjectsSection() {
  const projects = [
    {
      title: "Retail Sales Dashboard",
      description: "Pivot tables, Power Query cleaning, monthly revenue & profit analysis.",
      icon: PieChart,
      iconColor: "text-amber-500",
      gradient: "from-amber-900/20 to-teal-900/20",
      links: [
        { label: "View", href: "/dashboard" },
        { label: "Source", href: "#" },
      ],
    },
    {
      title: "Customer Insights... Coming Soon...",
      description: "Interactive segments, demographic analysis, publish-ready dashboard.",
      icon: BarChart2,
      iconColor: "text-purple-500",
      gradient: "from-purple-900/20 to-blue-900/20",
      links: [
        { label: "Open", href: "#" },
        { label: "Embed", href: "#" },
      ],
    },
    {
      title: "Employee Performance... Coming Soon...",
      description: "DAX measures, dynamic filters, departmental KPIs.",
      icon: TrendingUp,
      iconColor: "text-blue-500",
      gradient: "from-blue-900/20 to-teal-900/20",
      links: [
        { label: "Open", href: "#" },
        { label: "Source", href: "#" },
      ],
    },
  ];

  return (
    <section id="projects" className="mb-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">Projects</h2>
          <p className="text-gray-400">Interactive dashboards, Java apps, and SQL projects</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => {
          const Icon = project.icon;
          return (
            <div key={index} className="project-card">
              <div className={`project-thumb bg-gradient-to-tr ${project.gradient}`}>
                <Icon className={`w-12 h-12 ${project.iconColor}`} />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                <div className="flex gap-2">
                  {project.links.map((link, linkIndex) => (
                    link.href.startsWith("/") ? (
                      <Link key={linkIndex} href={link.href} className="btn-secondary-sm">
                        {link.label}
                      </Link>
                    ) : (
                      <a key={linkIndex} href={link.href} className="btn-secondary-sm">
                        {link.label}
                      </a>
                    )
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
