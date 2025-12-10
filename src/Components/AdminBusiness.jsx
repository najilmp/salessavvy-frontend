import React, { useState } from "react";
import AdminHeader from "./AdminHeader";
import "./AdminBusiness.css"; // New CSS similar to ManageUsers

const AdminBusiness = () => {
  const [activeReport, setActiveReport] = useState(null);
  const [params, setParams] = useState({ month: "", year: "", date: "" });
  const [reportData, setReportData] = useState(null);
  const [message, setMessage] = useState("");

  const handleFetchReport = async (e) => {
    e?.preventDefault();
    setMessage("");
    setReportData(null);

    let url = "http://localhost:8080/admin/business/";
    let query = "";

    if (activeReport === "monthly") query = `?month=${params.month}&year=${params.year}`;
    else if (activeReport === "yearly") query = `?year=${params.year}`;
    else if (activeReport === "daily") query = `?date=${params.date}`;

    url += activeReport + query;

    try {
      const res = await fetch(url, { credentials: "include" });
      let data;
      try {
        data = await res.json();
      } catch {
        data = await res.text();
      }
      if (!res.ok) {
        setMessage(data.error || "Failed to fetch report");
        return;
      }
      setReportData(data);
    } catch {
      setMessage("Something went wrong!");
    }
  };

  const handleLogout = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      const data = await res.json();
      if (!data.error) window.location.href = "/login";
    } catch {
      alert("Logout failed");
    }
  };

  return (
    <div className="manage-business-container">
      <AdminHeader userName="Admin" onLogout={handleLogout} />

      <div className="manage-business-content">
        <h2 className="page-title">Business Reports</h2>

        {/* Report Cards */}
        <div className="cards-grid">
          {["monthly", "daily", "yearly", "overall"].map((type) => (
            <div
              key={type}
              className={`action-card ${activeReport === type ? "active-card" : "report-card"}`}
              onClick={() => {
                setActiveReport(type);
                setReportData(null);
                setMessage("");
              }}
            >
              <h3>{type.charAt(0).toUpperCase() + type.slice(1)} Report</h3>
              <p>
                {type === "overall"
                  ? "View overall business"
                  : `Fetch ${type} business report`}
              </p>
            </div>
          ))}
        </div>

        {/* Message */}
        {message && <p className="form-message">{message}</p>}

        {/* Parameter Form */}
        {activeReport && activeReport !== "overall" && (
          <form onSubmit={handleFetchReport} className="user-form">
            <h3>{activeReport.charAt(0).toUpperCase() + activeReport.slice(1)} Report Parameters</h3>

            {activeReport === "monthly" && (
              <>
                <input
                  type="number"
                  placeholder="Month (1-12)"
                  value={params.month}
                  onChange={(e) => setParams({ ...params, month: e.target.value })}
                  required
                />
                <input
                  type="number"
                  placeholder="Year"
                  value={params.year}
                  onChange={(e) => setParams({ ...params, year: e.target.value })}
                  required
                />
              </>
            )}

            {activeReport === "yearly" && (
              <input
                type="number"
                placeholder="Year"
                value={params.year}
                onChange={(e) => setParams({ ...params, year: e.target.value })}
                required
              />
            )}

            {activeReport === "daily" && (
              <input
                type="date"
                placeholder="Date"
                value={params.date}
                onChange={(e) => setParams({ ...params, date: e.target.value })}
                required
              />
            )}

            <button type="submit">Fetch Report</button>
          </form>
        )}

        {/* Overall Report Button */}
        {activeReport === "overall" && (
          <button onClick={handleFetchReport} className="user-form">
            Fetch Overall Report
          </button>
        )}

        {/* Display Report Data */}
        {reportData && (
          <div className="report-data-container">
          <h3>Report Summary</h3>

          {/* Total Revenue */}
          <div className="report-item">
            <span className="label">Total Revenue:</span>
            <span className="value">${reportData.totalRevenue}</span>
          </div>

          {/* Total Business (optional) */}
          {reportData.totalBusiness && (
            <div className="report-item">
              <span className="label">Total Business:</span>
              <span className="value">${reportData.totalBusiness}</span>
          </div>
        )}

        {/* Category Sales */}
        {reportData.categorySales && (
          <div className="report-category-sales">
            <h4>Category Sales</h4>
            <ul>
              {Object.entries(reportData.categorySales).map(([category, count]) => (
                <li key={category}>
                  <span className="category">{category}</span>
                  <span className="count">{count}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )}

      </div>
    </div>
  );
};

export default AdminBusiness;
