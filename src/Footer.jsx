function Footer() {
  return (
    <footer style={{
      backgroundColor: '#1a1a2e',
      padding: '40px',
      color: '#aaa',
      fontSize: '14px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '30px',
        marginBottom: '30px',
        paddingBottom: '30px',
        borderBottom: '1px solid #333'
      }}>
        {/* Company Info */}
        <div>
          <h4 style={{ color: 'white', marginBottom: '15px' }}>TechHub</h4>
          <p style={{ lineHeight: '1.6' }}>
            Building innovative technology solutions for businesses worldwide.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: 'white', marginBottom: '15px' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '8px' }}><a href="#" style={{ color: '#aaa', textDecoration: 'none' }}>Home</a></li>
            <li style={{ marginBottom: '8px' }}><a href="#" style={{ color: '#aaa', textDecoration: 'none' }}>Services</a></li>
            <li style={{ marginBottom: '8px' }}><a href="#" style={{ color: '#aaa', textDecoration: 'none' }}>Portfolio</a></li>
            <li><a href="#" style={{ color: '#aaa', textDecoration: 'none' }}>Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 style={{ color: 'white', marginBottom: '15px' }}>Contact</h4>
          <p style={{ marginBottom: '8px' }}>📧 info@techhub.com</p>
          <p style={{ marginBottom: '8px' }}>📞 +1 (555) 123-4567</p>
          <p>📍 123 Tech Street, San Francisco, CA</p>
        </div>
      </div>

      {/* Copyright */}
      <div style={{ textAlign: 'center', borderTop: '1px solid #333', paddingTop: '20px' }}>
        <p style={{ margin: 0 }}>© 2024 TechHub. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
