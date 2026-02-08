import React from 'react';


const Footer = () => {
  return (
    <footer style={{ 
      backgroundColor: 'transparent', 
      color: 'var(--text-muted)', 
      textAlign: 'center', 
      padding: '2rem', 
      marginTop: 'auto',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          {[
            { name: 'Privacy', href: '#privacy' },
            { name: 'Terms', href: '#terms' },
            { name: 'Contact', href: '#contact' },
            { name: 'Instagram', href: 'https://www.instagram.com/lion_of_gram/' },
            { name: 'Facebook', href: 'https://www.facebook.com/tuyishime.jeanbaptiste.311' }
          ].map((link, i) => (
            <a 
              key={i} 
              href={link.href} 
              target="_blank"
              rel="noopener noreferrer"
              style={{ 
                color: 'var(--text-main)', 
                fontSize: '0.75rem', 
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                transition: 'color 0.2s'
              }}
              onMouseOver={(e) => e.target.style.color = 'var(--primary)'}
              onMouseOut={(e) => e.target.style.color = 'var(--text-main)'}
            >
              {link.name}
            </a>
          ))}
        </div>
        <p style={{ fontSize: '0.7rem', opacity: 0.6 }}>&copy; 2026 LION HEART. POWERED BY NATURE.</p>
      </div>
    </footer>
  );
};

export default Footer;
