const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Task = require('../models/Task');
const connectDB = require('../config/db');

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log('🌱 Starting database seeding for Smart Student Task Management System...');

    const existingDemoUser = await User.findOne({ email: 'student@university.edu' });
    if (existingDemoUser) {
      await Task.deleteMany({ user: existingDemoUser._id });
      await User.deleteOne({ _id: existingDemoUser._id });
    }

    const demoStudent = await User.create({
      name: 'Alex Johnson',
      email: 'student@university.edu',
      password: 'password123',
      institution: 'Department of Computer Applications (MCA)',
      bio: 'MCA final-year student specializing in MERN Stack, Distributed Cloud Systems, and DevOps.',
      role: 'student',
    });

    console.log(`✅ Demo Student Created: ${demoStudent.name} (${demoStudent.email})`);

    const now = new Date();
    const sampleTasks = [
      {
        title: 'Full Stack CA-3 Assessment Submission',
        description: 'Complete MERN stack task management application with working REST APIs, JWT, and MongoDB integration.',
        category: 'Assignment',
        priority: 'High',
        status: 'In Progress',
        dueDate: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000),
        user: demoStudent._id,
      },
      {
        title: 'Advanced Database Systems Mid-Term Exam',
        description: 'Review MongoDB aggregation pipelines, indexing, sharding, and ACID transaction concepts.',
        category: 'Examination',
        priority: 'High',
        status: 'Pending',
        dueDate: new Date(now.getTime() + 6 * 24 * 60 * 60 * 1000),
        user: demoStudent._id,
      },
      {
        title: 'Cloud Microservices Capstone Project',
        description: 'Architect containerized Docker containers with reverse proxy, API gateway, and CI/CD pipelines.',
        category: 'Project',
        priority: 'Medium',
        status: 'In Progress',
        dueDate: new Date(now.getTime() + 12 * 24 * 60 * 60 * 1000),
        user: demoStudent._id,
      },
      {
        title: 'Data Structures & Algorithms Viva Prep',
        description: 'Practice dynamic programming, graph traversal algorithms (BFS/DFS), and time complexity analysis.',
        category: 'Examination',
        priority: 'High',
        status: 'Pending',
        dueDate: new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000),
        user: demoStudent._id,
      },
      {
        title: 'Web Security Seminar Presentation Slides',
        description: 'Prepare PowerPoint slides covering OWASP Top 10 vulnerabilities, CSRF, XSS, and JWT best practices.',
        category: 'Assignment',
        priority: 'Low',
        status: 'Completed',
        dueDate: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
        user: demoStudent._id,
      },
      {
        title: 'Software Engineering UML Diagram Documentation',
        description: 'Draft Class diagrams, Use Case diagrams, and Sequence diagrams for academic software lab evaluation.',
        category: 'Assignment',
        priority: 'Medium',
        status: 'Completed',
        dueDate: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000),
        user: demoStudent._id,
      },
      {
        title: 'Submit Semester Internship Weekly Log Book',
        description: 'Get company mentor signature and upload weekly training progress report to college ERP portal.',
        category: 'Personal',
        priority: 'High',
        status: 'Pending',
        dueDate: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
        user: demoStudent._id,
      },
      {
        title: 'Graduate Aptitude Mock Test Registration',
        description: 'Enroll in online mock test series for computer science gate examination preparation.',
        category: 'Personal',
        priority: 'Low',
        status: 'Pending',
        dueDate: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000),
        user: demoStudent._id,
      },
    ];

    await Task.insertMany(sampleTasks);
    console.log(`✅ Seeded ${sampleTasks.length} realistic academic tasks successfully.`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedDatabase();
