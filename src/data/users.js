// Mock user directory used by authService. Passwords are plain text here only
// because this is a frontend-only mock — a real backend would never send
// password hashes to the client, and login would be a single POST /auth/login call.
export const users = [
  {
    id: "u-student-1",
    role: "student",
    name: "Salman Arshad",
    email: "salman.arshad@student.salmanschools.edu.pk",
    studentId: "SSP-2026-001",
    password: "student123",
    classId: "c-12a",
    className: "Grade 12",
    section: "A",
    rollNumber: 14,
    session: "2026–2027",
    phone: "+92 300 1234567",
    avatar: null,
    guardianName: "Arshad Mehmood",
    guardianPhone: "+92 300 7654321",
    address: "House 22, Street 5, F-8/3, Islamabad",
    dateOfBirth: "2009-03-12",
    bloodGroup: "B+",
  },
  {
    id: "u-teacher-1",
    role: "teacher",
    name: "Sir Imran Qureshi",
    email: "imran.qureshi@salmanschools.edu.pk",
    password: "teacher123",
    teacherId: "t-1",
    designation: "Senior Mathematics Teacher",
  },
  {
    id: "u-admin-1",
    role: "admin",
    name: "Ms. Nadia Farooq",
    email: "admin@salmanschools.edu.pk",
    password: "admin123",
    designation: "School Administrator",
  },
];

export function findUserByEmail(email) {
  return users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
}

export function findUserByStudentId(studentId) {
  return users.find((u) => u.studentId?.toLowerCase() === String(studentId).toLowerCase());
}
