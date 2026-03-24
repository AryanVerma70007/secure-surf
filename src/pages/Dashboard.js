import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import '../styles/Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useContext(UserContext);
  const [urlInput, setUrlInput] = useState('');
  const [error, setError] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [scannedUrl, setScannedUrl] = useState('');
  const [recentScans, setRecentScans] = useState([
    { id: '001', url: 'www.secure-bank-login.com', result: 'Safe', report: 'Report' },
    { id: '002', url: 'www.free-gift-cards.net', result: 'Unsafe', report: 'Report' },
    { id: '003', url: 'www.google.com', result: 'Safe', report: 'Report' }
  ]);
  const [recentBatches, setRecentBatches] = useState([
    { url: 'url_list_03.txt', status: 'Done' },
    { url: 'suspicious_link.csv', status: '2 Risks' }
  ]);
  const [currentView, setCurrentView] = useState('scan');
  const [notificationModal, setNotificationModal] = useState({ open: false, title: '', message: '' });
  const [batchFileName, setBatchFileName] = useState('No file selected');
  const [batchError, setBatchError] = useState('');
  const [batchScanResults, setBatchScanResults] = useState([]);
  const [adminCases, setAdminCases] = useState([
    { id: '01', user: 'User 1', url: 'www.ex1.com/secure-login', model: 'SAFE', verdict: null },
    { id: '02', user: 'User 2', url: 'www.ex2.com/promo-giveaway', model: 'UNSAFE', verdict: null },
    { id: '03', user: 'User 3', url: 'www.crypto-update-v2.net', model: 'UNSAFE', verdict: null },
    { id: '04', user: 'User 4', url: 'www.company-intranet.com', model: 'SAFE', verdict: null },
    { id: '05', user: 'User 5', url: 'www.verify-account-urgent.com', model: 'UNSAFE', verdict: null }
  ]);

  const openNotificationModal = (title, message) => {
    setNotificationModal({ open: true, title, message });
  };

  const closeNotificationModal = () => {
    setNotificationModal({ open: false, title: '', message: '' });
  };

  const openReportModal = (url) => {
    openNotificationModal(
      'Report submitted',
      `Thank you for helping keep Secure Surf accurate. Your report about ${url} has been received and will be reviewed.`
    );
  };

  const handleAdminVerdict = (caseId, verdict) => {
    const selected = adminCases.find((c) => c.id === caseId);
    const url = selected ? selected.url : '';

    setAdminCases((cases) =>
      cases.map((c) => (c.id === caseId ? { ...c, verdict } : c))
    );

    openNotificationModal(
      'Verdict submitted',
      `Your response for ${url} has been recorded.`
    );
  };

  const processBatchFile = (file) => {
    if (!file) return;
    const extension = file.name.split('.').pop().toLowerCase();
    if (!['txt', 'csv'].includes(extension)) {
      setBatchError('ERROR: INVALID FILE FORMAT');
      setBatchFileName(file.name);
      setBatchScanResults([]);
      return;
    }

    setBatchError('');
    setBatchFileName(file.name);

    const safeUrls = [
      'https://www.secure-bank-login.com/portal/auth',
      'https://docs.google.com/presentation/d/123',
      'https://github.com/company-repo/project-alpha',
      'https://slack.com/archives/C012345/p16',
      'https://www.amazon.com/products',
      'https://google.com/search'
    ];

    const unsafeUrls = [
      'http://update-verify-account.net/login.php',
      'http://free-crypto-giveaway-2024.xyz',
      'http://phishing-site.net/verify',
      'http://malware-download.ru/file',
      'http://fake-bank-alert.com/urgent'
    ];

    const numSafe = Math.floor(Math.random() * 4) + 2;
    const numUnsafe = Math.floor(Math.random() * 3) + 1;

    const shuffledSafe = safeUrls.sort(() => Math.random() - 0.5).slice(0, numSafe);
    const shuffledUnsafe = unsafeUrls.sort(() => Math.random() - 0.5).slice(0, numUnsafe);

    const dummyResults = [
      ...shuffledSafe.map((url) => ({ url, status: 'SAFE' })),
      ...shuffledUnsafe.map((url) => ({ url, status: 'UNSAFE' }))
    ].sort(() => Math.random() - 0.5);

    const unsafeCount = numUnsafe;
    const statusText = unsafeCount > 0 ? `${unsafeCount} Risk${unsafeCount > 1 ? 's' : ''}` : 'Done';

    setBatchScanResults(dummyResults);
    setRecentBatches((prev) => [{ url: file.name, status: statusText }, ...prev].slice(0, 6));
  };

  const handleBatchChange = (e) => {
    const file = e.target.files?.[0];
    processBatchFile(file);
  };

  const handleNewBatchScan = () => {
    const input = document.getElementById('batch-file-input');
    if (input) input.click();
  };

  // URL validation function
  const isValidUrl = (urlString) => {
    try {
      // Try to parse as URL - this handles full URLs with protocols
      new URL(urlString);
      return true;
    } catch {
      // If URL() fails, check if it looks like a domain without protocol
      // Must have at least one dot and be at least 4 characters (minimum domain length)
      if (urlString.length < 4 || !urlString.includes('.')) {
        return false;
      }
      const domainRegex = /^([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)*[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(:[0-9]{1,5})?([/?#][^\s]*)?$/;
      return domainRegex.test(urlString);
    }
  };

  // Guaranteed safe URLs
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

  // Guaranteed unsafe URLs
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

  const handleScan = () => {
    const trimmedUrl = urlInput.trim();
    
    if (!trimmedUrl) {
      setError('ERROR: INVALID URL');
      setScanResult(null);
      setTimeout(() => setError(''), 3000);
      return;
    }

    // Validate URL format
    if (!isValidUrl(trimmedUrl)) {
      setError('ERROR: INVALID URL');
      setScanResult(null);
      setTimeout(() => setError(''), 3000);
      return;
    }
    
    setError('');
    setScannedUrl(trimmedUrl);
    
    // Check for guaranteed safe URLs
    const normalizedUrl = trimmedUrl.toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '');
    let result;
    if (guaranteedSafeUrls.some(safe => normalizedUrl.includes(safe))) {
      result = 'safe';
    }
    // Check for guaranteed unsafe URLs
    else if (guaranteedUnsafeUrls.some(unsafe => normalizedUrl.includes(unsafe))) {
      result = 'unsafe';
    }
    // For other valid URLs, generate random result
    else {
      result = Math.random() < 0.5 ? 'safe' : 'unsafe';
    }
    
    setScanResult(result);
    
    // Add to recent scans
    const newScan = {
      id: String(recentScans.length + 1).padStart(3, '0'),
      url: trimmedUrl,
      result: result === 'safe' ? 'Safe' : 'Unsafe',
      report: 'Report'
    };
    
    setRecentScans([newScan, ...recentScans.slice(0, 2)]);
    setUrlInput('');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <span className="logo-icon">🔒</span>
            <span className="logo-text">Secure Surf</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button className={`nav-item ${currentView === 'scan' ? 'active' : ''}`} onClick={() => setCurrentView('scan')}>
            <span className="nav-icon">🔍</span>
            <span>Scan for Safety</span>
          </button>
          <button className={`nav-item ${currentView === 'history' ? 'active' : ''}`} onClick={() => setCurrentView('history')}>
            <span className="nav-icon">📜</span>
            <span>User History</span>
          </button>
          <button className={`nav-item ${currentView === 'batch' ? 'active' : ''}`} onClick={() => setCurrentView('batch')}>
            <span className="nav-icon">📦</span>
            <span>Batch Processing</span>
          </button>
          {user?.role === 'admin' && (
            <button className={`nav-item ${currentView === 'admin' ? 'active' : ''}`} onClick={() => setCurrentView('admin')}>
              <span className="nav-icon">🛡️</span>
              <span>Admin Dashboard</span>
            </button>
          )}
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          <span className="logout-icon">🚪</span>
          <span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Header */}
        <header className="dashboard-header">
          <div className="header-content">
            <h1 className="page-title">{currentView === 'scan' ? 'Scan for Safety' : currentView === 'history' ? 'User History' : currentView === 'batch' ? 'Batch Processing' : 'Complaint Verification'}</h1>
            <p className="page-subtitle">Safe Browsing, Every Click</p>
          </div>
          <div className="header-user">
            <div className="user-info">
              <span className="user-name">{user.name || 'Guest'}</span>
              <span className="user-role">{(user.role || 'User').toUpperCase()}</span>
            </div>
            <div className="user-avatar">{user.name ? user.name.charAt(0).toUpperCase() : 'G'}</div>
          </div>
        </header>

        <div className="dashboard-content">
          {currentView === 'scan' && (
            <>
              {/* Left Section - Scan */}
              <section className="scan-section">
                <div className="scan-card">
                  <h2 className="scan-title">ENTER URL TO SCAN</h2>
                  
                  <div className="input-group">
                    <input
                      type="text"
                      className="url-input"
                      placeholder="http://example.com"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleScan()}
                    />
                  </div>

                  <div className="button-group">
                    <button className="btn-upload">
                      <span>📤</span> Upload File
                    </button>
                    <button className="btn-scan" onClick={handleScan}>
                      <span>🔍</span> Scan Now
                    </button>
                  </div>

                  {error && <div className="error-message">{error}</div>}

                  {/* Scan Result Display */}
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

                  {/* Recent Scans Table */}
                  <div className="recent-scans">
                    <h3>Recent Scans <span className="view-all">View All</span></h3>
                    <table className="scans-table">
                      <thead>
                        <tr>
                          <th>SR NO</th>
                          <th>URL</th>
                          <th>Result</th>
                          <th>Report</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentScans.map((scan) => (
                          <tr key={scan.id}>
                            <td>{scan.id}</td>
                            <td>{scan.url}</td>
                            <td>
                              <span className={`result-badge result-${scan.result.toLowerCase()}`}>
                                {scan.result}
                              </span>
                            </td>
                            <td><button className="report-link" onClick={() => openReportModal(scan.url)}>{scan.report}</button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* Right Section - Quick Batch */}
              <aside className="batch-section">
                <div className="batch-card">
                  <h3>Quick Batch Scan</h3>
                  
                  <div className="drop-zone">
                    <div className="drop-icon">📁</div>
                    <p className="drop-text">Drop file or csv file here</p>
                  </div>

                  <h4>Recent Batches</h4>
                  <ul className="recent-batches">
                    {recentBatches.map((batch, idx) => (
                      <li key={idx}>
                        <span className="batch-url">{batch.url}</span>
                        <span className={`batch-status status-${batch.status.toLowerCase().replace(' ', '-')}`}>
                          {batch.status}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button className="btn-new-batch">
                    <span>➕</span> New Batch Scan
                  </button>
                </div>
              </aside>
            </>
          )}

          {currentView === 'history' && (
            <section className="scan-section">
              <div className="scan-card">
                <h2 className="scan-title">USER HISTORY</h2>
                <div className="recent-scans">
                  <table className="scans-table">
                    <thead>
                      <tr>
                        <th>SR NO</th>
                        <th>URL</th>
                        <th>Result</th>
                        <th>Report</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentScans.map((scan) => (
                        <tr key={scan.id}>
                          <td>{scan.id}</td>
                          <td>{scan.url}</td>
                          <td>
                            <span className={`result-badge result-${scan.result.toLowerCase()}`}>
                              {scan.result}
                            </span>
                          </td>
                          <td><button className="report-link" onClick={() => openReportModal(scan.url)}>Report</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {currentView === 'batch' && (
            <aside className="batch-section">
              <div className="batch-card">
                <h3>Batch Scan</h3>

                <input
                  id="batch-file-input"
                  type="file"
                  accept=".txt,.csv"
                  style={{ display: 'none' }}
                  onChange={handleBatchChange}
                />

                <div className="button-group" style={{ marginBottom: '16px' }}>
                  <button className="btn-upload" onClick={handleNewBatchScan}>
                    📁 Upload File (.txt, .csv)
                  </button>
                  <button
                    className="btn-scan"
                    onClick={() => {
                      if (batchError) setBatchError('');
                      if (!batchFileName || batchFileName === 'No file selected') {
                        setBatchError('Please select a file first');
                      }
                    }}
                  >
                    New Scan
                  </button>
                </div>

                <p style={{ marginBottom: '8px', color: batchError ? '#c41c3b' : '#555' }}>
                  <strong>Current file:</strong> {batchFileName}
                </p>
                {batchError && <div className="error-message" style={{ marginTop: '0' }}>{batchError}</div>}

                {batchScanResults.length > 0 ? (
                  <div className="batch-results-grid">
                    {batchScanResults.map((item, idx) => (
                      <div key={idx} className="batch-result-card">
                        <div className="batch-result-header">
                          <p className="batch-result-url">{item.url}</p>
                        </div>
                        <div className="batch-result-body">
                          <p className="batch-result-status">Scanned 2 mins ago</p>
                          <span className={`result-badge result-${item.status.toLowerCase()}`}>
                            {item.status === 'SAFE' ? 'URL SAFE' : 'URL UNSAFE'}
                          </span>
                        </div>
                        <div className="batch-result-footer">
                          <button className="report-link" onClick={() => openNotificationModal('View Full Report', `Full report for ${item.url} is not available in this demo.`)}>View Full Report →</button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  !batchError && (
                    <p style={{ color: '#999', marginTop: '12px' }}>
                      Upload a .txt or .csv file to show batch scan results.
                    </p>
                  )
                )}

                <h4 style={{ marginTop: '20px' }}>Recent Batches</h4>
                <ul className="recent-batches">
                  {recentBatches.map((batch, idx) => (
                    <li key={idx}>
                      <span className="batch-url">{batch.url}</span>
                      <span className={`batch-status ${batch.status.toLowerCase() === 'done' ? 'status-done' : 'status-risks'}`}>
                        {batch.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}

          {currentView === 'admin' && user?.role === 'admin' && (
            <section className="scan-section">
              <div className="scan-card">
                <h2 className="scan-title">Complaint Verification</h2>
                <div className="recent-scans">
                  <table className="scans-table">
                    <thead>
                      <tr>
                        <th>SR NO</th>
                        <th>USER</th>
                        <th>URL</th>
                        <th>MODEL REPORT</th>
                        <th>VERDICT</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminCases.map((item) => (
                        <tr key={item.id}>
                          <td>{item.id}</td>
                          <td>{item.user}</td>
                          <td>{item.url}</td>
                          <td>
                            <span className={`result-badge result-${item.model.toLowerCase()}`}>
                              {item.model}
                            </span>
                          </td>
                          <td>
                            {item.verdict === 'safe' && <span className="result-badge result-safe" style={{ padding: '5px 10px' }}>✓</span>}
                            {item.verdict === 'unsafe' && <span className="result-badge result-unsafe" style={{ padding: '5px 10px' }}>✕</span>}
                            {item.verdict == null && (
                              <div style={{ display: 'flex', gap: '6px' }}>
                                <button
                                  className="btn-verdict btn-safe"
                                  onClick={() => handleAdminVerdict(item.id, 'safe')}
                                >
                                  ✓
                                </button>
                                <button
                                  className="btn-verdict btn-unsafe"
                                  onClick={() => handleAdminVerdict(item.id, 'unsafe')}
                                >
                                  ✕
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}
        </div>

        {notificationModal.open && (
          <div className="report-modal-overlay" onClick={closeNotificationModal}>
            <div className="report-modal" onClick={(e) => e.stopPropagation()}>
              <h3>{notificationModal.title}</h3>
              <p>{notificationModal.message}</p>
              <div className="report-buttons">
                <button className="btn-upload" onClick={closeNotificationModal}>Cancel</button>
                <button className="btn-scan" onClick={closeNotificationModal}>Got it</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
