const http = require('http');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const app = require('../server');

dotenv.config();

const PORT = 5055;
let server;
const BASE_URL = `http://127.0.0.1:${PORT}/api`;

let authToken = '';
let createdTaskId = '';
let studentUserId = '';

const runTest = async (title, fn) => {
  try {
    process.stdout.write(`  ⏳ Testing: ${title}... `);
    await fn();
    console.log(`\x1b[32m✔ PASS\x1b[0m`);
    return true;
  } catch (err) {
    console.log(`\x1b[31m✖ FAIL\x1b[0m`);
    console.error(`     Error: ${err.message}`);
    return false;
  }
};

const startServerAndRunTests = async () => {
  const connectDB = require('../config/db');
  await connectDB();

  while (mongoose.connection.readyState !== 1) {
    await new Promise((resolve) => setTimeout(resolve, 50));
  }

  server = app.listen(PORT, async () => {
    console.log('\n===============================================================');
    console.log('🧪 SMART STUDENT TASK MANAGEMENT SYSTEM - AUTOMATED TEST SUITE');
    console.log(`   Running against test server on port ${PORT}`);
    console.log('===============================================================\n');

    let passedCount = 0;
    let totalCount = 0;

    totalCount++;
    if (
      await runTest('API Health Check and Database Connection', async () => {
        const res = await fetch(`${BASE_URL}/health`);
        const json = await res.json();
        if (res.status !== 200 || !json.success) throw new Error('Health check returned non-200');
        if (json.database.status !== 'Connected') throw new Error('Database is not connected');
      })
    )
      passedCount++;

    const testEmail = `test.student.${Date.now()}@university.edu`;
    totalCount++;
    if (
      await runTest('Student Registration (POST /api/auth/register)', async () => {
        const res = await fetch(`${BASE_URL}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'CA-3 Test Student',
            email: testEmail,
            password: 'testpassword123',
            institution: 'MCA Department',
          }),
        });
        const json = await res.json();
        if (res.status !== 201 || !json.success || !json.data.token) {
          throw new Error(json.message || 'Registration failed');
        }
        authToken = json.data.token;
        studentUserId = json.data._id;
      })
    )
      passedCount++;

    totalCount++;
    if (
      await runTest('Duplicate Email Prevention (POST /api/auth/register)', async () => {
        const res = await fetch(`${BASE_URL}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'Another Student',
            email: testEmail,
            password: 'password123',
          }),
        });
        const json = await res.json();
        if (res.status !== 400 || json.success !== false) {
          throw new Error('Duplicate email was not rejected with status 400');
        }
      })
    )
      passedCount++;

    totalCount++;
    if (
      await runTest('Student Login (POST /api/auth/login)', async () => {
        const res = await fetch(`${BASE_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: testEmail,
            password: 'testpassword123',
          }),
        });
        const json = await res.json();
        if (res.status !== 200 || !json.success || !json.data.token) {
          throw new Error(json.message || 'Login failed');
        }
        authToken = json.data.token;
      })
    )
      passedCount++;

    totalCount++;
    if (
      await runTest('Invalid Password Rejection (POST /api/auth/login)', async () => {
        const res = await fetch(`${BASE_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: testEmail,
            password: 'wrong_password',
          }),
        });
        const json = await res.json();
        if (res.status !== 401 || json.success !== false) {
          throw new Error('Invalid credentials did not return 401 status');
        }
      })
    )
      passedCount++;

    totalCount++;
    if (
      await runTest('Unauthorized Access Protection (GET /api/auth/me without token)', async () => {
        const res = await fetch(`${BASE_URL}/auth/me`);
        const json = await res.json();
        if (res.status !== 401 || json.success !== false) {
          throw new Error('Protected endpoint allowed unauthenticated request');
        }
      })
    )
      passedCount++;

    totalCount++;
    if (
      await runTest('Authenticated Profile Retrieval (GET /api/auth/me with Bearer token)', async () => {
        const res = await fetch(`${BASE_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        const json = await res.json();
        if (res.status !== 200 || !json.success || json.data.email !== testEmail) {
          throw new Error('Authenticated profile retrieval failed');
        }
      })
    )
      passedCount++;

    totalCount++;
    if (
      await runTest('Update Student Profile (PUT /api/auth/profile)', async () => {
        const res = await fetch(`${BASE_URL}/auth/profile`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify({
            bio: 'Updated MCA Research Scholar Profile',
            institution: 'School of Advanced Computing',
          }),
        });
        const json = await res.json();
        if (res.status !== 200 || json.data.bio !== 'Updated MCA Research Scholar Profile') {
          throw new Error('Profile update failed');
        }
      })
    )
      passedCount++;

    totalCount++;
    if (
      await runTest('Create Academic Task (POST /api/tasks)', async () => {
        const res = await fetch(`${BASE_URL}/tasks`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify({
            title: 'Automated Test CA-3 Full Stack Task',
            description: 'Unit testing task creation with due date and priority',
            category: 'Assignment',
            priority: 'High',
            status: 'Pending',
            dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
          }),
        });
        const json = await res.json();
        if (res.status !== 201 || !json.success || !json.data._id) {
          throw new Error(json.message || 'Task creation failed');
        }
        createdTaskId = json.data._id;
      })
    )
      passedCount++;

    totalCount++;
    if (
      await runTest('Read All Student Tasks (GET /api/tasks)', async () => {
        const res = await fetch(`${BASE_URL}/tasks`, {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        const json = await res.json();
        if (res.status !== 200 || !Array.isArray(json.data) || json.data.length === 0) {
          throw new Error('Failed to retrieve tasks');
        }
      })
    )
      passedCount++;

    totalCount++;
    if (
      await runTest('Search & Filter Tasks (GET /api/tasks?search=...&priority=High)', async () => {
        const res = await fetch(`${BASE_URL}/tasks?search=Automated&priority=High`, {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        const json = await res.json();
        if (res.status !== 200 || json.data.length === 0) {
          throw new Error('Search and priority filter failed');
        }
      })
    )
      passedCount++;

    totalCount++;
    if (
      await runTest('Read Single Task (GET /api/tasks/:id)', async () => {
        const res = await fetch(`${BASE_URL}/tasks/${createdTaskId}`, {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        const json = await res.json();
        if (res.status !== 200 || json.data._id !== createdTaskId) {
          throw new Error('Failed to retrieve single task');
        }
      })
    )
      passedCount++;

    totalCount++;
    if (
      await runTest('Update Task Status & Title (PUT /api/tasks/:id)', async () => {
        const res = await fetch(`${BASE_URL}/tasks/${createdTaskId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify({
            title: 'Updated CA-3 Full Stack Task Title',
            status: 'Completed',
          }),
        });
        const json = await res.json();
        if (res.status !== 200 || json.data.status !== 'Completed') {
          throw new Error('Failed to update task');
        }
      })
    )
      passedCount++;

    totalCount++;
    if (
      await runTest('Dashboard Statistics Calculation (GET /api/tasks/stats)', async () => {
        const res = await fetch(`${BASE_URL}/tasks/stats`, {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        const json = await res.json();
        if (
          res.status !== 200 ||
          json.data.totalTasks < 1 ||
          json.data.completedTasks < 1 ||
          typeof json.data.completionRate !== 'number'
        ) {
          throw new Error('Dashboard stats calculation failed');
        }
      })
    )
      passedCount++;

    totalCount++;
    if (
      await runTest('Delete Task (DELETE /api/tasks/:id)', async () => {
        const res = await fetch(`${BASE_URL}/tasks/${createdTaskId}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${authToken}` },
        });
        const json = await res.json();
        if (res.status !== 200 || !json.success) {
          throw new Error('Failed to delete task');
        }
      })
    )
      passedCount++;

    totalCount++;
    if (
      await runTest('Verify Deleted Task is Inaccessible (GET /api/tasks/:id -> 404)', async () => {
        const res = await fetch(`${BASE_URL}/tasks/${createdTaskId}`, {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        if (res.status !== 404) {
          throw new Error('Deleted task was still found');
        }
      })
    )
      passedCount++;

    console.log('\n===============================================================');
    console.log(`📊 TEST RESULTS: ${passedCount} / ${totalCount} PASSED (${Math.round((passedCount / totalCount) * 100)}%)`);
    console.log('===============================================================\n');

    const User = require('../models/User');
    await User.deleteOne({ email: testEmail });
    server.close(() => {
      console.log('✅ Test server stopped.');
      process.exit(passedCount === totalCount ? 0 : 1);
    });
  });
};

startServerAndRunTests();
