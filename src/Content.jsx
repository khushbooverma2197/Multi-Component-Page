function Content() {
  return (
    <main style={{
      padding: '60px 40px',
      backgroundColor: '#f5f5f5',
      minHeight: 'calc(100vh - 200px)'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Hero Section */}
        <div style={{
          textAlign: 'center',
          marginBottom: '60px'
        }}>
          <h1 style={{
            fontSize: '48px',
            color: '#1a1a2e',
            marginBottom: '20px'
          }}>
            Welcome to TechHub
          </h1>
          <p style={{
            fontSize: '20px',
            color: '#666',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Innovative Solutions for Modern Businesses
          </p>
        </div>

        {/* Features Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '30px',
          marginBottom: '60px'
        }}>
          {/* Feature 1 */}
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '10px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            textAlign: 'center',
            transition: 'transform 0.3s'
          }}>
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>💻</div>
            <h3 style={{ color: '#1a1a2e', marginBottom: '10px' }}>Web Development</h3>
            <p style={{ color: '#666', lineHeight: '1.6' }}>
              Build responsive and modern websites using latest technologies
            </p>
          </div>

          {/* Feature 2 */}
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '10px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>📱</div>
            <h3 style={{ color: '#1a1a2e', marginBottom: '10px' }}>Mobile Apps</h3>
            <p style={{ color: '#666', lineHeight: '1.6' }}>
              Create powerful mobile applications for iOS and Android platforms
            </p>
          </div>

          {/* Feature 3 */}
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '10px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>🎨</div>
            <h3 style={{ color: '#1a1a2e', marginBottom: '10px' }}>UI/UX Design</h3>
            <p style={{ color: '#666', lineHeight: '1.6' }}>
              Design beautiful and intuitive user interfaces for great experiences
            </p>
          </div>
        </div>

        {/* About Section */}
        <div style={{
          backgroundColor: 'white',
          padding: '40px',
          borderRadius: '10px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#1a1a2e', marginBottom: '20px', fontSize: '32px' }}>
            About Us
          </h2>
          <p style={{ color: '#666', lineHeight: '1.8', fontSize: '16px', marginBottom: '15px' }}>
            TechHub is a leading technology company dedicated to delivering innovative solutions 
            that transform businesses. With over a decade of experience, we've helped hundreds of 
            companies achieve their digital goals.
          </p>
          <p style={{ color: '#666', lineHeight: '1.8', fontSize: '16px' }}>
            Our team of expert developers, designers, and strategists work together to create 
            solutions that are not just technically sound but also user-friendly and scalable.
          </p>
        </div>
      </div>
    </main>
  );
}

export default Content;
