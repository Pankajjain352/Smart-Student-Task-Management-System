# Smart Student Task Management System
### MCA Full Stack Web Development (CA-3 Academic Assessment)

A modern, responsive, and secure full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application engineered specifically for university students to plan academic tasks, track semester deadlines, prioritize coursework, and monitor completion metrics.

---

## 📌 1. Project Overview

Students in postgraduate computer application programs juggle multiple academic responsibilities: continuous internal assessments, laboratory evaluations, semester vivas, capstone software projects, and personal competitive exam preparation.

**Smart Student Task Management System** solves this by providing:
- **Secure Student Authentication:** bcrypt password hashing and stateless JWT authorization.
- **Academic Categorization:** Organize coursework into *Assignment*, *Examination*, *Project*, and *Personal*.
- **Priority & Due-Date Management:** Assign *High*, *Medium*, or *Low* priority with automated overdue alerts.
- **Dynamic Dashboard Metrics:** Instant calculation of total tasks, pending items, completed percentages, upcoming deadlines, and overdue counts directly from MongoDB.
- **Native Fetch API:** 100% compliant with academic evaluation rules — built strictly with native JavaScript `window.fetch()` with **zero** reliance on Axios.

---

## 🛠️ 2. Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend Framework** | **React.js 19** with **Vite** bundler |
| **Styling & UI** | **Tailwind CSS v4** (Modern indigo/blue/white SaaS design) |
| **Routing** | **React Router DOM v7** (Declarative client routing & Protected Routes) |
| **State Management** | **Context API** (`AuthContext`) & React Hooks (`useState`, `useEffect`, `useContext`, `useCallback`) |
| **HTTP Client** | **Native JavaScript Fetch API** (No Axios!) |
| **Iconography** | **Lucide React** |
| **Backend Framework** | **Node.js** & **Express.js** REST API |
| **Authentication** | **JSON Web Token (JWT)** & **bcryptjs** password hashing |
| **Database** | **MongoDB** & **MongoDB Atlas Cloud** |
| **Object Data Modeling** | **Mongoose ODM v9** (Strict schemas, validation, timestamps) |
| **Documentation & Report** | **docx** library for academic DOCX report generation |

---

## 📋 3. Compliance with all 15 Mandatory CA-3 Requirements

| # | Requirement | Implementation Details in This Project | File Location |
| :-: | :--- | :--- | :--- |
| **1** | **Multiple Components** | Reusable modular components: Navbar, Sidebar, TaskCard, DashboardCard, TaskForm, Footer, Alert, DeleteModal, ProtectedRoute. | `frontend/src/components/*` |
| **2** | **Responsive Design** | Full responsiveness across mobile, tablet, and desktop with slide-out sidebar drawer and responsive Tailwind grid layouts. | `frontend/src/components/Sidebar.jsx`, `frontend/src/pages/*` |
| **3** | **Tailwind CSS** | Custom styling, gradients, badges, hover effects, and modern SaaS layout using Tailwind CSS v4. | `frontend/src/index.css`, `frontend/vite.config.js` |
| **4** | **Native Fetch API** | Exclusively uses native JavaScript `fetch()` for all REST API communication (Axios is completely excluded). | `frontend/src/services/api.js` |
| **5** | **Error Handling** | Comprehensive `try/catch` error boundaries, Mongoose duplicate key (11000) handler, CastError handler, and alert banners. | `backend/middleware/errorMiddleware.js`, `frontend/src/components/Alert.jsx` |
| **6** | **Props and State** | Component communication via props (`TaskCard`, `DashboardCard`, `TaskForm`) and localized state with `useState`. | Throughout `frontend/src/` |
| **7** | **Conditional Rendering** | Conditional rendering for auth status, loading spinners, empty task states, overdue warnings, and priority badges. | `frontend/src/pages/TasksPage.jsx`, `frontend/src/pages/DashboardPage.jsx` |
| **8** | **React Router & Protected Routes** | Declarative navigation with 9 routes; private dashboard routes protected by `<ProtectedRoute>`. | `frontend/src/App.jsx`, `frontend/src/components/ProtectedRoute.jsx` |
| **9** | **Forms and Validation** | Registration, Login, Profile, and Task forms with frontend constraints (email regex, password match) and backend Mongoose validators. | `frontend/src/components/TaskForm.jsx`, `backend/controllers/authController.js` |
| **10** | **React Hooks & Context API** | Uses `useState`, `useEffect`, `useContext`, `useCallback`, `useMemo`, and custom `useAuth()` hook in `AuthContext`. | `frontend/src/context/AuthContext.jsx` |
| **11** | **Express REST API** | Full RESTful architecture supporting `GET`, `POST`, `PUT`, and `DELETE` methods. | `backend/routes/authRoutes.js`, `backend/routes/taskRoutes.js` |
| **12** | **Environment Variables** | Configuration isolated via `dotenv` (`PORT`, `MONGODB_URI`, `JWT_SECRET`). `.env` is safeguarded in `.gitignore`. | `backend/.env`, `frontend/.env`, `.gitignore` |
| **13** | **MongoDB Integration** | Document-oriented data storage for student profiles and academic tasks with relational object IDs. | `backend/config/db.js` |
| **14** | **MongoDB Atlas** | Seamless integration with MongoDB Atlas cloud clusters and automated connection handling. | `backend/config/db.js`, `backend/.env.example` |
| **15** | **Mongoose Schemas** | Separate `User` and `Task` schemas featuring enum validation, pre-save hashing hooks, timestamps, and indexes. | `backend/models/User.js`, `backend/models/Task.js` |

---

## 🚀 4. How to Run

### Backend:
```bash
cd backend
npm run dev
```

### Frontend:
```bash
cd frontend
npm run dev
```

Open `http://localhost:5173`.
Demo Student credentials: `student@university.edu` / `password123`.
