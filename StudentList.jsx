// src/components/StudentList.jsx
import { useState } from "react";

export default function StudentList({ students, onSubmit }) {
  const [attendance, setAttendance] = useState(
    students.map((s) => ({ ...s, present: false }))
  );

  const toggle = (roll) => {
    setAttendance((prev) =>
      prev.map((s) =>
        s.roll === roll ? { ...s, present: !s.present } : s
      )
    );
  };

  const handleSubmit = () => {
    const today = new Date().toLocaleDateString();
    onSubmit(attendance, today);
  };

  return (
    <div className="p-4 border rounded bg-gray-50">
      <h3 className="text-xl font-semibold mb-3">Mark Attendance</h3>
      {attendance.map((student) => (
        <div key={student.roll} className="flex items-center gap-3 mb-2">
          <input
            type="checkbox"
            checked={student.present}
            onChange={() => toggle(student.roll)}
          />
          <label>
            {student.roll} – {student.name}
          </label>
        </div>
      ))}

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-3 hover:bg-blue-700"
      >
        Submit Attendance
      </button>
    </div>
  );
}
