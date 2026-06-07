import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export const Login: React.FC = () => {
  const { login } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = isRegister 
        ? await api.auth.register(formData)
        : await api.auth.login({ email: formData.email, password: formData.password });
      
      login(res.token, res.user);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div style={{ 
      minHeight: '90vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '20px'
    }}>
      <div style={{ maxWidth: '420px', width: '100%', padding: '35px', background: 'white', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
        <h2 style={{  textAlign: 'center', color: '#2d3748', marginBottom: '25px', fontSize: '1.6rem' }}>
          {isRegister ? '📝 Εγγραφή στην Πλατφόρμα' : '🔑 Σύνδεση Χρήστη'}
        </h2>
        
        {error && <p style={{ color: '#e53e3e', background: '#fff5f5', padding: '10px', borderRadius: '6px', textAlign: 'center', fontSize: '0.9rem', border: '1px solid #fed7d7' }}>{error}</p>}
        
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '6px', color: '#4a5568', fontWeight: '500' }}>Όνομα: </label>
              <input type="text" required style={inputStyle}
                onChange={e => setFormData({ ...formData, name: e.target.value })} />
            </div>
          )}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '6px', color: '#4a5568', fontWeight: '500' }}>Email: </label>
            <input type="email" required style={inputStyle}
              onChange={e => setFormData({ ...formData, email: e.target.value })} />
          </div>
          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', marginBottom: '6px', color: '#4a5568', fontWeight: '500' }}>Κωδικός: </label>
            <input type="password" required style={inputStyle}
              onChange={e => setFormData({ ...formData, password: e.target.value })} />
          </div>
          
          <button type="submit" style={{ width: '100%', padding: '12px', background: '#3182ce', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem', boxShadow: '0 4px 12px rgba(49,130,206,0.3)' }}>
            {isRegister ? 'Δημιουργία Λογαριασμού' : 'Είσοδος στην Περιήγηση'}
          </button>
        </form>
        
        <p style={{ marginTop: '20px', textAlign: 'center', cursor: 'pointer', color: '#3182ce', fontWeight: '500', fontSize: '0.95rem' }} onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? 'Έχεις ήδη λογαριασμό; Σύνδεση' : 'Δεν έχεις λογαριασμό; Δημιούργησε έναν'}
        </p>
      </div>
    </div>
  );
};

const inputStyle = {
  width: '100%', 
  padding: '10px 12px', 
  boxSizing: 'border-box' as const, 
  border: '1px solid #cbd5e0', 
  borderRadius: '6px',
  fontSize: '1rem',
  outline: 'none',
  background: '#f7fafc'
};