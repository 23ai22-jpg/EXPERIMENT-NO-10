// src/pages/TeacherPage.jsx
import { useState } from "react";
import { studentsData } from "../data";

export default function TeacherPage() {
  const teacherPassword = "teacher123";
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (password === teacherPassword) setAuthenticated(true);
    else alert("Wrong password!");
  };

  if (!authenticated) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-semibold mb-3">Teacher Login</h2>
        <input
          type="password"
          placeholder="Enter Password"
          className="border p-2 mr-2 rounded"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Login
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Teacher Dashboard</h2>
      {Object.entries(studentsData).map(([key, students]) => (
        <div key={key} className="mb-6">
          <h3 className="text-lg font-semibold mb-2">{key}</h3>
          {students.map((s) => (
            <div key={s.roll} className="border p-2 rounded mb-1 bg-gray-50">
              <p>
                <b>{s.name}</b> ({s.roll})
              </p>
              <p>Present Days: 5 | Absent Days: 2</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
