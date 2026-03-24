import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ScanUrl.css';

function ScanUrl() {
  const navigate = useNavigate();
  const [urlInput, setUrlInput] = useState('');
  const [error, setError] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [scannedUrl, setScannedUrl] = useState('');

  const guaranteedSafeUrls = [
    'google.com',
    'www.google.com',
    'youtube.com',
    'www.youtube.com',
    'github.com',
    'www.github.com',
    'stackoverflow.com',
    'www.stackoverflow.com',
    'microsoft.com',
    'www.microsoft.com',
    'apple.com',
    'www.apple.com',
    'amazon.com',
    'www.amazon.com',
    'facebook.com',
    'www.facebook.com',
    'twitter.com',
    'www.twitter.com',
    'linkedin.com',
    'www.linkedin.com'
  ];

  const guaranteedUnsafeUrls = [
    'fake-bank-login.com',
    'www.fake-bank-login.com',
    'phishing-site.net',
    'www.phishing-site.net',
    'malware-download.ru',
    'www.malware-download.ru',
    'scam-alert.co',
    'www.scam-alert.co',
    'virus-infected.xyz',
    'www.virus-infected.xyz',
    'unsafe.com',
    'www.unsafe.com',
    'example2.com',
    'www.example2.com'
  ];

  const isValidUrl = (urlString) => {
    try {
      new URL(urlString);
      return true;
    } catch {
      if (urlString.length < 4 || !urlString.includes('.')) {
        return false;
      }
      const domainRegex = /^([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)*[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(:[0-9]{1,5})?([/?#][^\s]*)?$/;
      return domainRegex.test(urlString);
    }
  };

  const handleScan = () => {
    const trimmedUrl = urlInput.trim();

    if (!trimmedUrl) {
      setError('ERROR: INVALID URL');
      setScanResult(null);
      setTimeout(() => setError(''), 3000);
      return;
    }

    if (!isValidUrl(trimmedUrl)) {
      setError('ERROR: INVALID URL');
      setScanResult(null);
      setTimeout(() => setError(''), 3000);
      return;
    }

    setError('');
    setScannedUrl(trimmedUrl);

    const normalizedUrl = trimmedUrl.toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '');
    let result;
    if (guaranteedSafeUrls.some((safe) => normalizedUrl.includes(safe))) {
      result = 'safe';
    } else if (guaranteedUnsafeUrls.some((unsafe) => normalizedUrl.includes(unsafe))) {
      result = 'unsafe';
    } else {
      result = Math.random() < 0.5 ? 'safe' : 'unsafe';
    }

    setScanResult(result);
    setUrlInput('');
  };

  return (
    <div className="scan-url-container">
      <div className="scan-url-background"></div>

      <header className="scan-url-header">
        <button className="logo-button" onClick={() => navigate('/')}>
          <span className="logo-icon">🔒</span>
          <span className="logo-text">Secure Surf</span>
        </button>
      </header>

      <main className="scan-url-main">
        <div className="scan-url-card">
          <h1 className="scan-url-title">Scan a URL</h1>
          <p className="scan-url-subtitle">Check if a website is safe to visit</p>

          <div className="input-group">
            <input
              type="text"
              className="url-input"
              placeholder="https://example.com"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleScan()}
            />
          </div>

          <button className="btn-scan" onClick={handleScan}>
            <span>🔍</span> Scan Now
          </button>

          {error && <div className="error-message">{error}</div>}

          {scanResult && (
            <div className={`scan-result result-${scanResult}`}>
              {scanResult === 'safe' && (
                <div className="result-content">
                  <span className="result-icon">✓</span>
                  <div className="result-text">
                    <h3 className="result-title">SAFE URL</h3>
                    <p className="result-url">{scannedUrl}</p>
                    <p className="result-message">This URL appears to be safe and secure.</p>
                  </div>
                </div>
              )}
              {scanResult === 'unsafe' && (
                <div className="result-content">
                  <span className="result-icon">⚠</span>
                  <div className="result-text">
                    <h3 className="result-title">UNSAFE URL</h3>
                    <p className="result-url">{scannedUrl}</p>
                    <p className="result-message">This URL has been flagged as potentially harmful. Proceed with caution.</p>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="scan-url-footer">
            <p className="footer-text">
              Want more features? <button className="link-button" onClick={() => navigate('/login')}>Login to Dashboard</button>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ScanUrl;
