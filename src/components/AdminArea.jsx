import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function AdminArea() {
  const {
    currentView,
    setCurrentView,
    isAdmin,
    setIsAdmin,
    studentsList,
    teachers,
    courses,
    assignments,
    exams,
    addCourse,
    deleteCourse,
    addStudent,
    deleteStudent,
    addTeacher,
    deleteTeacher
  } = useApp();

  // Admin access inputs
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Form states for creating resources
  const [courseTitle, setCourseTitle] = useState('');
  const [courseCategory, setCourseCategory] = useState('Computer Science');
  const [courseSchedule, setCourseSchedule] = useState('');
  const [courseDesc, setCourseDesc] = useState('');

  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');

  const [teacherName, setTeacherName] = useState('');
  const [teacherSubject, setTeacherSubject] = useState('');

  // Handle Admin Login Action
  const handleAdminAuth = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin') {
      setIsAdmin(true);
      setCurrentView('admin-dashboard');
    } else {
      alert('Invalid admin credentials. (Hint: admin / admin)');
    }
  };

  // Render Admin Login
  if (currentView === 'admin-login') {
    return (
      <div className="animate-fade-in" style={{ maxWidth: '400px', margin: '80px auto' }}>
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ textAlign: 'center' }}>
            <h1 className="gradient-text-primary" style={{ fontSize: '2rem' }}>Admin Access</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Secure configuration credentials required</p>
          </div>
          <form onSubmit={handleAdminAuth} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem' }}>Username</label>
              <input 
                type="text" 
                className="glass-input" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                placeholder="admin"
                required 
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem' }}>Password</label>
              <input 
                type="password" 
                className="glass-input" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="••••••••"
                required 
              />
            </div>
            <button type="submit" className="btn btn-primary">Authenticate</button>
          </form>
        </div>
      </div>
    );
  }

  // Render Admin Dashboard
  if (currentView === 'admin-dashboard') {
    if (!isAdmin) {
      return (
        <div className="animate-fade-in" style={{ textAlign: 'center', padding: '40px' }}>
          <h2>Access Restricted</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
            Please log in as an administrator first.
          </p>
          <button onClick={() => setCurrentView('admin-login')} className="btn btn-primary">Admin Access Login</button>
        </div>
      );
    }

    return (
      <div className="dashboard-container animate-fade-in">
        
        {/* Sidebar Nav */}
        <aside className="sidebar-nav">
          <div className="sidebar-item active">⚙️ Enterprise Admin</div>
          <div className="sidebar-item" onClick={() => setCurrentView('performance-summary')}>📊 Analytics Reports</div>
          <div className="sidebar-item" onClick={() => { setIsAdmin(false); setCurrentView('home'); }}>🚪 Exit Admin</div>
        </aside>

        {/* Dashboard Main Workspace */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          {/* Header bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div>
              <span className="badge badge-danger">ADMIN MODE</span>
              <h1 style={{ marginTop: '8px' }}>Administrative Dashboard</h1>
            </div>
          </div>

          {/* AI Monitoring Summary */}
          <div className="glass-card" style={{ background: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
            <h2>AI Insights & Monitoring Panel</h2>
            <div className="grid-cols-3" style={{ gap: '16px', marginTop: '14px' }}>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <h4>Total Class Health</h4>
                <p style={{ fontSize: '1.2rem', color: 'var(--accent)', fontWeight: 'bold' }}>Optimal (94%)</p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <h4>Detected Risks</h4>
                <p style={{ fontSize: '1.2rem', color: 'var(--warning)', fontWeight: 'bold' }}>0 Severe Risks</p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <h4>AI Recommendations Pushed</h4>
                <p style={{ fontSize: '1.2rem', color: 'var(--primary)', fontWeight: 'bold' }}>12 Actionable Items</p>
              </div>
            </div>
          </div>

          {/* Management CRUD Modules */}
          <div className="grid-cols-2">
            
            {/* Manage Courses */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h2>Manage Courses & Classes</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                addCourse({ title: courseTitle, category: courseCategory, schedule: courseSchedule, description: courseDesc, syllabus: ['Overview'] });
                setCourseTitle(''); setCourseSchedule(''); setCourseDesc('');
              }} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input type="text" className="glass-input" placeholder="Course Title" value={courseTitle} onChange={(e) => setCourseTitle(e.target.value)} required />
                <select className="glass-input" style={{ background: 'var(--bg-surface-solid)' }} value={courseCategory} onChange={(e) => setCourseCategory(e.target.value)}>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Mathematics">Mathematics</option>
                </select>
                <input type="text" className="glass-input" placeholder="Schedule (e.g. Mon 9 AM)" value={courseSchedule} onChange={(e) => setCourseSchedule(e.target.value)} required />
                <input type="text" className="glass-input" placeholder="Description" value={courseDesc} onChange={(e) => setCourseDesc(e.target.value)} required />
                <button type="submit" className="btn btn-primary">Add Course</button>
              </form>

              <div className="data-table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map(c => (
                      <tr key={c.id}>
                        <td>{c.title}</td>
                        <td>{c.category}</td>
                        <td>
                          <button onClick={() => deleteCourse(c.id)} className="btn btn-danger" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Manage Students */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h2>Manage Students</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                addStudent({ name: studentName, email: studentEmail });
                setStudentName(''); setStudentEmail('');
              }} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input type="text" className="glass-input" placeholder="Student Name" value={studentName} onChange={(e) => setStudentName(e.target.value)} required />
                <input type="email" className="glass-input" placeholder="Student Email" value={studentEmail} onChange={(e) => setStudentEmail(e.target.value)} required />
                <button type="submit" className="btn btn-primary">Add Student</button>
              </form>

              <div className="data-table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {studentsList.map(s => (
                      <tr key={s.id}>
                        <td>{s.name}</td>
                        <td>{s.email}</td>
                        <td>
                          <button onClick={() => deleteStudent(s.id)} className="btn btn-danger" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Manage Teachers */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h2>Manage Teachers</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                addTeacher({ name: teacherName, subject: teacherSubject });
                setTeacherName(''); setTeacherSubject('');
              }} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input type="text" className="glass-input" placeholder="Teacher Name" value={teacherName} onChange={(e) => setTeacherName(e.target.value)} required />
                <input type="text" className="glass-input" placeholder="Subject specialty" value={teacherSubject} onChange={(e) => setTeacherSubject(e.target.value)} required />
                <button type="submit" className="btn btn-primary">Add Teacher</button>
              </form>

              <div className="data-table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Specialty</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teachers.map(t => (
                      <tr key={t.id}>
                        <td>{t.name}</td>
                        <td>{t.subject}</td>
                        <td>
                          <button onClick={() => deleteTeacher(t.id)} className="btn btn-danger" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* System analytics summary */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h2>System Reports & Logs</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <h4>Registered Course Offerings</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    Active catalog units: {courses.length} courses
                  </p>
                </div>
                <hr style={{ borderColor: 'var(--border-color)' }} />
                <div>
                  <h4>Administrative Operations Log</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    Audited exams and assignments logs: {exams.length + assignments.length} entries
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    );
  }

  return null;
}
