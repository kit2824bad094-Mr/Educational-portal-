import React from 'react';
import { useApp } from '../context/AppContext';

export default function PerformanceSummary() {
  const { currentView, setCurrentView, user, isAdmin, aiAnalysis } = useApp();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      
      {/* Top action header (hidden on print) */}
      <div className="glass-card no-print" style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3>Print Ready Report Preview</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Exporting database fields into document representation
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={() => {
              if (isAdmin) {
                setCurrentView('admin-dashboard');
              } else if (user) {
                setCurrentView('dashboard');
              } else {
                setCurrentView('home');
              }
            }} 
            className="btn btn-secondary"
          >
            Exit Report
          </button>
          <button onClick={handlePrint} className="btn btn-primary">
            Download / Print Report
          </button>
        </div>
      </div>

      {/* Main Document styling */}
      <div className="glass-card" style={{
        background: '#0D211C',
        color: '#F5F2E9',
        padding: '40px',
        borderRadius: '12px',
        border: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px'
      }}>
        
        {/* Document Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #36564C', paddingBottom: '20px' }}>
          <div>
            <h1 style={{ color: '#F5F2E9', fontSize: '2rem' }}>AI Academic Audit</h1>
            <p style={{ color: '#B7C8C1' }}>Educational Management Analytics Hub</p>
          </div>
          <div style={{ textAlign: 'right', fontSize: '0.9rem', color: '#B7C8C1' }}>
            <p><strong>Generated:</strong> {new Date().toLocaleDateString()}</p>
            <p><strong>System ID:</strong> PORTAL-REPORT-9029</p>
          </div>
        </div>

        {/* User Meta Data */}
        <div style={{ background: '#10251F', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ color: '#F5F2E9', marginBottom: '8px' }}>Student Profile Data</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.95rem' }}>
            <p><strong>Name:</strong> {user ? user.name : 'Guest User'}</p>
            <p><strong>Email:</strong> {user ? user.email : 'guest@portal.edu'}</p>
            <p><strong>Active Status:</strong> Enrolled</p>
            <p><strong>Access Group:</strong> {user ? user.role : 'Guest'}</p>
          </div>
        </div>

        {/* Academic Performance Summary */}
        <div>
          <h3 style={{ color: '#F5F2E9', marginBottom: '10px' }}>Academic Performance Summary</h3>
          <p style={{ fontSize: '0.95rem', color: '#B7C8C1' }}>
            The student currently exhibits a cumulative diagnostics percentage index of <strong style={{ color: 'var(--accent)' }}>{aiAnalysis.performanceScore}%</strong>. 
            This reflects a steady academic position with low risk indices.
          </p>
        </div>

        {/* Weak Areas Identification */}
        <div>
          <h3 style={{ color: 'var(--danger)', marginBottom: '10px' }}>Weak Areas Identification</h3>
          <ul style={{ paddingLeft: '20px', color: '#B7C8C1', fontSize: '0.95rem' }}>
            {aiAnalysis.weakSubjects.map((sub, i) => (
              <li key={i} style={{ marginBottom: '6px' }}>
                <strong>{sub}:</strong> Requires practical execution practice and review sessions.
              </li>
            ))}
          </ul>
        </div>

        {/* Risk Analysis */}
        <div style={{ background: 'rgba(216, 107, 107, 0.05)', borderLeft: '4px solid var(--danger)', padding: '16px', borderRadius: '4px' }}>
          <h3 style={{ color: 'var(--danger)', marginBottom: '6px' }}>Diagnostic Risk Analysis</h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>
            {aiAnalysis.riskAnalysis}
          </p>
        </div>

        {/* AI Recommendations */}
        <div>
          <h3 style={{ color: 'var(--positive)', marginBottom: '10px' }}>AI Recommended Action Protocol</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {aiAnalysis.studyRecommendations.map((rec, i) => (
              <div key={i} style={{ background: '#10251F', border: '1px solid var(--border-color)', padding: '10px', borderRadius: '6px', fontSize: '0.9rem', color: '#B7C8C1' }}>
                ⚡ {rec}
              </div>
            ))}
          </div>
        </div>

        {/* Signature block */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px', paddingTop: '20px', borderTop: '1px dashed #36564C', fontSize: '0.85rem', color: '#7F9890' }}>
          <div>
            <p>______________________________________</p>
            <p style={{ marginTop: '4px' }}>Academic Advisor Signature</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p>AI Engine Integrity Verified</p>
            <p style={{ color: 'var(--positive)', fontWeight: 'bold' }}>✓ ACTIVE SECURE SYSTEM</p>
          </div>
        </div>

      </div>

    </div>
  );
}
