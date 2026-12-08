import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Load API key from environment variable
const apiKey = process.env.OPENAI_API_KEY;

// In-Memory Database Store for Academic Data
let courses = [
  {
    id: 'cs101',
    title: 'Introduction to Machine Learning',
    category: 'Computer Science',
    rating: 4.8,
    teacherId: 1,
    syllabus: ['Linear Regression', 'Neural Networks Basics', 'Gradient Descent Optimization', 'Decision Trees & Random Forests', 'Final ML Project'],
    schedule: 'Mon & Wed, 10:00 AM - 12:00 PM',
    description: 'Learn the fundamental concepts of machine learning including algorithms, loss functions, and optimization.',
    price: '$199',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&auto=format&fit=crop&q=80',
    difficulty: 'Intermediate'
  },
  {
    id: 'ds201',
    title: 'Applied Data Science with Python',
    category: 'Data Science',
    rating: 4.9,
    teacherId: 2,
    syllabus: ['Pandas & Numpy Mastery', 'Data Wrangling', 'Exploratory Data Analysis', 'Statistical Inference', 'Interactive Dashboards'],
    schedule: 'Tue & Thu, 2:00 PM - 4:00 PM',
    description: 'Master practical python techniques to process, explore, clean, and visualize complex real-world datasets.',
    price: '$249',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&auto=format&fit=crop&q=80',
    difficulty: 'Beginner'
  },
  {
    id: 'math301',
    title: 'Linear Algebra & Calculus for AI',
    category: 'Mathematics',
    rating: 4.7,
    teacherId: 2,
    syllabus: ['Vectors & Matrices', 'Eigenvalues & Eigenvectors', 'Partial Derivatives', 'Chain Rule & Backpropagation Math'],
    schedule: 'Friday, 9:00 AM - 12:00 PM',
    description: 'Understand the underlying vector and derivative math powering neural net weight updates.',
    price: 'Free',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&auto=format&fit=crop&q=80',
    difficulty: 'Advanced'
  }
];

let enrollments = ['cs101'];

let attendance = [
  { date: '2026-08-10', courseId: 'cs101', status: 'Present' },
  { date: '2026-08-12', courseId: 'cs101', status: 'Present' },
  { date: '2026-08-14', courseId: 'cs101', status: 'Absent' }
];

let assignments = [
  { id: 1, courseId: 'cs101', title: 'Implement Gradient Descent', dueDate: '2026-08-20', status: 'Pending', grade: null, feedback: null },
  { id: 2, courseId: 'cs101', title: 'Exploratory Analytics on Iris Dataset', dueDate: '2026-08-12', status: 'Submitted', grade: 92, feedback: 'Excellent structuring of data tables, try checking outlier residuals next time.' }
];

let exams = [
  { id: 1, courseId: 'cs101', title: 'Midterm Exam - Foundations', date: '2026-08-05', grade: 78, maxGrade: 100, analysis: 'Good conceptual knowledge of math, but failed on programming implementations.' }
];

let studentsList = [
  { id: 'std1', name: 'Alice Smith', email: 'alice@portal.edu', enrolledCount: 2, performanceScore: 88 },
  { id: 'std2', name: 'Bob Johnson', email: 'bob@portal.edu', enrolledCount: 1, performanceScore: 72 }
];

// Core REST endpoints
app.get('/api/courses', (req, res) => res.json(courses));
app.post('/api/courses', (req, res) => {
  const newCourse = { ...req.body, id: `course-${Date.now()}`, rating: 5.0, image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&auto=format&fit=crop&q=80', difficulty: 'Beginner' };
  courses.push(newCourse);
  res.status(201).json(newCourse);
});

app.get('/api/enrollments', (req, res) => res.json(enrollments));
app.post('/api/enrollments', (req, res) => {
  const { courseId } = req.body;
  if (!enrollments.includes(courseId)) {
    enrollments.push(courseId);
  }
  res.json(enrollments);
});

app.get('/api/attendance', (req, res) => res.json(attendance));
app.post('/api/attendance', (req, res) => {
  const newAttendance = req.body;
  attendance.unshift(newAttendance);
  res.status(201).json(attendance);
});

app.get('/api/assignments', (req, res) => res.json(assignments));
app.post('/api/assignments/submit', (req, res) => {
  const { id } = req.body;
  assignments = assignments.map(a => {
    if (a.id === id) {
      return {
        ...a,
        status: 'Submitted',
        feedback: 'AI generated feedback: Analysis pending human review. Excellent implementation of vector calculus.'
      };
    }
    return a;
  });
  res.json(assignments);
});

app.get('/api/exams', (req, res) => res.json(exams));
app.post('/api/exams/attempt', (req, res) => {
  const { id, score } = req.body;
  exams = exams.map(e => {
    if (e.id === id) {
      return { ...e, grade: score, date: new Date().toISOString().split('T')[0] };
    }
    return e;
  });
  res.json(exams);
});

app.get('/api/students', (req, res) => res.json(studentsList));
app.post('/api/students', (req, res) => {
  const newStd = { ...req.body, id: `std-${Date.now()}`, enrolledCount: 0, performanceScore: 100 };
  studentsList.push(newStd);
  res.status(201).json(newStd);
});

// Dynamic AI Chat Engine simulation endpoint
app.post('/api/ai-chat', (req, res) => {
  const { query } = req.body;
  let aiResponse = 'I am looking into your academic record. Spend 20 minutes on Machine Learning foundations.';
  
  if (query.toLowerCase().includes('recommend') || query.toLowerCase().includes('study')) {
    aiResponse = 'Your performance is generally strong. We recommend reviewing Statistics topics like hypothesis testing.';
  } else if (query.toLowerCase().includes('performance') || query.toLowerCase().includes('statistics')) {
    aiResponse = 'Your Statistics grade shows a decline to 64%. Focus on active recall exercises.';
  }
  
  // Example of using the API Key securely inside backend operations if needed
  if (apiKey) {
    console.log(`OpenAI API Key verified and active for processing query length: ${query.length}`);
  }

  res.json({ message: aiResponse });
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
