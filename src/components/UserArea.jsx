import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function UserArea() {
  const { 
    currentView, 
    setCurrentView, 
    activeTab,
    setActiveTab,
    user, 
    setUser, 
    isAdmin,
    courses, 
    enrollments, 
    assignments, 
    attendance, 
    exams, 
    aiAnalysis,
    submitAssignment,
    submitExamAttempt
  } = useApp();

  // Login inputs
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('student'); 
  const [isRegister, setIsRegister] = useState(false);

  // Student interaction states
  const [assignmentSubmissionId, setAssignmentSubmissionId] = useState(1);
  const [submissionText, setSubmissionText] = useState('');
  const [examInputScore, setExamInputScore] = useState(85);

  // Handle Login submission
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setUser({
      id: `usr-${Date.now()}`,
      name: name || (role === 'student' ? 'Manoj' : 'Dr. Sarah Connor'),
      email,
      role
    });
    setCurrentView('dashboard');
    setActiveTab('dashboard');
  };

  // Auth / Login view
  if (currentView === 'login') {
    return (
      <div className="animate-fade-in" style={{ maxWidth: '420px', margin: '60px auto' }}>
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px', background: '#FFFFFF', border: '1px solid #DCE7F0' }}>
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: '1.8rem', color: 'var(--primary)' }}>{isRegister ? 'Register' : 'Sign In'}</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Enter credentials to access EduAI dashboard</p>
          </div>

          <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {isRegister && (
              <div>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Name</label>
                <input type="text" className="glass-input" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
            )}
            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Email</label>
              <input type="email" className="glass-input" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)} className="glass-input" style={{ background: '#FFFFFF' }}>
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>Authenticate</button>
          </form>

          <hr style={{ borderColor: 'var(--border-color)' }} />
          <button onClick={() => setIsRegister(!isRegister)} className="btn btn-secondary" style={{ fontSize: '0.85rem' }}>
            {isRegister ? 'Switch to Sign In' : 'Create an Account'}
          </button>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const enrolledCourses = courses.filter(c => enrollments.includes(c.id));
  const pendingCount = assignments.filter(a => a.status === 'Pending').length;
  
  // Attendance calculations
  const totalDays = attendance.length;
  const presentDays = attendance.filter(a => a.status === 'Present').length;
  const attendanceRate = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 100;

  // TEACHER DASHBOARD EXPERIENCE
  if (user.role === 'teacher') {
    return (
      <div className="dashboard-container animate-fade-in" style={{ background: 'var(--bg-dashboard)', padding: '24px', borderRadius: '16px' }}>
        {/* Sidebar Nav */}
        <aside className="sidebar-nav">
          <div className="sidebar-item active">🏫 Understand classroom</div>
          <div className="sidebar-item" onClick={() => setCurrentView('performance-summary')}>📊 Analytics Reports</div>
          <div className="sidebar-item" onClick={() => { setUser(null); setCurrentView('home'); }}>🚪 Log Out</div>
        </aside>

        {/* Dashboard Main Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          <div>
            <span className="badge badge-primary">Instructor Workspace</span>
            <h1 style={{ marginTop: '8px' }}>Understand your classroom</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Evaluate class metrics and academic trends.</p>
          </div>

          <div className="grid-cols-4">
            <div className="glass-card" style={{ background: '#FFFFFF', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Students</p>
              <h2 style={{ fontSize: '2rem', marginTop: '6px' }}>248</h2>
            </div>
            <div className="glass-card" style={{ background: '#FFFFFF', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Average Performance</p>
              <h2 style={{ fontSize: '2rem', marginTop: '6px' }}>82%</h2>
            </div>
            <div className="glass-card" style={{ background: '#FFFFFF', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Attendance Rate</p>
              <h2 style={{ fontSize: '2rem', marginTop: '6px' }}>91%</h2>
            </div>
            <div className="glass-card" style={{ background: '#FFFFFF', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>At Risk</p>
              <h2 style={{ fontSize: '2rem', marginTop: '6px', color: 'var(--danger)' }}>17</h2>
            </div>
          </div>

          <div className="grid-cols-2">
            {/* AI insights */}
            <div className="glass-card" style={{ background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h2>AI Class Insights</h2>
              <div style={{ background: 'rgba(217, 92, 92, 0.05)', borderLeft: '4px solid var(--danger)', padding: '14px', borderRadius: '8px' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>17 students are showing declining performance metrics.</p>
              </div>
              <div style={{ background: 'rgba(230, 162, 60, 0.05)', borderLeft: '4px solid var(--warning)', padding: '14px', borderRadius: '8px' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>8 students require additional support in Statistics.</p>
              </div>
              <div style={{ background: 'rgba(46, 155, 114, 0.05)', borderLeft: '4px solid var(--positive)', padding: '14px', borderRadius: '8px' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>Class engagement increased 14% this month.</p>
              </div>
            </div>

            {/* Students list mock */}
            <div className="glass-card" style={{ background: '#FFFFFF' }}>
              <h2>Evaluations Portal</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '12px' }}>
                Submissions awaiting faculty review.
              </p>
              <div className="data-table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Assignment Unit</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assignments.map(a => (
                      <tr key={a.id}>
                        <td>Alice Smith</td>
                        <td>{a.title}</td>
                        <td>
                          <button onClick={() => alert('Grade applied!')} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                            Apply Grade
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ADMIN DASHBOARD EXPERIENCE (enterprise corporate command center layout)
  if (user.role === 'admin' || isAdmin) {
    return (
      <div className="dashboard-container animate-fade-in" style={{ background: 'var(--bg-dashboard)', padding: '24px', borderRadius: '16px' }}>
        <aside className="sidebar-nav">
          <div className="sidebar-item active">⚙️ AI Command Center</div>
          <div className="sidebar-item" onClick={() => setCurrentView('performance-summary')}>📊 Analytics Reports</div>
          <div className="sidebar-item" onClick={() => { setIsAdmin(false); setUser(null); setCurrentView('home'); }}>🚪 Exit Admin</div>
        </aside>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          <div>
            <span className="badge badge-danger">Enterprise Admin</span>
            <h1 style={{ marginTop: '8px', color: 'var(--primary)' }}>See the entire academic ecosystem</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Institutional operational metrics governed by EduAI.</p>
          </div>

          <div className="grid-cols-4">
            <div className="glass-card" style={{ background: '#FFFFFF', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Students</p>
              <h2 style={{ fontSize: '2rem', marginTop: '6px' }}>12,840</h2>
            </div>
            <div className="glass-card" style={{ background: '#FFFFFF', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Teachers</p>
              <h2 style={{ fontSize: '2rem', marginTop: '6px' }}>486</h2>
            </div>
            <div className="glass-card" style={{ background: '#FFFFFF', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Courses</p>
              <h2 style={{ fontSize: '2rem', marginTop: '6px' }}>742</h2>
            </div>
            <div className="glass-card" style={{ background: '#FFFFFF', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>At-Risk Students</p>
              <h2 style={{ fontSize: '2rem', marginTop: '6px', color: 'var(--danger)' }}>384</h2>
            </div>
          </div>

          <div className="glass-card" style={{ background: '#FFFFFF' }}>
            <h2>AI Monitoring Logs</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '14px' }}>
              System diagnostics report stable operations. Learning engagement metrics represent a +12% uptick cohort-wide.
            </p>
            <div style={{ background: 'rgba(23, 59, 108, 0.02)', height: '140px', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'flex-end', padding: '16px', gap: '20px', justifyContent: 'space-around' }}>
              <div style={{ width: '40px', height: '60%', background: 'var(--secondary)', borderRadius: '4px' }} />
              <div style={{ width: '40px', height: '78%', background: 'var(--secondary)', borderRadius: '4px' }} />
              <div style={{ width: '40px', height: '85%', background: 'var(--primary)', borderRadius: '4px' }} />
              <div style={{ width: '40px', height: '94%', background: 'var(--accent)', borderRadius: '4px' }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // STUDENT EXPERIENCE (Bright Dashboard)
  const renderStudentSidebarTab = () => {
    switch (activeTab) {
      case 'Attendance':
        return (
          <div className="grid-cols-2">
            <div className="glass-card" style={{ background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
              <h2>Attendance</h2>
              
              {/* Circular Dial */}
              <svg width="200" height="200" style={{ marginTop: '16px' }}>
                <circle cx="100" cy="100" r="80" stroke="#EEF5FA" strokeWidth="12" fill="transparent" />
                <circle 
                  cx="100" 
                  cy="100" 
                  r="80" 
                  stroke="var(--secondary)" 
                  strokeWidth="12" 
                  fill="transparent" 
                  strokeDasharray="502"
                  strokeDashoffset={502 - (502 * attendanceRate) / 100}
                  className="progress-ring-circle"
                />
                <text x="100" y="105" textAnchor="middle" fill="var(--primary)" fontSize="2rem" fontWeight="bold">
                  {attendanceRate}%
                </text>
                <text x="100" y="125" textAnchor="middle" fill="var(--text-secondary)" fontSize="0.75rem">
                  ATTENDANCE
                </text>
              </svg>

              <div style={{ display: 'flex', gap: '16px', marginTop: '10px' }}>
                <p>Present: <strong>82</strong></p>
                <p>Absent: <strong>5</strong></p>
                <p>Leave: <strong>3</strong></p>
              </div>
            </div>

            <div className="glass-card" style={{ background: '#FFFFFF' }}>
              <h2>Minimal Calendar</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', textAlign: 'center', marginTop: '16px' }}>
                {['M','T','W','T','F','S','S'].map((d, i) => <div key={i} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{d}</div>)}
                {Array.from({ length: 14 }).map((_, idx) => (
                  <div key={idx} style={{ 
                    background: idx === 6 ? 'rgba(217,92,92,0.1)' : 'rgba(46,155,114,0.1)',
                    color: idx === 6 ? 'var(--danger)' : 'var(--positive)',
                    padding: '8px 0',
                    borderRadius: '6px',
                    fontSize: '0.85rem',
                    fontWeight: 'bold'
                  }}>
                    {idx + 1}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'Assignments':
        return (
          <div className="glass-card" style={{ background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2>Assignments Timeline</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ borderLeft: '3px solid var(--secondary)', paddingLeft: '16px', position: 'relative' }}>
                <span className="badge badge-primary" style={{ position: 'absolute', left: '-10px', top: '0' }}>●</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>TODAY</span>
                <h4>Machine Learning - Neural Networks Assignment</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Due in 4 hours</p>
                <span className="badge badge-success" style={{ marginTop: '6px' }}>AI REVIEW READY</span>
              </div>

              <div style={{ borderLeft: '3px solid var(--warning)', paddingLeft: '16px', position: 'relative' }}>
                <span className="badge badge-warning" style={{ position: 'absolute', left: '-10px', top: '0' }}>●</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>TOMORROW</span>
                <h4>Statistics - Probability Analysis</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Due tomorrow</p>
              </div>

              <div style={{ borderLeft: '3px solid var(--danger)', paddingLeft: '16px', position: 'relative' }}>
                <span className="badge badge-danger" style={{ position: 'absolute', left: '-10px', top: '0' }}>●</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>OVERDUE</span>
                <h4>Data Structures - Tree Algorithms</h4>
              </div>
            </div>

            <hr style={{ borderColor: 'var(--border-color)' }} />
            
            <div>
              <textarea 
                className="glass-input" 
                rows="3" 
                value={submissionText} 
                onChange={(e) => setSubmissionText(e.target.value)} 
                placeholder="Paste code to submit..."
              />
              <button 
                onClick={() => {
                  submitAssignment(assignmentSubmissionId, submissionText);
                  setSubmissionText('');
                  alert('Submission uploaded!');
                }} 
                className="btn btn-primary" 
                style={{ marginTop: '10px' }}
              >
                Submit Assignment
              </button>
            </div>
          </div>
        );

      case 'Exams':
        return (
          <div className="glass-card" style={{ background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>ACADEMIC SCORE</span>
                <h1 style={{ fontSize: '3rem', color: 'var(--primary)' }}>A−</h1>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Overall index: <span style={{ color: 'var(--secondary)' }}>{aiAnalysis.performanceScore}%</span></p>
              </div>
              <button onClick={() => { submitExamAttempt(1, 95); alert('Midterm simulated score uploaded!'); }} className="btn btn-primary">Take Exam</button>
            </div>

            <hr style={{ borderColor: 'var(--border-color)' }} />

            <div>
              <h3>Performance Trend</h3>
              <div style={{ background: '#FFFFFF', border: '1px solid var(--border-color)', height: '160px', borderRadius: '12px', marginTop: '12px', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', height: '100px' }}>
                  <div style={{ width: '8px', height: '64%', background: 'var(--secondary)', borderRadius: '4px' }} />
                  <div style={{ width: '8px', height: '70%', background: 'var(--secondary)', borderRadius: '4px' }} />
                  <div style={{ width: '8px', height: '78%', background: 'var(--accent)', borderRadius: '4px' }} />
                  <div style={{ width: '8px', height: '82%', background: 'var(--cyan)', borderRadius: '4px' }} />
                  <div style={{ width: '8px', height: '87%', background: 'var(--positive)', borderRadius: '4px' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span>
                </div>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--positive)', marginTop: '12px' }}>
                💡 <strong>AI Annotation:</strong> Performance increased 12% after consistent study activity.
              </p>
            </div>
          </div>
        );

      case 'AI Recommendations':
        return (
          <div className="glass-card" style={{ background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <span className="badge badge-secondary">Dynamic study track</span>
              <h1 style={{ fontSize: '2rem', marginTop: '6px' }}>Your next best move.</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>These topics are prioritized because they have the highest impact on your current performance.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ borderLeft: '2px solid var(--primary)', paddingLeft: '16px' }}>
                <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>TODAY</span>
                <p>09:00 - Statistics (Probability Analysis) • 35 min</p>
              </div>
              <div style={{ borderLeft: '2px solid var(--secondary)', paddingLeft: '16px' }}>
                <span style={{ fontWeight: 'bold', color: 'var(--secondary)' }}>TOMORROW</span>
                <p>11:30 - Data Structures (Trees traversal) • 45 min</p>
              </div>
              <div style={{ borderLeft: '2px solid var(--accent)', paddingLeft: '16px' }}>
                <span style={{ fontWeight: 'bold', color: 'var(--accent)' }}>WEDNESDAY</span>
                <p>18:00 - Machine Learning (Regression math) • 40 min</p>
              </div>
            </div>
          </div>
        );

      case 'My Profile':
        return (
          <div className="glass-card" style={{ background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2>Academic Identity</h2>
            <p><strong>Username:</strong> Manoj</p>
            <p><strong>Access level:</strong> Enrolled student</p>
            <p><strong>System ID:</strong> std-29302</p>
          </div>
        );

      case 'My Courses':
        return (
          <div className="glass-card" style={{ background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2>Enrolled Modules</h2>
            {enrolledCourses.map(c => (
              <div key={c.id} style={{ background: '#FFFFFF', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4>{c.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{c.schedule}</p>
                </div>
                <span className="badge badge-primary">Active</span>
              </div>
            ))}
          </div>
        );

      case 'Settings':
        return (
          <div className="glass-card" style={{ background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h2>Settings</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Preferences panel</p>
          </div>
        );

      // Default: dashboard summary
      default:
        return (
          <>
            <div className="grid-cols-4">
              <div className="glass-card" style={{ background: '#FFFFFF' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Learning Momentum</span>
                <h2 style={{ color: 'var(--secondary)' }}>+14%</h2>
              </div>
              <div className="glass-card" style={{ background: '#FFFFFF' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Academic Score</span>
                <h2>{aiAnalysis.performanceScore}%</h2>
              </div>
              <div className="glass-card" style={{ background: '#FFFFFF' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Attendance Rate</span>
                <h2 style={{ color: 'var(--primary)' }}>94%</h2>
              </div>
              <div className="glass-card" style={{ background: '#FFFFFF' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Current Focus</span>
                <h2 style={{ color: 'var(--accent)' }}>Statistics</h2>
              </div>
            </div>

            {/* Performance Pulse graph visualization */}
            <div className="glass-card" style={{ marginTop: '24px', background: '#FFFFFF' }}>
              <h2>Your learning pulse</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '14px' }}>Real-time activity points track.</p>
              
              <div style={{ background: 'rgba(23, 59, 108, 0.01)', border: '1px solid var(--border-color)', height: '140px', borderRadius: '12px', position: 'relative', overflow: 'hidden' }}>
                <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
                  <path d="M 0,90 Q 150,20 300,100 T 600,40 T 900,110 T 1200,50 L 1200,140 L 0,140 Z" fill="rgba(37, 99, 166, 0.05)" stroke="var(--secondary)" strokeWidth="3" />
                </svg>
              </div>
            </div>

            {/* Asymmetric Personal Intelligence Box */}
            <div className="grid-cols-2" style={{ marginTop: '24px' }}>
              <div className="glass-card" style={{ background: '#FFFFFF' }}>
                <h2>Built around you</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
                  <p><strong>Strong Areas:</strong> Machine Learning (92%), Python (89%)</p>
                  <p><strong>Needs Attention:</strong> Statistics (64%), Data Structures (71%)</p>
                </div>
              </div>

              <div className="glass-card" style={{ background: '#FFFFFF', borderLeft: '4px solid var(--secondary)' }}>
                <h2>AI Diagnostic Feed</h2>
                <p style={{ marginTop: '10px', fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                  "Your strongest performance occurs when you study in the morning. Your Statistics performance has declined <span style={{ color: 'var(--secondary)' }}>8%</span> over the last three weeks."
                </p>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="dashboard-container animate-fade-in" style={{ background: 'var(--bg-dashboard)', padding: '24px', borderRadius: '16px' }}>
      
      {/* Sidebar Nav */}
      <aside className="sidebar-nav">
        <div className={`sidebar-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
          📁 Dashboard Overview
        </div>
        <div className={`sidebar-item ${activeTab === 'My Profile' ? 'active' : ''}`} onClick={() => setActiveTab('My Profile')}>
          👤 My Profile
        </div>
        <div className={`sidebar-item ${activeTab === 'My Courses' ? 'active' : ''}`} onClick={() => setActiveTab('My Courses')}>
          📚 My Courses
        </div>
        <div className={`sidebar-item ${activeTab === 'Assignments' ? 'active' : ''}`} onClick={() => setActiveTab('Assignments')}>
          📝 Assignments
        </div>
        <div className={`sidebar-item ${activeTab === 'Attendance' ? 'active' : ''}`} onClick={() => setActiveTab('Attendance')}>
          📅 Attendance
        </div>
        <div className={`sidebar-item ${activeTab === 'Exams' ? 'active' : ''}`} onClick={() => setActiveTab('Exams')}>
          🎓 Exams & Grades
        </div>
        <div className={`sidebar-item ${activeTab === 'AI Recommendations' ? 'active' : ''}`} onClick={() => setActiveTab('AI Recommendations')}>
          ✨ AI Recommendations
        </div>
        <div className="sidebar-item" onClick={() => setCurrentView('performance-summary')}>
          📊 Reports
        </div>
        <div className={`sidebar-item ${activeTab === 'Settings' ? 'active' : ''}`} onClick={() => setActiveTab('Settings')}>
          ⚙️ Settings
        </div>
      </aside>

      {/* Student panel */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <span className="badge badge-primary">Student Center</span>
          <h1 style={{ marginTop: '8px' }}>Good evening, Manoj.</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Let's make today count.</p>
        </div>

        {renderStudentSidebarTab()}
      </div>

    </div>
  );
}
