function Navbar() {
  return (
    <nav style={{
      backgroundColor: '#1a1a2e',
      padding: '15px 40px',
      color: 'white',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
        🚀 TechHub
      </div>
      <div style={{ display: 'flex', gap: '30px' }}>
        <a href="#" style={{ color: 'white', textDecoration: 'none', cursor: 'pointer' }}>Home</a>
        <a href="#" style={{ color: 'white', textDecoration: 'none', cursor: 'pointer' }}>Services</a>
        <a href="#" style={{ color: 'white', textDecoration: 'none', cursor: 'pointer' }}>About</a>
        <a href="#" style={{ color: 'white', textDecoration: 'none', cursor: 'pointer' }}>Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
