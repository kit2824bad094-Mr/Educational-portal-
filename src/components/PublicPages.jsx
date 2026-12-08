import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function PublicPages() {
  const { 
    currentView, 
    setCurrentView, 
    courses, 
    teachers, 
    setSelectedCourseId,
    selectedCourseId,
    enrollCourse,
    categories
  } = useApp();

  // Courses page filters
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');

  // Contact form submission state
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Dynamic Floating Glass panels surrounding the central AI Orbit Visualization
  const renderDashboardPreview = () => (
    <div style={{ position: 'relative', width: '100%', height: '420px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      
      {/* Central Cyan Neural Glow Orb */}
      <div style={{
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(56, 189, 248, 0.25) 0%, rgba(37, 99, 166, 0.04) 70%)',
        filter: 'blur(20px)',
        position: 'absolute',
        animation: 'pulseOrb 4s infinite alternate'
      }} />

      {/* Floating Glass Panel 1 */}
      <div className="glass-card animate-fade-in" style={{
        position: 'absolute',
        top: '5%',
        left: '2%',
        width: '180px',
        background: 'rgba(255, 255, 255, 0.72)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(37,99,166,0.12)',
        padding: '16px',
        boxShadow: '0 20px 50px rgba(23,59,108,0.10)',
        animation: 'floatUp 6s infinite alternate'
      }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>PERFORMANCE</span>
        <h2 style={{ color: 'var(--primary)' }}>87%</h2>
        <p style={{ fontSize: '0.75rem', color: 'var(--cyan)' }}>AI CONFIDENCE: 92%</p>
      </div>

      {/* Floating Glass Panel 2 */}
      <div className="glass-card animate-fade-in" style={{
        position: 'absolute',
        bottom: '5%',
        right: '2%',
        width: '200px',
        background: 'rgba(255, 255, 255, 0.72)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(37,99,166,0.12)',
        padding: '16px',
        boxShadow: '0 20px 50px rgba(23,59,108,0.10)',
        animation: 'floatDown 6s infinite alternate'
      }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>MOMENTUM</span>
        <h2 style={{ color: 'var(--secondary)' }}>+14%</h2>
        <span className="badge badge-success">Statistics: Focus</span>
      </div>

      {/* Floating Glass Panel 3 */}
      <div className="glass-card animate-fade-in" style={{
        position: 'absolute',
        top: '50%',
        right: '8%',
        width: '140px',
        background: 'rgba(255, 255, 255, 0.72)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(37,99,166,0.12)',
        padding: '12px',
        boxShadow: '0 20px 50px rgba(23,59,108,0.10)'
      }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>ATTENDANCE</span>
        <h3>94%</h3>
      </div>
    </div>
  );

  // Render Details View
  if (currentView === 'course-details') {
    const course = courses.find(c => c.id === selectedCourseId) || courses[0];
    const teacher = teachers.find(t => t.id === course.teacherId) || teachers[0];

    return (
      <div className="animate-fade-in" style={{ maxWidth: '900px', margin: '0 auto' }}>
        <button onClick={() => setCurrentView('courses')} className="btn btn-secondary" style={{ marginBottom: '20px' }}>
          &larr; Back to Courses
        </button>

        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <span className="badge badge-primary">{course.category}</span>
            <h1 style={{ marginTop: '10px', fontSize: '2.5rem' }}>{course.title}</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginTop: '8px' }}>{course.description}</p>
          </div>

          <div className="grid-cols-2" style={{ gap: '20px' }}>
            <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <h3 style={{ color: 'var(--primary)', marginBottom: '8px', fontSize: '1.1rem' }}>Course Info</h3>
              <p><strong>Price:</strong> {course.price}</p>
              <p><strong>Difficulty:</strong> {course.difficulty}</p>
              <p><strong>Rating:</strong> ⭐ {course.rating} / 5.0</p>
            </div>

            <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <h3 style={{ color: 'var(--accent)', marginBottom: '8px', fontSize: '1.1rem' }}>Schedule</h3>
              <p>{course.schedule}</p>
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '12px', fontSize: '1.2rem' }}>Syllabus</h3>
            <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {course.syllabus.map((topic, i) => (
                <li key={i} style={{ color: 'var(--text-secondary)' }}>{topic}</li>
              ))}
            </ul>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
            <img src={teacher.image} alt={teacher.name} style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} />
            <div>
              <h4 style={{ color: 'var(--text-primary)' }}>{teacher.name}</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{teacher.subject} • ⭐ {teacher.rating} Rating</p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{teacher.bio}</p>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' }}>
            <button onClick={() => enrollCourse(course.id)} className="btn btn-primary" style={{ padding: '12px 28px', fontSize: '1rem' }}>
              Enroll Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render Contact Page
  if (currentView === 'contact') {
    return (
      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        <div>
          <h1 className="gradient-text-primary" style={{ fontSize: '2.5rem' }}>Contact Page</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Get in touch with support or read our frequently asked questions.</p>
        </div>

        <div className="grid-cols-2">
          {/* Contact Info & Form */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2>Contact Info</h2>
            <div>
              <p style={{ marginBottom: '8px' }}>📧 <strong>Support Email:</strong> support@ai-portal.edu</p>
              <p style={{ marginBottom: '8px' }}>📞 <strong>Phone:</strong> +1 (555) 902-1029</p>
              <p>📍 <strong>Campus Office:</strong> Tech Tower Room 402, AI Circle</p>
            </div>

            <hr style={{ borderColor: 'var(--border-color)' }} />

            <h2>Contact Form</h2>
            {contactSubmitted ? (
              <div style={{ padding: '20px', background: 'rgba(46,155,114,0.1)', borderRadius: '8px', border: '1px solid var(--primary)', color: 'var(--positive)' }}>
                Message submitted successfully! Our support agents will reply shortly.
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setContactSubmitted(true); }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem' }}>Your Name</label>
                  <input type="text" className="glass-input" required />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem' }}>Your Email</label>
                  <input type="email" className="glass-input" required />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem' }}>Message</label>
                  <textarea rows="4" className="glass-input" required></textarea>
                </div>
                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            )}
          </div>

          {/* FAQ & Support */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2>FAQ</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <h4 style={{ color: 'var(--primary)' }}>How does the AI Engine analyze my performance?</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  The portal compiles your assignment submission grades and midterms, feeding the real-time scores into an analytics model that determines focus level and weak subjects automatically.
                </p>
              </div>
              <div>
                <h4 style={{ color: 'var(--primary)' }}>Who can mark student attendance?</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Students can log attendance in the Academic Flow area daily. Teachers and Admins have control tables to monitor student attendance ratios.
                </p>
              </div>
            </div>

            <hr style={{ borderColor: 'var(--border-color)' }} />

            <h2>Support Ticket Escalation</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Our support desk is online 24/7. Need immediate server access restoration or role re-assignment? Speak directly with system administrators using our real-time ticket escalation.
            </p>
            <button onClick={() => alert('Launching Live Chat Support Module...')} className="btn btn-secondary">
              Launch Live Chat
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render Courses Listings Page
  if (currentView === 'courses') {
    const filteredCourses = courses.filter(c => {
      const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase());
      const matchesCat = activeCategory === 'All' || c.category === activeCategory;
      const matchesDiff = difficultyFilter === 'All' || c.difficulty === difficultyFilter;
      return matchesSearch && matchesCat && matchesDiff;
    });

    return (
      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        <div>
          <h1 className="gradient-text-primary" style={{ fontSize: '2.5rem' }}>Explore knowledge without limits</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Carefully designed courses governed by real-time neural diagnostics.</p>
        </div>

        {/* Search & Filter bar */}
        <div className="glass-card" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: '1', minWidth: '250px' }}>
            <input 
              type="text" 
              placeholder="Search Courses..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="glass-input"
            />
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <select 
              value={activeCategory} 
              onChange={(e) => setActiveCategory(e.target.value)}
              className="glass-input"
              style={{ width: '180px', background: 'var(--bg-secondary)' }}
            >
              <option value="All">All Categories</option>
              {categories.map((cat, i) => (
                <option key={i} value={cat}>{cat}</option>
              ))}
            </select>

            <select 
              value={difficultyFilter} 
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="glass-input"
              style={{ width: '180px', background: 'var(--bg-secondary)' }}
            >
              <option value="All">All Difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Course Listings Grid (Visual Panels) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {filteredCourses.map(course => (
            <div key={course.id} className="visual-tile" style={{ display: 'flex', gap: '30px', padding: '30px', alignItems: 'center', flexWrap: 'wrap' }}>
              <img 
                src={course.image} 
                alt={course.title} 
                style={{ width: '260px', height: '180px', objectFit: 'cover', borderRadius: '12px' }}
              />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge badge-primary">{course.category}</span>
                  <span className="badge badge-secondary">{course.difficulty}</span>
                </div>
                <h3 style={{ fontSize: '1.6rem' }}>{course.title}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{course.description}</p>
                <div style={{ display: 'flex', gap: '20px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <span>Instructor: Dr. Sarah</span>
                  <span>Duration: 42 lessons</span>
                  <span>Progress: 72%</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-end', justifyContent: 'center' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--secondary)' }}>{course.price}</span>
                <button 
                  onClick={() => { setSelectedCourseId(course.id); setCurrentView('course-details'); }} 
                  className="btn btn-primary"
                >
                  Continue Learning &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // DEFAULT: PREMIUM LANDING HERO VIEW
  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
      
      {/* 2. Premium Hero Section */}
      <div className="grid-cols-2" style={{ alignItems: 'center', gap: '40px', padding: '60px 0 20px 0' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <span className="badge badge-primary" style={{ alignSelf: 'flex-start', background: '#E8F4FC', color: '#2563A6', border: '1px solid #B9DDF2' }}>
            AI ACADEMIC INTELLIGENCE
          </span>
          <h1 style={{ fontSize: '4.8rem', lineHeight: '1.02', fontWeight: 800 }} className="gradient-text-primary">
            Smarter <span style={{ background: 'linear-gradient(90deg, #2563A6, #4DA8DA)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Learning</span>.<br />Better Outcomes.
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '520px' }}>
            An AI-powered academic intelligence platform that understands how you learn, where you struggle and how you can perform better.
          </p>
          <div style={{ display: 'flex', gap: '14px', marginTop: '10px' }}>
            <button onClick={() => setCurrentView('courses')} className="btn btn-primary" style={{ padding: '14px 28px' }}>
              Explore the Platform
            </button>
            <button onClick={() => setCurrentView('login')} className="btn btn-secondary" style={{ padding: '14px 28px' }}>
              Experience AI
            </button>
          </div>
        </div>

        {/* Right side: AI Orbit Visualization */}
        <div>
          {renderDashboardPreview()}
        </div>
      </div>

      {/* SECTION: "EDUCATION IS DATA" (Asymmetric flow visualization) */}
      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '40px' }}>
        <div style={{ maxWidth: '600px' }}>
          <span className="badge badge-secondary">Visual Blueprint</span>
          <h2 style={{ fontSize: '2.5rem', marginTop: '12px', lineHeight: '1.2' }}>
            Every assignment tells a story.<br />Every grade reveals a pattern.
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
            EduAI transforms academic activity into meaningful intelligence.
          </p>
        </div>

        {/* Vector Flow diagram */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          flexWrap: 'wrap', 
          gap: '20px', 
          background: 'rgba(255,255,255,0.01)',
          padding: '24px',
          borderRadius: '12px',
          border: '1px solid var(--border-color)'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>COLLECTION VECTORS</span>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <span className="badge badge-secondary">Attendance</span>
              <span className="badge badge-secondary">Assignments</span>
              <span className="badge badge-secondary">Exams</span>
              <span className="badge badge-secondary">Learning Behaviour</span>
            </div>
          </div>

          <div style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>&rarr;</div>

          <div style={{ textAlign: 'center', border: '1px solid var(--border-color-hover)', padding: '12px 24px', borderRadius: '12px', background: 'rgba(37, 99, 166, 0.05)' }}>
            <h3 style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>AI CORE ENGINE</h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Processing Nodes</p>
          </div>

          <div style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>&rarr;</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>DECISION OUTPUTS</span>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <span className="badge badge-success">Insights</span>
              <span className="badge badge-success">Recommendations</span>
              <span className="badge badge-success">Study Plans</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trust / Statistics Section */}
      <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>10K+</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Active Students</p>
        </div>
        <div style={{ borderLeft: '1px solid var(--border-color)', height: '40px' }} />
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>500+</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Premium Courses</p>
        </div>
        <div style={{ borderLeft: '1px solid var(--border-color)', height: '40px' }} />
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>250+</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Certified Teachers</p>
        </div>
        <div style={{ borderLeft: '1px solid var(--border-color)', height: '40px' }} />
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>95%</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Learning Engagement</p>
        </div>
      </div>

      {/* AI Insights Distinct Section */}
      <div style={{ background: 'var(--primary)', padding: '50px 40px', borderRadius: '24px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
        <div style={{ textAlign: 'center' }}>
          <span className="badge badge-secondary" style={{ background: 'rgba(255,255,255,0.1)', color: '#FFFFFF' }}>AI CO-PILOT</span>
          <h2 style={{ fontSize: '2.5rem', marginTop: '10px', color: '#FFFFFF' }}>Your AI academic co-pilot</h2>
          <p style={{ color: '#EEF5FA', maxWidth: '600px', margin: '8px auto 0 auto' }}>
            Personalized intelligence helping students and teachers understand outcomes.
          </p>
        </div>

        <div className="grid-cols-4">
          <div className="glass-card" style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <h3 style={{ color: '#FFFFFF' }}>AI PERFORMANCE ANALYSIS</h3>
            <p style={{ color: '#EEF5FA', fontSize: '0.85rem', marginTop: '8px' }}>Continuously track index patterns across exams and homework submissions.</p>
          </div>
          <div className="glass-card" style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <h3 style={{ color: '#FFFFFF' }}>AI WEAK SUBJECT DETECTION</h3>
            <p style={{ color: '#EEF5FA', fontSize: '0.85rem', marginTop: '8px' }}>Identify coding and statistics topics requiring intervention early.</p>
          </div>
          <div className="glass-card" style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <h3 style={{ color: '#FFFFFF' }}>AI STUDY RECOMMENDATIONS</h3>
            <p style={{ color: '#EEF5FA', fontSize: '0.85rem', marginTop: '8px' }}>Receive hourly goals focused on specific learning anomalies.</p>
          </div>
          <div className="glass-card" style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <h3 style={{ color: '#FFFFFF' }}>AI RISK PREDICTION</h3>
            <p style={{ color: '#EEF5FA', fontSize: '0.85rem', marginTop: '8px' }}>Alert administrators when engagement values show dropping curves.</p>
          </div>
        </div>
      </div>

    </div>
  );
}
