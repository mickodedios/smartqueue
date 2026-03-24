import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loadStore } from '../utils/queueStore';
import { ArrowLeft } from 'lucide-react';

function AdminReports() {
  const [reports, setReports] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('sq_admin_auth')) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const fetchState = () => {
    const state = loadStore();
    // Sort descending by servedAt
    const sorted = [...state.reports].sort((a, b) => new Date(b.servedAt) - new Date(a.servedAt));
    setReports(sorted);
  };

  useEffect(() => {
    fetchState();
    window.addEventListener('smart-queue-sync', fetchState);
    window.addEventListener('storage', fetchState);
    return () => {
      window.removeEventListener('smart-queue-sync', fetchState);
      window.removeEventListener('storage', fetchState);
    };
  }, []);

  return (
    <div className="container flex-col" style={{ minHeight: '100vh', display: 'flex' }}>
      
      <header className="flex items-center justify-between mb-8 glass-panel" style={{ padding: '1rem 2rem', borderRadius: '16px' }}>
        <div className="flex items-center gap-4">
          <Link to="/admin/dashboard" className="btn btn-outline flex items-center gap-2" style={{ padding: '0.5rem 1rem' }}>
            <ArrowLeft size={16} /> Back
          </Link>
          <h2 className="text-primary m-0" style={{ marginBottom: 0 }}>Service Reports</h2>
        </div>
      </header>

      <div className="glass-panel" style={{ padding: '2rem', flex: 1 }}>
        <h3 className="mb-6">History Tracker</h3>
        
        {reports.length > 0 ? (
          <div className="data-table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Log ID</th>
                  <th>Queue Number</th>
                  <th>Date & Time Served</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r) => (
                  <tr key={r.id}>
                    <td className="text-muted text-sm">#{r.id}</td>
                    <td>
                      <span className="font-semibold" style={{ fontWeight: '600', color: 'var(--text-dark)' }}>
                        Queue #{r.queueNumber}
                      </span>
                    </td>
                    <td>{new Date(r.servedAt).toLocaleString()}</td>
                    <td>
                      <span className="badge" style={{ background: '#dcfce7', color: '#166534' }}>Served</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center text-muted p-12" style={{ background: '#f8fafc', borderRadius: '16px' }}>
            No reports available. Start serving customers to see data here.
          </div>
        )}
      </div>

    </div>
  );
}

export default AdminReports;
