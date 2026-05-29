import React, { useEffect, useState, useCallback } from 'react';
import { getReports, getReportStats, updateReportStatus, deleteReport } from '../services/api';
import { useToast } from '../context/ToastContext';

const STATUS_COLORS = {
  Pending: 'status-pending',
  'In Progress': 'status-progress',
  Resolved: 'status-resolved',
  Rejected: 'status-rejected',
};

const STATUSES = ['Pending', 'In Progress', 'Resolved', 'Rejected'];

export default function Admin() {
  const [reports, setReports] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, resolved: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);
  const { showToast } = useToast();

  const fetchAll = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (search) params.search = search;
      if (filterStatus) params.status = filterStatus;
      if (filterCategory) params.category = filterCategory;

      const [reportsRes, statsRes] = await Promise.all([
        getReports(params),
        getReportStats(),
      ]);
      setReports(reportsRes.data.data);
      setStats(statsRes.data.data);
    } catch (err) {
      showToast('Failed to load reports. Is the backend running?', 'error');
      setReports([]);
    } finally {
      setLoading(false);
    }
  }, [search, filterStatus, filterCategory]);

  useEffect(() => {
    const timer = setTimeout(fetchAll, 300);
    return () => clearTimeout(timer);
  }, [fetchAll]);

  const handleStatusChange = async (id, status) => {
    try {
      await updateReportStatus(id, status);
      showToast('Status updated successfully', 'success');
      fetchAll();
    } catch {
      showToast('Failed to update status', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteReport(id);
      showToast('Report deleted', 'success');
      setConfirmDelete(null);
      fetchAll();
    } catch {
      showToast('Failed to delete report', 'error');
    }
  };

  const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <>
      <div className="page-hero bg-dark">
        <div className="container">
          <div className="section-eyebrow" style={{ color: '#7dd4b0' }}>Administration</div>
          <h1 className="page-hero-title">Admin Dashboard</h1>
          <p className="page-hero-sub">Manage and track all tourist issue reports.</p>
        </div>
      </div>

      <section className="section bg-cream">
        <div className="container">
          {/* Stats */}
          <div className="admin-stats">
            {[
              { label: 'Total Reports', value: stats.total, icon: '📋', cls: '' },
              { label: 'Pending', value: stats.pending, icon: '🕐', cls: 'stat-pending' },
              { label: 'In Progress', value: stats.inProgress, icon: '⚙️', cls: 'stat-progress' },
              { label: 'Resolved', value: stats.resolved, icon: '✅', cls: 'stat-resolved' },
            ].map((s) => (
              <div key={s.label} className={`admin-stat-card ${s.cls}`}>
                <div className="admin-stat-icon">{s.icon}</div>
                <div className="admin-stat-num">{s.value}</div>
                <div className="admin-stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="admin-filters">
            <input
              type="text"
              placeholder="🔍 Search by name, location, or description…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="admin-search-input"
            />
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="admin-filter-select">
              <option value="">All Statuses</option>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="admin-filter-select">
              <option value="">All Categories</option>
              {['Garbage / Cleanliness','Road Damage','Safety Hazard','Water Supply','Street Lighting','Tourist Facility','Wildlife Encounter','Other'].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <button className="btn-outline-sm" onClick={fetchAll}>↻ Refresh</button>
          </div>

          {/* Table */}
          {loading ? (
            <div className="loading-state">Loading reports…</div>
          ) : reports.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <h3>No reports found</h3>
              <p>Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Date</th>
                    <th>Image</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.map((r) => (
                    <tr key={r.id}>
                      <td className="td-id">LAV-{String(r.id).padStart(4,'0')}</td>
                      <td>
                        <div className="td-name">{r.name}</div>
                        <div className="td-phone">{r.phone}</div>
                      </td>
                      <td><span className="category-badge">{r.category}</span></td>
                      <td className="td-location">{r.location}</td>
                      <td className="td-date">{formatDate(r.created_at)}</td>
                      <td>
                        {r.image ? (
                          <a href={`/uploads/${r.image}`} target="_blank" rel="noreferrer">
                            <img src={`/uploads/${r.image}`} alt="report" className="report-thumb" />
                          </a>
                        ) : (
                          <span className="no-img">—</span>
                        )}
                      </td>
                      <td>
                        <select
                          className={`status-select ${STATUS_COLORS[r.status]}`}
                          value={r.status}
                          onChange={(e) => handleStatusChange(r.id, e.target.value)}
                        >
                          {STATUSES.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </td>
                      <td>
                        <button
                          className="btn-delete"
                          onClick={() => setConfirmDelete(r.id)}
                          title="Delete report"
                        >
                          🗑
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="table-footer">
            Showing {reports.length} report{reports.length !== 1 ? 's' : ''}
          </div>
        </div>
      </section>

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">⚠️</div>
            <h3>Delete Report?</h3>
            <p>This action cannot be undone. The report and its image will be permanently removed.</p>
            <div className="modal-actions">
              <button className="btn-outline-sm" onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button className="btn-danger" onClick={() => handleDelete(confirmDelete)}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
