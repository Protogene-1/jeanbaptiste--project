import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MenuBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav style={{ position: 'relative' }}>
      <button 
        onClick={toggleMenu} 
        style={{ 
          background: 'rgba(255,255,255,0.1)', 
          border: '1px solid rgba(255,255,255,0.2)', 
          padding: '8px 12px',
          borderRadius: '8px',
          fontSize: '20px', 
          cursor: 'pointer', 
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'background 0.2s'
        }}
        onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
        onMouseOut={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
      >
        ☰
      </button>
      {isOpen && (
        <ul style={{ 
          listStyle: 'none', 
          padding: '0.5rem', 
          margin: '0.75rem 0 0 0', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '2px',
          backgroundColor: '#ffffff',
          position: 'absolute',
          left: 0,
          top: '100%',
          minWidth: '200px',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          zIndex: 1000,
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        }}>
          {[
            { name: 'Home', href: '#home' },
            { name: 'About', href: '#about' },
            { name: 'Contact', href: '#contact' },
            { name: 'Team', href: '#team' }
          ].map((item, i) => (
            <li key={i}>
              <a 
                href={item.href} 
                style={{ 
                  color: 'var(--text-main)', 
                  textDecoration: 'none', 
                  fontWeight: '500',
                  padding: '0.75rem 1rem',
                  display: 'block',
                  borderRadius: '8px',
                  transition: 'background 0.2s, color 0.2s'
                }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = '#f0fdf4';
                  e.target.style.color = 'var(--primary)';
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = 'var(--text-main)';
                }}
              >
                {item.name}
              </a>
            </li>
          ))}
          <li style={{ borderTop: '1px solid var(--border)', marginTop: '0.5rem', paddingTop: '0.5rem' }}>
            <Link 
              to="/" 
              style={{ 
                color: '#ef4444', 
                textDecoration: 'none', 
                fontWeight: '600',
                padding: '0.75rem 1rem',
                display: 'block',
                borderRadius: '8px',
                transition: 'background 0.2s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#fef2f2'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              Logout
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default MenuBar;
