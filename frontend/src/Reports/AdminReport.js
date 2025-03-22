import React, { useState, useEffect } from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import Header from '../header.js';
import Footer from '../footer.js';
import Disclaimer from '../components/Disclaimer';
import "../styles/BugFix.css";

const AdminReport = () => {
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState('all');
  const [viewedReport, setViewedReport] = useState(null);
  const [viewId, setViewId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReports();
  }, [filter]);

  const fetchReports = async () => {
    let url = '/api/reports';
    if (filter === 'open') url = '/api/reports/open';
    else if (filter === 'closed') url = '/api/reports/closed';

    try {
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setReports(data);
        setError('');
      } else {
        setError('Failed to fetch reports');
      }
    } catch (err) {
      setError('Error fetching reports');
      console.error(err);
    }
  };

  const closeReport = async (id) => {
    try {
      const res = await fetch(`/api/reports/close/${id}`, { method: 'PUT' });
      if (res.ok) fetchReports();
    } catch (err) {
      console.error('Error closing report:', err);
    }
  };

  const deleteReport = async (id) => {
    try {
      const res = await fetch(`/api/reports/${id}`, { method: 'DELETE' });
      if (res.ok) fetchReports();
    } catch (err) {
      console.error('Error deleting report:', err);
    }
  };

  const viewReport = async () => {
    if (!viewId) return;
    try {
      const res = await fetch(`/api/reports/${viewId}`);
      if (res.ok) {
        const data = await res.json();
        setViewedReport(data);
        setError('');
      } else {
        setViewedReport(null);
        setError('Report not found');
      }
    } catch (err) {
      setError('Error fetching specific report');
    }
  };

  return (
    <div>
      <Disclaimer />
      <Header />
      <div className="bugfix">
        <div className="container mt-4">
          <h2>Admin Report Management</h2>

          {error && <div className="alert alert-danger">{error}</div>}

          <div className="mb-3">
            <label className="form-label">Filter Reports:</label>
            <select className="form-select w-auto" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All</option>
              <option value="open">Open</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          <div className="mb-4 d-flex align-items-end">
            <div className="me-2">
              <label className="form-label">View Report by ID:</label>
              <input type="number" className="form-control" value={viewId} onChange={(e) => setViewId(e.target.value)} />
            </div>
            <button className="btn btn-info mb-3" onClick={viewReport}>View</button>
          </div>

          {viewedReport && (
            <div className="alert alert-secondary">
              <h5>Report Details</h5>
              <p><strong>ID:</strong> {viewedReport.id}</p>
              <p><strong>Description:</strong> {viewedReport.description}</p>
              <p><strong>Reason:</strong> {viewedReport.reason}</p>
              <p><strong>Status:</strong> {viewedReport.status}</p>
            </div>
          )}

          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Description</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.length === 0 ? (
                <tr><td colSpan="5" className="text-center">No reports found.</td></tr>
              ) : (
                reports.map(report => (
                  <tr key={report.id}>
                    <td>{report.id}</td>
                    <td>{report.description}</td>
                    <td>{report.reason}</td>
                    <td>{report.status}</td>
                    <td>
                      {report.status === 'open' && (
                        <button className="btn btn-warning btn-sm me-2" onClick={() => closeReport(report.id)}>Close</button>
                      )}
                      <button className="btn btn-danger btn-sm" onClick={() => deleteReport(report.id)}>Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AdminReport;
