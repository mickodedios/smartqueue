import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { loadStore, getQueueNumber } from '../utils/queueStore';

function UserQueue() {
  const [currentServing, setCurrentServing] = useState(0);
  const [myNumber, setMyNumber] = useState(null);

  const fetchState = () => {
    const state = loadStore();
    setCurrentServing(state.globalQueue.currentServingNumber);
  };

  useEffect(() => {
    fetchState();
    
    // Listen for events to sync data across tabs
    window.addEventListener('smart-queue-sync', fetchState);
    window.addEventListener('storage', fetchState);

    return () => {
      window.removeEventListener('smart-queue-sync', fetchState);
      window.removeEventListener('storage', fetchState);
    };
  }, []);

  const handleGetNumber = () => {
    const num = getQueueNumber();
    setMyNumber(num);
  };

  return (
    <div className="container flex-col items-center justify-center" style={{ minHeight: '100vh', display: 'flex', position: 'relative' }}>
      <div className="glass-panel text-center flex-col justify-between" style={{ padding: '3rem', maxWidth: '500px', width: '100%', minHeight: '460px', display: 'flex' }}>
        <div className="flex-col items-center justify-center">
          <img 
            src="/smartqueue-logo.png" 
            alt="SmartQueue" 
            style={{ height: '64px', marginBottom: '1rem', objectFit: 'contain' }} 
            onError={(e) => e.target.style.display = 'none'} 
          />
          <h1 className="text-primary mb-2" style={{ fontSize: '2.5rem' }}>SmartQueue</h1>
          <p className="text-muted mb-8" style={{ fontSize: '1.125rem' }}>Online Queue Management System</p>
          
          <div className="mb-8 p-6" style={{ background: 'rgba(255,255,255,0.6)', borderRadius: '20px', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)' }}>
            <h2 className="text-muted uppercase tracking-wider mb-2" style={{ fontSize: '0.875rem', letterSpacing: '0.1em' }}>Now Serving</h2>
            <div className="text-primary" style={{ fontSize: '6rem', fontWeight: '800', lineHeight: '1' }}>
              {currentServing === 0 ? '--' : currentServing}
            </div>
          </div>
        </div>

        <div style={{ height: '140px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {myNumber ? (
            <div className="text-center w-full">
              <h3 className="text-muted mb-2">Your Queue Number</h3>
              <div style={{ fontSize: '3.5rem', fontWeight: '800', color: 'var(--text-dark)', lineHeight: '1' }}>
                #{myNumber}
              </div>
              
              <div style={{ height: '40px', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {myNumber > currentServing ? (
                  <p className="text-muted m-0" style={{ background: 'rgba(241, 245, 249, 0.5)', padding: '0.5rem 1rem', borderRadius: '12px' }}>
                    Please wait. <span className="text-primary font-semibold" style={{ fontWeight: '600' }}>{myNumber - currentServing}</span> ahead.
                  </p>
                ) : (
                  <span className="badge animate-pulse-soft" style={{ padding: '0.5rem 1rem', fontSize: '1rem', background: '#dcfce7', color: '#166534' }}>
                    It's your turn!
                  </span>
                )}
              </div>
            </div>
          ) : (
            <button className="btn btn-primary btn-lg w-full" onClick={handleGetNumber} style={{ height: '64px', fontSize: '1.25rem' }}>
              Get Queue Number
            </button>
          )}
        </div>
      </div>
      
      <div className="mt-8 text-center" style={{ position: 'absolute', bottom: '2rem' }}>
        <Link to="/admin/login" target="_blank" rel="noopener noreferrer" className="text-muted" style={{ textDecoration: 'none', fontSize: '0.875rem', fontWeight: '500' }}>
          Admin Login
        </Link>
      </div>
    </div>
  );
}

export default UserQueue;
