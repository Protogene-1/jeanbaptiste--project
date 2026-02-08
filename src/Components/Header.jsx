import MenuBar from './MenuBar';

const Header = () => {
  return (
    <header style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      width: '100%',
      backgroundColor: 'var(--bg-main)',
      paddingBottom: '4rem'
    }}>
      {/* Crown Logo */}
      <div style={{ 
        textAlign: 'center', 
        paddingTop: '2rem', 
        fontSize: '3.5rem',
        filter: 'drop-shadow(0 10px 15px rgba(5, 150, 105, 0.2))',
      }}>
        <span className="crown-rotate">👑</span>
      </div>

      {/* Sleek Floating Navigation */}
      <div style={{ 
        padding: '1.5rem 2rem',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backgroundColor: 'var(--bg-main)'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          padding: '0.75rem 2rem',
          background: 'rgba(6, 78, 59, 0.95)', 
          backdropFilter: 'blur(10px)',
          color: '#ffffff',
          width: '100%',
          maxWidth: '1400px',
          margin: '0 auto',
          borderRadius: '100px',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <div style={{ flex: '0 0 auto' }}>
            <MenuBar />
          </div>
          <h1 style={{ 
            margin: 0, 
            color: '#ffffff', 
            fontSize: '1.1rem', 
            fontWeight: '800',
            textAlign: 'center',
            flex: 1,
            letterSpacing: '0.1em',
            textTransform: 'uppercase'
          }}>Lion Heart</h1>
          <div style={{ flex: '0 0 auto', display: 'flex', gap: '1rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(45deg, #059669, #34d399)', border: '2px solid white' }}></div>
          </div>
        </div>
      </div>

      {/* Bento Box Dashboard Grid */}
      <div style={{ 
        padding: '2rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gridAutoRows: 'minmax(160px, auto)',
        gap: '1.5rem',
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%'
      }}>
        {/* Main Stat - Large */}
        <div style={{ 
          gridColumn: 'span 2',
          gridRow: 'span 2',
          padding: '2.5rem', 
          background: 'linear-gradient(135deg, #064e3b 0%, #059669 100%)',
          color: 'white',
          borderRadius: '2rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          boxShadow: '0 25px 50px -12px rgba(5, 150, 105, 0.25)'
        }}>
          <span style={{ fontSize: '1rem', fontWeight: '600', opacity: 0.9, marginBottom: '0.5rem' }}>TOTAL REACH</span>
          <div style={{ fontSize: '4rem', fontWeight: '900', lineHeight: 1 }}>150k</div>
          <p style={{ marginTop: '1.5rem', fontSize: '0.9rem', opacity: 0.8 }}>Active users across all platforms this month.</p>
        </div>

        {/* Square Stat 1 */}
        <div style={{ 
          gridColumn: 'span 1',
          padding: '1.5rem', 
          backgroundColor: 'var(--bg-card)', 
          border: '1px solid var(--border)', 
          borderRadius: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
        }}>
          <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)' }}>VIEW ARCHIVE</span>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#064e3b' }}>12</div>
        </div>

        {/* Square Stat 2 */}
        <div style={{ 
          gridColumn: 'span 1',
          padding: '1.5rem', 
          backgroundColor: '#ecfdf5', 
          border: '1px solid #d1fae5', 
          borderRadius: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#065f46' }}>UPLOADS</span>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#059669' }}>25</div>
        </div>

        {/* Wide Horizontal Section */}
        <div style={{ 
          gridColumn: 'span 2',
          padding: '1.5rem', 
          backgroundColor: 'white', 
          border: '1px solid var(--border)', 
          borderRadius: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
        }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#10b981', boxShadow: '0 0 10px #10b981' }}></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '0.9rem', fontWeight: '700' }}>System Status</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>All services operational</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
