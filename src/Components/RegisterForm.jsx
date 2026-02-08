import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RegisterForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return;
    }
    navigate('/dashboard');
    // Here you can add logic to send data to server
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      backgroundColor: '#064e3b',
      backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)',
      backgroundSize: '40px 40px'
    }}>
      <div style={{ 
        width: '100%',
        maxWidth: '400px', 
        padding: '2rem', 
        borderRadius: '2rem', 
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        border: '1px solid rgba(255,255,255,0.2)',
        textAlign: 'center'
      }}>
        <div style={{ 
          width: '50px', 
          height: '50px', 
          backgroundColor: '#059669', 
          borderRadius: '1rem', 
          margin: '0 auto 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '1.5rem'
        }}>
          ✨
        </div>
        <h2 style={{ marginBottom: '0.5rem', fontSize: '1.5rem', fontWeight: '800', color: '#064e3b' }}>Join Lion Heart</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '2rem' }}>Create your account in seconds</p>
        
        {error && <p style={{ color: '#dc2626', backgroundColor: '#fee2e2', padding: '0.75rem', borderRadius: '1rem', fontSize: '0.75rem', marginBottom: '1rem' }}>{error}</p>}
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
            style={{ borderRadius: '1rem', padding: '0.8rem 1.2rem', backgroundColor: '#f0fdf4', border: '1px solid #d1fae5' }}
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ borderRadius: '1rem', padding: '0.8rem 1.2rem', backgroundColor: '#f0fdf4', border: '1px solid #d1fae5' }}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            style={{ borderRadius: '1rem', padding: '0.8rem 1.2rem', backgroundColor: '#f0fdf4', border: '1px solid #d1fae5' }}
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            style={{ borderRadius: '1rem', padding: '0.8rem 1.2rem', backgroundColor: '#f0fdf4', border: '1px solid #d1fae5' }}
          />
          <button type="submit" style={{ 
            marginTop: '1rem', 
            borderRadius: '1rem', 
            padding: '1rem', 
            background: 'linear-gradient(to right, #059669, #10b981)',
            boxShadow: '0 10px 15px -3px rgba(5, 150, 105, 0.3)'
          }}>
            Create Account
          </button>
        </form>
        <p style={{ marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
          Already have an account? <a href="/" style={{ fontWeight: '700', color: '#059669' }}>Sign In</a>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;
