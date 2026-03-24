import { useNavigate } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="background-shape"></div>
      
      <header className="header">
        <h1 className="logo">Secure Surf</h1>
        <div className="header-buttons">
          <button className="btn-login" onClick={() => navigate('/login')}>Login</button>
          <button className="btn-signup" onClick={() => navigate('/signup')}>Signup</button>
        </div>
      </header>

      <main className="main-content">
        <section className="hero-section">
          <h2 className="hero-title">Safe Browsing, Every Click</h2>
          <p className="hero-description">
            Surf the web without worrying about phishing ever again
          </p>
          <button className="btn-scan" onClick={() => navigate('/scan')}>Scan a URL</button>
        </section>
      </main>
    </div>
  );
}

export default Home;
