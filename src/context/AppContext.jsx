import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

const BACKEND_URL = 'http://localhost:5000/api';

export const AppProvider = ({ children }) => {
  // Navigation, Theme & Role State
  const [currentView, setCurrentView] = useState('home'); 
  const [activeTab, setActiveTab] = useState('dashboard'); 
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [theme, setTheme] = useState('light'); 
  
  // User Session State
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('eduai_user');
    return stored ? JSON.parse(stored) : null;
  }); 
  const [isAdmin, setIsAdmin] = useState(() => {
    const stored = localStorage.getItem('eduai_is_admin');
    return stored ? JSON.parse(stored) : false;
  });

  // Home Page Static Data
  const [news] = useState([
    { id: 1, title: 'New Semester Registration Open', date: 'August 15, 2026', content: 'Students can now register for the upcoming Fall Semester courses through their updated student dashboard.' },
    { id: 2, title: 'AI Brain Feature Upgraded', date: 'August 12, 2026', content: 'Our state-of-the-art student detection & performance intelligence model is now live in the Academic Flow area.' }
  ]);

  const [announcements] = useState([
    { id: 1, title: 'Midterm exams start next month', date: 'August 14, 2026' },
    { id: 2, title: 'System Maintenance scheduled for this Sunday at 2:00 AM UTC', date: 'August 10, 2026' }
  ]);

  const [studyTips] = useState([
    { id: 1, title: 'Pomodoro Technique', content: 'Study for 25 minutes, then take a 5-minute break. Repeat 4 times and take a longer 15-30 minute break.' },
    { id: 2, title: 'Active Recall', content: 'Instead of re-reading text, quiz yourself on the concepts. This forces brain retrieval pathways to strengthen.' },
    { id: 3, title: 'Feynman Technique', content: 'Teach the concept to a child or someone who has zero background. If you hit a wall, study that part again.' }
  ]);

  const [categories] = useState(['Computer Science', 'Data Science', 'Mathematics', 'Engineering']);

  // Dynamic States from Backend
  const [teachers, setTeachers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [exams, setExams] = useState([]);
  const [studentsList, setStudentsList] = useState([]);
  const [aiChatLog, setAiChatLog] = useState([
    { sender: 'AI Advisor', message: 'Hello! I am your EduAI assistant. Ask me anything about your courses, assignments, or study recommendations.' }
  ]);

  const [aiAnalysis, setAiAnalysis] = useState({
    performanceScore: 85,
    brainDetection: 'Optimal Focus State Detected (92% Neural Alignment)',
    weakSubjects: ['Practical Code Optimizations', 'Matrix Eigenvalue Implementations'],
    studyRecommendations: [
      'Practice 3 code exercises on matrix multiplications',
      'Read Chapter 4 of Linear Algebra: Eigenvector Simplification',
      'Watch 10-minute active recall video on Gradient Descent optimization steps'
    ],
    riskAnalysis: 'Low Academic Risk - Steady upward progression trajectory'
  });

  // Fetch initial data from backend API
  const fetchAllData = async () => {
    try {
      const coursesRes = await fetch(`${BACKEND_URL}/courses`);
      const coursesData = await coursesRes.json();
      setCourses(coursesData);

      const enrollmentsRes = await fetch(`${BACKEND_URL}/enrollments`);
      const enrollmentsData = await enrollmentsRes.json();
      setEnrollments(enrollmentsData);

      const attendanceRes = await fetch(`${BACKEND_URL}/attendance`);
      const attendanceData = await attendanceRes.json();
      setAttendance(attendanceData);

      const assignmentsRes = await fetch(`${BACKEND_URL}/assignments`);
      const assignmentsData = await assignmentsRes.json();
      setAssignments(assignmentsData);

      const examsRes = await fetch(`${BACKEND_URL}/exams`);
      const examsData = await examsRes.json();
      setExams(examsData);

      const studentsRes = await fetch(`${BACKEND_URL}/students`);
      const studentsData = await studentsRes.json();
      setStudentsList(studentsData);

      // Default mock teacher info
      setTeachers([
        { id: 1, name: 'Dr. Sarah Connor', subject: 'Machine Learning', rating: 4.9, image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80', bio: 'AI researcher and certified professor with 10+ years teaching experience.' },
        { id: 2, name: 'Prof. James Watson', subject: 'Data Science & Big Data', rating: 4.8, image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80', bio: 'Former Senior Architect at Google. Loves explaining core statistical foundations.' }
      ]);
    } catch (error) {
      console.error('Failed to connect to express backend server API:', error);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // Sync session state to storage
  useEffect(() => {
    if (user) {
      localStorage.setItem('eduai_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('eduai_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('eduai_is_admin', JSON.stringify(isAdmin));
  }, [isAdmin]);

  // Actions connecting to backend
  const enrollCourse = async (courseId) => {
    if (!user) {
      setCurrentView('login');
      return;
    }
    try {
      const res = await fetch(`${BACKEND_URL}/enrollments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId })
      });
      const data = await res.json();
      setEnrollments(data);
      alert(`Enrolled successfully in ${courseId.toUpperCase()}!`);
    } catch (e) {
      console.error(e);
    }
    setCurrentView('dashboard');
    setActiveTab('My Courses');
  };

  const markAttendance = async (courseId, status) => {
    const today = new Date().toISOString().split('T')[0];
    const exists = attendance.find(a => a.date === today && a.courseId === courseId);
    if (exists) {
      alert("Attendance already marked for today.");
      return;
    }
    try {
      const res = await fetch(`${BACKEND_URL}/attendance`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: today, courseId, status })
      });
      const data = await res.json();
      setAttendance(data);
      triggerAiRecalculation();
    } catch (e) {
      console.error(e);
    }
  };

  const submitAssignment = async (assignmentId, content) => {
    try {
      const res = await fetch(`${BACKEND_URL}/assignments/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: assignmentId })
      });
      const data = await res.json();
      setAssignments(data);
      triggerAiRecalculation();
    } catch (e) {
      console.error(e);
    }
  };

  const submitExamAttempt = async (examId, score) => {
    try {
      const res = await fetch(`${BACKEND_URL}/exams/attempt`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: examId, score })
      });
      const data = await res.json();
      setExams(data);
      triggerAiRecalculation();
    } catch (e) {
      console.error(e);
    }
  };

  const triggerAiRecalculation = () => {
    const totalGrades = [...assignments.map(a => a.grade).filter(Boolean), ...exams.map(e => e.grade).filter(Boolean)];
    const avg = totalGrades.length > 0 ? Math.round(totalGrades.reduce((sum, g) => sum + g, 0) / totalGrades.length) : 80;
    
    let risk = 'Low Academic Risk';
    let brain = 'Optimal Focus State (90% Efficiency)';
    let weak = ['Gradient Descent Optimizations'];
    
    if (avg < 75) {
      risk = 'Medium Academic Risk - Inconsistent scores';
      brain = 'Fatigue Pattern Detected';
      weak = ['Data structures loops', 'Matrix operations'];
    }

    setAiAnalysis({
      performanceScore: avg,
      brainDetection: brain,
      weakSubjects: weak,
      studyRecommendations: [
        `Review past assignment submissions below 85%`,
        `Complete a practice mock quiz on ${weak[0]}`,
        `Consult your course instructor during office schedule hours`
      ],
      riskAnalysis: risk
    });
  };

  const addCourse = async (newCourse) => {
    try {
      const res = await fetch(`${BACKEND_URL}/courses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCourse)
      });
      const data = await res.json();
      setCourses([...courses, data]);
    } catch (e) {
      console.error(e);
    }
  };

  const deleteCourse = (id) => {
    setCourses(courses.filter(c => c.id !== id));
  };

  const addStudent = async (newStd) => {
    try {
      const res = await fetch(`${BACKEND_URL}/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStd)
      });
      const data = await res.json();
      setStudentsList([...studentsList, data]);
    } catch (e) {
      console.error(e);
    }
  };

  const deleteStudent = (id) => {
    setStudentsList(studentsList.filter(s => s.id !== id));
  };

  const addTeacher = (newT) => {
    setTeachers([...teachers, { ...newT, id: Date.now(), rating: 5.0, image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80' }]);
  };

  const deleteTeacher = (id) => {
    setTeachers(teachers.filter(t => t.id !== id));
  };

  const askAiAssistant = async (query) => {
    if (!query) return;
    const newLog = [...aiChatLog, { sender: 'You', message: query }];
    setAiChatLog(newLog);

    try {
      const res = await fetch(`${BACKEND_URL}/ai-chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });
      const data = await res.json();
      setAiChatLog([...newLog, { sender: 'AI Advisor', message: data.message }]);
    } catch (e) {
      console.error('Express backend AI handler failed, using local fallback:', e);
      setTimeout(() => {
        let aiResponse = 'I am looking into your academic record. Spend 20 minutes on Machine Learning foundations.';
        if (query.toLowerCase().includes('recommend') || query.toLowerCase().includes('study')) {
          aiResponse = 'Your performance is generally strong. We recommend reviewing Statistics topics like hypothesis testing.';
        }
        setAiChatLog([...newLog, { sender: 'AI Advisor', message: aiResponse }]);
      }, 500);
    }
  };

  // Toggle Theme helper
  useEffect(() => {
    document.documentElement.className = theme === 'dark' ? 'dark-theme' : 'light-theme';
  }, [theme]);

  return (
    <AppContext.Provider value={{
      currentView, setCurrentView,
      activeTab, setActiveTab,
      selectedCourseId, setSelectedCourseId,
      user, setUser,
      isAdmin, setIsAdmin,
      theme, setTheme,
      news, announcements, teachers, studyTips, categories,
      courses, setCourses,
      enrollments, setEnrollments,
      attendance, setAttendance,
      assignments, setAssignments,
      exams, setExams,
      aiAnalysis,
      studentsList,
      enrollCourse,
      markAttendance,
      submitAssignment,
      submitExamAttempt,
      addCourse,
      deleteCourse,
      addStudent,
      deleteStudent,
      addTeacher,
      deleteTeacher,
      triggerAiRecalculation,
      aiChatLog,
      askAiAssistant
    }}>
      {children}
    </AppContext.Provider>
  );
};
