import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';

function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate auth
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('sq_admin_auth', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid username or password.');
    }
  };

  return (
    <div className="container flex-col items-center justify-center" style={{ minHeight: '100vh', display: 'flex' }}>
      <div className="glass-panel" style={{ padding: '3rem', maxWidth: '450px', width: '100%' }}>
        <div className="flex-col items-center justify-center mb-8 flex" style={{ display: 'flex' }}>
          <img 
            src="/smartqueue-logo.png" 
            alt="SmartQueue Logo" 
            style={{ height: '72px', marginBottom: '1.5rem', objectFit: 'contain' }} 
            onError={(e) => e.target.style.display = 'none'} 
          />
          <h1 className="text-center" style={{ fontSize: '2rem' }}>SmartQueue Admin</h1>
          <p className="text-muted text-center mt-2">Sign in to manage the queue</p>
        </div>

        {error && (
          <div className="mb-8 p-4 text-center" style={{ background: '#fee2e2', color: '#b91c1c', borderRadius: '12px', fontSize: '0.875rem', fontWeight: '500' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex-col gap-4" style={{ display: 'flex' }}>
          <div className="input-group">
            <label>Username</label>
            <input 
              type="text" 
              className="input-field" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              placeholder="Enter username"
              required 
            />
          </div>
          <div className="input-group mb-4">
            <label>Password</label>
            <input 
              type="password" 
              className="input-field" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="Enter password"
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary btn-lg w-full">Sign In</button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
