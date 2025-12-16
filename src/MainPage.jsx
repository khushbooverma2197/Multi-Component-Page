import Navbar from './Navbar';
import Content from './Content';
import Footer from './Footer';

function MainPage() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <Navbar />
      <Content />
      <Footer />
    </div>
  );
}

export default MainPage;
