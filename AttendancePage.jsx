import { useState, useEffect } from "react";
import { studentsData } from "../data";
import StudentList from "../components/StudentList";

export default function AttendancePage() {
  const [year, setYear] = useState("");
  const [branch, setBranch] = useState("");
  const [students, setStudents] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer); // cleanup
  }, []);

  const handleFetch = () => {
    if (!year || !branch) {
      alert("Please select both year and branch.");
      return;
    }

    const key = `${year}-${branch}`;
    console.log("Searching for:", key);

    if (studentsData[key]) {
      setStudents(studentsData[key]);
    } else {
      alert(`No students found for ${key}`);
    }
  };

  const handleSubmit = (attendance, date) => {
    console.log("Attendance Saved:", attendance, date);
    alert(`Attendance saved.`);
  };

  return (
    <div className="p-6">
      {/* Page Title */}
      <h2 className="text-2xl font-bold mb-4">Attendance Page</h2>

      {/* Live Date & Time */}
      <div className="mb-6 text-lg font-medium">
        Today: {currentTime.toLocaleDateString()} | Time:{" "}
        {currentTime.toLocaleTimeString()}
      </div>

      {/* Year & Branch Selection */}
      <div className="flex flex-wrap gap-4 mb-6">
        {/* Year Dropdown */}
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="border cursor-pointer p-4 rounded text-lg shadow-md focus:outline-none focus:ring-2 focus:ring-green-400"
        >
          <option value="">Select Year</option>
          <option value="2022">2022</option>
          <option value="2023">2023</option>
          <option value="2024">2024</option>
        </select>

        {/* Branch Dropdown */}
        <select
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
          className="border cursor-pointer p-4 rounded text-lg shadow-md focus:outline-none focus:ring-2 focus:ring-green-400"
        >
          <option value="">Select Branch</option>
          <option value="CO">CO</option>
          <option value="ECE">ECE</option>
        </select>

        {/* Fetch Button */}
        <button
          onClick={handleFetch}
          className="bg-green-600 text-white cursor-pointer px-6 py-4 rounded-lg text-lg hover:bg-green-700 shadow-md transition-colors"
        >
          Fetch Students
        </button>
      </div>

      {/* Student List */}
      {students.length > 0 && (
        <StudentList students={students} onSubmit={handleSubmit} />
      )}
    </div>
  );
}
