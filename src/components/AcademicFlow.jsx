import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function AcademicFlow() {
  const { 
    currentView, 
    setCurrentView, 
    user, 
    courses, 
    enrollments, 
    attendance, 
    markAttendance,
    assignments, 
    submitAssignment,
    exams, 
    submitExamAttempt,
    aiAnalysis,
    triggerAiRecalculation
  } = useApp();

  const [activeCourseId, setActiveCourseId] = useState(enrollments[0] || 'cs101');
  const [examInputScore, setExamInputScore] = useState(85);

  if (!user) {
    return (
      <div className="animate-fade-in" style={{ textAlign: 'center', padding: '40px' }}>
        <h2>Access Restricted</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
          Please log in first to access the Academic Flow interface.
        </p>
        <button onClick={() => setCurrentView('login')} className="btn btn-primary">Log In</button>
      </div>
    );
  }

  // Find course details
  const activeCourse = courses.find(c => c.id === activeCourseId) || courses[0];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Dynamic Header & Tab switching */}
      <div className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span className="badge badge-primary">Academic Flow Context</span>
          <h1 style={{ marginTop: '8px' }}>Course Navigation: {activeCourse.title}</h1>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <select 
            value={activeCourseId} 
            onChange={(e) => setActiveCourseId(e.target.value)}
            className="glass-input"
            style={{ width: '220px', background: '#0a0f1d' }}
          >
            {courses.filter(c => enrollments.includes(c.id)).map(c => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
          <button onClick={() => setCurrentView('attendance')} className={`btn ${currentView === 'attendance' ? 'btn-primary' : 'btn-secondary'}`}>
            Attendance
          </button>
          <button onClick={() => setCurrentView('assignments')} className={`btn ${currentView === 'assignments' ? 'btn-primary' : 'btn-secondary'}`}>
            Assignments
          </button>
          <button onClick={() => setCurrentView('exams')} className={`btn ${currentView === 'exams' ? 'btn-primary' : 'btn-secondary'}`}>
            Exams & Grades
          </button>
          <button onClick={() => setCurrentView('ai-engine')} className={`btn ${currentView === 'ai-engine' ? 'btn-primary' : 'btn-secondary'}`}>
            AI Engine
          </button>
          <button onClick={() => setCurrentView('reports')} className={`btn ${currentView === 'reports' ? 'btn-primary' : 'btn-secondary'}`}>
            Reports & Insights
          </button>
        </div>
      </div>

      {/* View 1: Attendance */}
      {currentView === 'attendance' && (
        <div className="grid-cols-2">
          {/* Action to Mark Attendance */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2>Mark Attendance</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Confirm your system presence for today's session of {activeCourse.title}.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => markAttendance(activeCourse.id, 'Present')} className="btn btn-accent" style={{ flex: '1' }}>
                Mark Present
              </button>
              <button onClick={() => markAttendance(activeCourse.id, 'Absent')} className="btn btn-danger" style={{ flex: '1' }}>
                Mark Absent
              </button>
            </div>
            <hr style={{ borderColor: 'var(--border-color)' }} />
            <h3>Attendance Summary</h3>
            <div style={{ display: 'flex', gap: '20px', fontSize: '1rem' }}>
              <p>🟢 <strong>Total Present:</strong> {attendance.filter(a => a.courseId === activeCourse.id && a.status === 'Present').length}</p>
              <p>🔴 <strong>Total Absent:</strong> {attendance.filter(a => a.courseId === activeCourse.id && a.status === 'Absent').length}</p>
            </div>
          </div>

          {/* View Attendance Log */}
          <div className="glass-card">
            <h2>View Attendance Log</h2>
            <div className="data-table-container" style={{ marginTop: '16px' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Course Code</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {attendance.filter(a => a.courseId === activeCourse.id).map((a, i) => (
                    <tr key={i}>
                      <td>{a.date}</td>
                      <td>{a.courseId.toUpperCase()}</td>
                      <td>
                        <span className={`badge ${a.status === 'Present' ? 'badge-success' : 'badge-danger'}`}>
                          {a.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* View 2: Assignments */}
      {currentView === 'assignments' && (
        <div className="grid-cols-2">
          {/* Assignments List */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2>Create & View Assignments</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {assignments.filter(a => a.courseId === activeCourse.id).map(ass => (
                <div key={ass.id} style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3>{ass.title}</h3>
                    <span className={`badge ${ass.status === 'Submitted' ? 'badge-success' : 'badge-warning'}`}>
                      {ass.status}
                    </span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '6px' }}>
                    Due Date: {ass.dueDate}
                  </p>
                  {ass.grade && (
                    <p style={{ marginTop: '8px', color: 'var(--accent)' }}>
                      <strong>Assigned Grade:</strong> {ass.grade} / 100
                    </p>
                  )}
                  {ass.status === 'Pending' && (
                    <button 
                      onClick={() => submitAssignment(ass.id, 'Demo code submission content')}
                      className="btn btn-primary"
                      style={{ marginTop: '12px', fontSize: '0.85rem' }}
                    >
                      Submit Assignment
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* AI Feedback Panel */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2>AI Feedback</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Diagnostic insights generated instantaneously upon assignment submission.
            </p>
            {assignments.some(a => a.courseId === activeCourse.id && a.feedback) ? (
              assignments.filter(a => a.courseId === activeCourse.id && a.feedback).map(ass => (
                <div key={ass.id} style={{ background: 'rgba(79, 70, 229, 0.05)', border: '1px solid rgba(79, 70, 229, 0.2)', padding: '16px', borderRadius: '8px' }}>
                  <h4>Feedback for: {ass.title}</h4>
                  <p style={{ marginTop: '8px', fontStyle: 'italic', color: 'var(--text-primary)' }}>
                    "{ass.feedback}"
                  </p>
                </div>
              ))
            ) : (
              <p style={{ color: 'var(--text-muted)' }}>No AI feedback available yet. Submit pending assignments first.</p>
            )}
          </div>
        </div>
      )}

      {/* View 3: Exams & Grades */}
      {currentView === 'exams' && (
        <div className="grid-cols-2">
          {/* Take Exams & Grades list */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2>Take Exams</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Simulate taking a midterm diagnostic test to assess machine learning skills.
            </p>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <input 
                type="number" 
                className="glass-input" 
                value={examInputScore} 
                onChange={(e) => setExamInputScore(Number(e.target.value))} 
                min="0" 
                max="100" 
                style={{ width: '100px' }}
              />
              <button 
                onClick={() => { submitExamAttempt(1, examInputScore); alert('Exam submitted successfully!'); }} 
                className="btn btn-primary"
              >
                Submit Mock Exam Score
              </button>
            </div>

            <hr style={{ borderColor: 'var(--border-color)' }} />

            <h2>View Grades & Grade History</h2>
            <div className="data-table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Exam / Work Unit</th>
                    <th>Date</th>
                    <th>Grade achieved</th>
                  </tr>
                </thead>
                <tbody>
                  {exams.filter(e => e.courseId === activeCourse.id).map(exam => (
                    <tr key={exam.id}>
                      <td>{exam.title}</td>
                      <td>{exam.date}</td>
                      <td>
                        <strong style={{ color: 'var(--accent)' }}>{exam.grade}</strong> / {exam.maxGrade}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Exam Analysis */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2>Exam Analysis</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Detailed breakdown of key areas from your latest exam results.
            </p>
            {exams.filter(e => e.courseId === activeCourse.id).map(exam => (
              <div key={exam.id} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', padding: '16px', borderRadius: '8px' }}>
                <h4>{exam.title} Analysis</h4>
                <p style={{ marginTop: '8px', color: 'var(--text-secondary)' }}>{exam.analysis}</p>
                <div style={{ marginTop: '12px', background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239,68,68,0.2)', padding: '10px', borderRadius: '6px' }}>
                  <p style={{ color: 'var(--danger)' }}><strong>Detected Weak Point:</strong> Programming Implementation structures.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* View 4: AI Engine */}
      {currentView === 'ai-engine' && (
        <div className="grid-cols-2">
          {/* Performance Analysis & Brain Detection */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2>Performance Analysis</h2>
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <h4>Academic Diagnostic Score</h4>
              <h1 style={{ fontSize: '3rem', color: 'var(--secondary)' }}>{aiAnalysis.performanceScore}%</h1>
            </div>

            <h2>AI Brain Student Detection</h2>
            <div style={{ background: 'rgba(79, 70, 229, 0.05)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(79,70,229,0.2)' }}>
              <p>🕵️‍♂️ <strong>Monitoring Status:</strong> {aiAnalysis.brainDetection}</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
                Tracks visual focusing metrics, submission cadence intervals, and keystroke diagnostic trends.
              </p>
            </div>
          </div>

          {/* Weak Subject Identification & Study Recommendations */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2>Weak Subject Identification</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {aiAnalysis.weakSubjects.map((sub, i) => (
                <span key={i} className="badge badge-danger" style={{ fontSize: '0.9rem' }}>⚠️ {sub}</span>
              ))}
            </div>

            <h2>Study Recommendations</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {aiAnalysis.studyRecommendations.map((rec, i) => (
                <div key={i} style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', borderLeft: '4px solid var(--primary)' }}>
                  {rec}
                </div>
              ))}
            </div>

            <button onClick={() => { triggerAiRecalculation(); alert('AI Engine analysis updated!'); }} className="btn btn-primary">
              Recalculate AI Diagnostic Data
            </button>
          </div>
        </div>
      )}

      {/* View 5: Reports & Insights */}
      {currentView === 'reports' && (
        <div className="grid-cols-2">
          {/* Performance reports */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2>Student Performance</h2>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Overall Average:</strong> {aiAnalysis.performanceScore}%</p>
            
            <hr style={{ borderColor: 'var(--border-color)' }} />
            
            <h2>Class Performance</h2>
            <p>📊 <strong>Cohort average:</strong> 82%</p>
            <p>🏆 <strong>Student Percentile rank:</strong> 85th percentile</p>
          </div>

          {/* Competency & AI Recommendations */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2>Competency Reports</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div>
                <p>Theoretical Knowledge: <strong>92% (High Mastery)</strong></p>
                <div style={{ background: '#0a0f1d', height: '6px', borderRadius: '3px' }}>
                  <div style={{ width: '92%', height: '100%', background: 'var(--accent)', borderRadius: '3px' }} />
                </div>
              </div>
              <div>
                <p>Coding Optimizations: <strong>65% (Needs Focus)</strong></p>
                <div style={{ background: '#0a0f1d', height: '6px', borderRadius: '3px' }}>
                  <div style={{ width: '65%', height: '100%', background: 'var(--danger)', borderRadius: '3px' }} />
                </div>
              </div>
            </div>

            <hr style={{ borderColor: 'var(--border-color)' }} />

            <h2>AI recommendations</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Improve competency thresholds by scheduling coding sandboxes and review sessions with course teachers.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
