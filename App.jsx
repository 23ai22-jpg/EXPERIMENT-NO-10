// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AttendancePage from "./pages/AttendancePage";
import TeacherPage from "./pages/TeacherPage";

export default function App() {
  return (
    <Router>
      <nav className="p-4 bg-gray-800 text-white flex justify-between items-center shadow-md">
        {/* Left side title */}
        <h1 className="text-xl font-bold tracking-wide">
          Student Attendance System
        </h1>

        {/* Right side navigation links */}
        <div className="flex gap-6">
          <Link
            to="/"
            className="hover:text-green-400 transition-colors duration-200"
          >
            Student
          </Link>
          <Link
            to="/teacher"
            className="hover:text-green-400 transition-colors duration-200"
          >
            Teacher
          </Link>
        </div>
      </nav>

      <main className="p-6">
        <Routes>
          <Route path="/" element={<AttendancePage />} />
          <Route path="/teacher" element={<TeacherPage />} />
        </Routes>
      </main>
    </Router>
  );
}
