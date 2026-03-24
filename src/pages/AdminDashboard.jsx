import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loadStore, nextQueue, resetQueue, overrideServingNumber } from '../utils/queueStore';
import { ChevronRight, RotateCcw, BarChart2, Users, Edit2 } from 'lucide-react';

function AdminDashboard() {
  const [state, setState] = useState({ globalQueue: { currentServingNumber: 0, latestGeneratedNumber: 0 } });
  const navigate = useNavigate();

  useEffect(() => {
    // Basic auth check
    if (!localStorage.getItem('sq_admin_auth')) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const fetchState = () => {
    setState(loadStore());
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

  const handleNext = () => {
    nextQueue();
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the queue? This will reset all numbers to zero.')) {
      resetQueue();
    }
  };

  const handleEditQueue = () => {
    const newVal = window.prompt('Enter the new serving number to override (e.g., if you made a mistake):', state.globalQueue.currentServingNumber);
    if (newVal !== null) {
      const parsed = parseInt(newVal, 10);
      if (!isNaN(parsed) && parsed >= 0) {
        overrideServingNumber(parsed);
      } else {
        window.alert("Please enter a valid positive number.");
      }
    }
  };

  const current = state.globalQueue.currentServingNumber;
  const waiting = state.globalQueue.latestGeneratedNumber - current;

  return (
    <div className="container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <header className="flex items-center justify-between mb-8 glass-panel" style={{ padding: '1rem 2rem', borderRadius: '16px' }}>
        <div className="flex items-center gap-4">
          <img 
            src="/smartqueue-logo.png" 
            alt="Logo" 
            style={{ height: '32px', objectFit: 'contain' }} 
            onError={(e) => e.target.style.display = 'none'} 
          />
          <h2 className="text-primary m-0" style={{ marginBottom: 0 }}>SmartQueue Admin</h2>
        </div>
        <nav className="flex items-center gap-4">
          <Link to="/admin/reports" className="btn btn-outline" style={{ border: 'none', background: 'transparent' }}>
            <BarChart2 size={20} /> Reports
          </Link>
          <button 
            onClick={() => { 
              if (window.confirm('Are you sure you want to log out?')) {
                localStorage.removeItem('sq_admin_auth'); 
                navigate('/admin/login'); 
              }
            }}
            className="btn text-muted" style={{ background: 'transparent' }}>
            Logout
          </button>
        </nav>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Left Column - Main Control */}
        <div className="glass-panel text-center flex-col items-center justify-center p-8" style={{ padding: '3rem 2rem' }}>
          <h3 className="text-muted tracking-wider uppercase mb-8" style={{ fontSize: '1rem', letterSpacing: '0.1em' }}>Currently Serving</h3>
          <div className="text-primary mb-4" style={{ fontSize: '8rem', fontWeight: '800', lineHeight: '1' }}>
            {current === 0 ? '--' : current}
          </div>
          <button 
              onClick={handleEditQueue} 
              className="text-muted mb-8 flex items-center justify-center gap-2 mx-auto" 
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '0.875rem' }} 
              title="Manually override serving number"
          >
              <Edit2 size={14} /> Adjust Number
          </button>
          
          <div className="flex gap-4 w-full justify-center">
            <button 
              className="btn btn-primary btn-lg" 
              onClick={handleNext} 
              disabled={waiting <= 0}
              style={{ flex: 1, height: '64px', opacity: waiting <= 0 ? 0.5 : 1, cursor: waiting <= 0 ? 'not-allowed' : 'pointer' }}>
              Next Customer <ChevronRight />
            </button>
            <button className="btn btn-danger btn-lg flex items-center justify-center" onClick={handleReset} style={{ height: '64px', width: '64px', padding: 0 }}>
              <RotateCcw size={24} />
            </button>
          </div>
        </div>

        {/* Right Column - Stats & Queue */}
        <div className="flex-col gap-6" style={{ display: 'flex', gap: '2rem' }}>
          
          <div className="glass-panel flex items-center justify-between" style={{ padding: '2rem' }}>
            <div>
              <h3 className="text-muted mb-2">Waiting</h3>
              <div style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--text-dark)' }}>{waiting > 0 ? waiting : 0}</div>
            </div>
            <div style={{ background: 'rgba(37,99,235,0.1)', padding: '1.5rem', borderRadius: '50%', color: 'var(--primary)' }}>
              <Users size={48} />
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', flex: 1 }}>
            <h3 className="mb-6">Up Next</h3>
            {waiting > 0 ? (
              <div className="flex-col gap-2" style={{ display: 'flex' }}>
                {Array.from({ length: Math.min(waiting, 5) }).map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-4" style={{ background: '#f8fafc', borderRadius: '12px', marginBottom: '0.5rem' }}>
                    <span className="font-semibold text-lg" style={{ fontWeight: '600' }}>Queue #{current + i + 1}</span>
                    <span className="badge">Waiting</span>
                  </div>
                ))}
                {waiting > 5 && (
                  <div className="text-center mt-4 text-muted">...and {waiting - 5} more</div>
                )}
              </div>
            ) : (
              <div className="text-center text-muted p-8" style={{ background: '#f8fafc', borderRadius: '12px' }}>
                Queue is empty
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
