import React from "react";
import "./FeeStructure.css";
import {
  FaLaptopCode,
  FaRobot,
  FaFlask,
  FaCogs,
  FaPlane,
  FaBolt,
  FaMicrochip,
  FaIndustry,
} from "react-icons/fa";

const feeData = [
  { title: "Civil Engineering", y1: 7, yRest: 7, icon: <FaIndustry /> },
  { title: "Mechanical Engineering", y1: 7, yRest: 7, icon: <FaCogs /> },
  { title: "Electrical & Electronics", y1: 7, yRest: 7, icon: <FaBolt /> },
  { title: "Industrial Management", y1: 6, yRest: 6, icon: <FaIndustry /> },
  {
    title: "Electronics & Telecommunication",
    y1: 8,
    yRest: 8,
    icon: <FaMicrochip />,
  },
  { title: "Chemical Engineering", y1: 4.5, yRest: 4.5, icon: <FaFlask /> },
  { title: "Biotechnology", y1: 10, yRest: 6, icon: <FaFlask /> },
  { title: "Computer Science", y1: 36, yRest: 13, icon: <FaLaptopCode /> },
  { title: "CSE (AI & ML)", y1: 31, yRest: 12, icon: <FaRobot /> },
  { title: "CSE (Data Science)", y1: 24, yRest: 12, icon: <FaLaptopCode /> },
  { title: "CSE (Cyber Security)", y1: 22, yRest: 11, icon: <FaLaptopCode /> },
  { title: "Aerospace Engineering", y1: 11, yRest: 8, icon: <FaPlane /> },
];

const FeeStructure = () => {
  const total = (c) => c.y1 + c.yRest * 3;

  return (
    <section className="fee-section">
      <div className="container">
        {/* HEADER (same pattern as Eligibility) */}
        <div className="fee-header">
          <h2>Fee Structure (Management Quota)</h2>
          <p>RVCE Bangalore · 2026–27</p>
        </div>

        {/* GRID */}
        <div className="fee-grid">
          {feeData.map((course, index) => (
            <div className="fee-card" key={index}>
              <div className="card-header">
                <div className="icon-box">{course.icon}</div>
                <div>
                  <h3>{course.title}</h3>
                  <p>B.Tech · 4-Year Journey</p>
                </div>
              </div>

              <div className="years">
                <div className="circle pink">
                  <span>YR 1</span>
                  <strong>₹{course.y1}L</strong>
                </div>
                <div className="circle">
                  <span>YR 2</span>
                  <strong>₹{course.yRest}L</strong>
                </div>
                <div className="circle">
                  <span>YR 3</span>
                  <strong>₹{course.yRest}L</strong>
                </div>
                <div className="circle">
                  <span>YR 4</span>
                  <strong>₹{course.yRest}L</strong>
                </div>
              </div>

              <div className="total-bar">
                <span>TOTAL</span>
                <h4>₹{total(course)} Lakh</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeeStructure;
