import React, { useState, useEffect } from 'react';
import { useApp } from './context/AppContext';
import PublicPages from './components/PublicPages';
import UserArea from './components/UserArea';
import AdminArea from './components/AdminArea';
import PerformanceSummary from './components/PerformanceSummary';

function App() {
  const { currentView, setCurrentView, user, isAdmin, aiChatLog, askAiAssistant } = useApp();

  // Floating Chat Box State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');

  // Scroll detection state for compact navbar
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-container">
      
      {/* Upgraded Command Glassmorphism Navbar */}
      <header className={`navbar-top no-print ${scrolled ? 'scrolled' : ''}`}>
        
        {/* Left Side: Brand Logo with vertical divider */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div className="brand" onClick={() => setCurrentView('home')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--secondary)' }}>
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <span>Edu<span className="brand-ai-part">AI</span></span>
          </div>
          <div className="brand-divider"></div>
        </div>

        {/* Center: Command Navigation Dock Capsule */}
        <div className="nav-capsule">
          <nav>
            <ul className="nav-links">
              <li className={`nav-link ${currentView === 'home' ? 'active' : ''}`} onClick={() => setCurrentView('home')}>Home</li>
              <li className={`nav-link ${currentView === 'courses' ? 'active' : ''}`} onClick={() => setCurrentView('courses')}>Explore</li>
              <li className={`nav-link`} title="AI Academic Intelligence" onClick={() => { setCurrentView('home'); setTimeout(() => { window.scrollTo({ top: document.body.scrollHeight * 0.45, behavior: 'smooth' }); }, 100); }}>
                AI <span className="ai-dot"></span>
              </li>
              <li className={`nav-link ${['dashboard', 'my-progress'].includes(currentView) ? 'active' : ''}`} onClick={() => { if (user) { setCurrentView('dashboard'); } else { setCurrentView('login'); } }}>Dashboard</li>
              <li className={`nav-link ${currentView === 'contact' ? 'active' : ''}`} onClick={() => setCurrentView('contact')}>Insights</li>
            </ul>
          </nav>
        </div>

        {/* Right Side: AI Status Info + Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          
          {/* AI Status Indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--cyan)', display: 'inline-block' }}></span>
            AI ONLINE
          </div>

          <div style={{ width: '1px', height: '24px', backgroundColor: 'rgba(37, 99, 166, 0.15)' }}></div>

          {user ? (
            <button className="btn btn-secondary" onClick={() => setCurrentView('dashboard')} style={{ borderRadius: '12px', padding: '10px 16px' }}>Dashboard</button>
          ) : (
            <button className="btn btn-secondary" onClick={() => setCurrentView('login')} style={{ borderRadius: '12px', padding: '10px 16px', background: 'transparent' }}>Login</button>
          )}

          {isAdmin ? (
            <button className="btn btn-primary" onClick={() => setCurrentView('admin-dashboard')} style={{ borderRadius: '12px', padding: '12px 20px' }}>Admin</button>
          ) : (
            <button 
              className="btn btn-primary" 
              onClick={() => setCurrentView('admin-login')} 
              style={{ 
                background: 'linear-gradient(135deg, #2563A6, #173B6C)',
                color: '#FFFFFF',
                borderRadius: '12px',
                padding: '12px 20px',
                boxShadow: '0 8px 20px rgba(37,99,166,0.18)'
              }}
            >
              Start Learning
            </button>
          )}
        </div>
      </header>

      {/* Main content grid */}
      <main className="main-content">
        {['home', 'courses', 'course-details', 'contact'].includes(currentView) && (
          <PublicPages />
        )}

        {['login', 'dashboard', 'my-progress'].includes(currentView) && (
          <UserArea />
        )}

        {['admin-login', 'admin-dashboard'].includes(currentView) && (
          <AdminArea />
        )}

        {currentView === 'performance-summary' && (
          <PerformanceSummary />
        )}
      </main>

      {/* 15. Floating Orb AI Assistant */}
      <div className="no-print" style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 1000 }}>
        {chatOpen ? (
          <div className="glass-card" style={{
            width: '340px',
            height: '420px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            background: '#FFFFFF',
            boxShadow: '0 20px 50px rgba(23, 59, 108, 0.15)',
            border: '1px solid var(--border-color)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4 style={{ fontWeight: 'bold', fontFamily: 'var(--font-heading)', color: 'var(--primary)' }}>EduAI Intelligence</h4>
              <button onClick={() => setChatOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.2rem' }}>×</button>
            </div>
            
            {/* Conversation list */}
            <div style={{ 
              flex: 1, 
              background: '#F6F9FC', 
              borderRadius: '8px', 
              padding: '10px', 
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              {aiChatLog.map((log, i) => (
                <div key={i} style={{ alignSelf: log.sender === 'You' ? 'flex-end' : 'flex-start', background: log.sender === 'You' ? 'var(--secondary)' : 'rgba(23, 59, 108, 0.05)', padding: '8px 14px', borderRadius: '12px', maxWidth: '85%', fontSize: '0.85rem', color: log.sender === 'You' ? '#FFFFFF' : 'var(--text-primary)' }}>
                  <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold', color: log.sender === 'You' ? 'rgba(255,255,255,0.8)' : 'var(--accent)' }}>{log.sender}</span>
                  {log.message}
                </div>
              ))}
            </div>

            {/* Quick action buttons */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <button onClick={() => askAiAssistant('Build my study plan')} className="btn btn-secondary" style={{ padding: '4px 8px', fontSize: '0.7rem' }}>Build study plan</button>
              <button onClick={() => askAiAssistant('Analyze my grades')} className="btn btn-secondary" style={{ padding: '4px 8px', fontSize: '0.7rem' }}>Analyze grades</button>
              <button onClick={() => askAiAssistant('Am I at risk?')} className="btn btn-secondary" style={{ padding: '4px 8px', fontSize: '0.7rem' }}>Am I at risk?</button>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <input 
                type="text" 
                className="glass-input" 
                placeholder="Ask about grades, study tips..." 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { askAiAssistant(chatInput); setChatInput(''); } }}
                style={{ padding: '8px 12px' }}
              />
              <button 
                onClick={() => { askAiAssistant(chatInput); setChatInput(''); }}
                className="btn btn-primary"
                style={{ padding: '8px 16px' }}
              >
                Send
              </button>
            </div>
          </div>
        ) : (
          <button 
            onClick={() => setChatOpen(true)} 
            className="orb-glow-button"
          >
            <span style={{ fontSize: '1.5rem', color: '#fff' }}>💬</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
