import { useState, useEffect } from 'react';
import axios from 'axios';
import './index.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5004';

function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`${API_URL}/history`);
      setHistory(response.data);
    } catch (error) {
      console.error('Error fetching history:', error);
    }
  };

  const handleCheck = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/predict`, { text });
      setResult(response.data.result);
      fetchHistory(); // Refresh history
    } catch (error) {
      console.error('Error checking spam:', error);
      setResult('Error checking');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Spam Email Detector</h1>
        <p>Analyze emails to determine if they are spam or safe.</p>
      </header>
      
      <main className="main-content">
        <div className="card input-section">
          <h2>Check Message</h2>
          <textarea 
            placeholder="Paste your email text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
          ></textarea>
          <button onClick={handleCheck} disabled={loading || !text.trim()} className="btn-primary">
            {loading ? 'Checking...' : 'Check Spam'}
          </button>
          
          {result && (
            <div className={`result ${result === 'spam' ? 'spam' : 'safe'}`}>
              <h3>Result: {result.toUpperCase()}</h3>
            </div>
          )}
        </div>

        <div className="card history-section">
          <h2>Recent History</h2>
          {history.length === 0 ? (
            <p className="no-history">No checks yet.</p>
          ) : (
            <ul className="history-list">
              {history.map((item, index) => (
                <li key={index} className="history-item">
                  <span className={`badge ${item.result === 'spam' ? 'badge-spam' : 'badge-safe'}`}>
                    {item.result}
                  </span>
                  <p className="history-text">{item.text.length > 60 ? item.text.substring(0, 60) + '...' : item.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
