import "./Placement.css";
import { useState } from "react";

const statsData = [
  {
    value: "98%",
    label: "Placement Rate",
    icon: "📊",
  },
  {
    value: "₹8.5 LPA",
    label: "Average Package",
    icon: "💼",
  },
  {
    value: "₹18 LPA",
    label: "Highest Package",
    icon: "🏆",
  },
  {
    value: "250+",
    label: "Recruiting Companies",
    icon: "🏢",
  },
];

const companiesData = [
  { name: "Google", category: "Tech", color: "#4285F4" },
  { name: "Microsoft", category: "Tech", color: "#00A4EF" },
  { name: "Amazon", category: "Tech", color: "#FF9900" },
  { name: "Infosys", category: "IT", color: "#00A0DF" },
  { name: "TCS", category: "IT", color: "#0C4BA0" },
  { name: "Accenture", category: "IT", color: "#A100F2" },
  { name: "Wipro", category: "IT", color: "#0084C7" },
  { name: "Deloitte", category: "Consulting", color: "#1A5276" },
  { name: "Goldman Sachs", category: "Finance", color: "#004B93" },
  { name: "ICICI Bank", category: "Finance", color: "#FF6B00" },
  { name: "HDFC Bank", category: "Finance", color: "#FF0000" },
  { name: "Qualcomm", category: "Tech", color: "#3953DC" },
];

const salaryRanges = [
  { range: "5-8 LPA", count: 35, percent: 35 },
  { range: "8-12 LPA", count: 40, percent: 40 },
  { range: "12-15 LPA", count: 18, percent: 18 },
  { range: "15+ LPA", count: 7, percent: 7 },
];

function Placement() {
  const [hoveredCompany, setHoveredCompany] = useState(null);
  const [activeRange, setActiveRange] = useState(null);

  return (
    <section className="placement">
      <div className="container">
        {/* HEADER */}
        <div className="placement-header">
          <h2>PLACEMENTS</h2>
          <p>
            RVCE maintains exceptional placement records with diverse industry
            opportunities and competitive compensation packages.
          </p>
        </div>

        {/* STATS GRID */}
        <div className="stats-grid">
          {statsData.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* SALARY DISTRIBUTION */}
        <div className="salary-section">
          <h3>SALARY DISTRIBUTION</h3>
          <div className="salary-bars">
            {salaryRanges.map((item, index) => (
              <div
                key={index}
                className={`salary-item ${activeRange === index ? "active" : ""}`}
                onMouseEnter={() => setActiveRange(index)}
                onMouseLeave={() => setActiveRange(null)}
              >
                <div className="salary-info">
                  <span className="range">{item.range}</span>
                  <span className="count">{item.count} students</span>
                </div>
                <div className="bar-container">
                  <div
                    className="bar-fill"
                    style={{ width: `${item.percent}%` }}
                  ></div>
                </div>
                <div className="percent">{item.percent}%</div>
              </div>
            ))}
          </div>
        </div>

        {/* TOP COMPANIES */}
        <div className="companies-section">
          <h3>TOP RECRUITING COMPANIES</h3>
          <div className="companies-grid">
            {companiesData.map((company, index) => (
              <div
                key={index}
                className={`company-card ${
                  hoveredCompany === index ? "active" : ""
                }`}
                onMouseEnter={() => setHoveredCompany(index)}
                onMouseLeave={() => setHoveredCompany(null)}
              >
                <div
                  className="company-color-bar"
                  style={{ backgroundColor: company.color }}
                ></div>
                <div className="company-content">
                  <div className="company-name">{company.name}</div>
                  <div className="company-category">{company.category}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="placement-cta">
          <p>Want to know more about placement opportunities?</p>
          <button className="cta-button">Schedule Consultation</button>
        </div>
      </div>
    </section>
  );
}

export default Placement;
