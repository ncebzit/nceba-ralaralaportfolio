import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function DashboardView() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Load the dashboard HTML content
    const loadDashboard = async () => {
      try {
        const response = await fetch("/retail-sales-dashboard.html");
        const html = await response.text();
        const dashboardContainer = document.getElementById("dashboard-container");
        if (dashboardContainer) {
          dashboardContainer.innerHTML = html;
        }
      } catch (error) {
        console.error("Error loading dashboard:", error);
      }
    };

    loadDashboard();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <nav className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => setLocation("/")}
            className="inline-flex items-center gap-2 text-gray-300 hover:text-teal-400 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Portfolio
          </button>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        <div id="dashboard-container" className="w-full"></div>
      </main>
    </div>
  );
}
