// Roster used by teacher (submissions/grading) and admin (student management) views.
export const students = [
  { id: "u-student-1", studentId: "SSP-2026-001", name: "Salman Arshad", classId: "c-12a", rollNumber: 14, email: "salman.arshad@student.salmanschools.edu.pk", status: "active" },
  { id: "u-student-2", studentId: "SSP-2026-002", name: "Ahmed Raza", classId: "c-12a", rollNumber: 2, email: "ahmed.raza@student.salmanschools.edu.pk", status: "active" },
  { id: "u-student-3", studentId: "SSP-2026-003", name: "Fatima Noor", classId: "c-12a", rollNumber: 5, email: "fatima.noor@student.salmanschools.edu.pk", status: "active" },
  { id: "u-student-4", studentId: "SSP-2026-004", name: "Hassan Ali", classId: "c-12a", rollNumber: 9, email: "hassan.ali@student.salmanschools.edu.pk", status: "active" },
  { id: "u-student-5", studentId: "SSP-2026-005", name: "Zainab Sheikh", classId: "c-12a", rollNumber: 11, email: "zainab.sheikh@student.salmanschools.edu.pk", status: "active" },
  { id: "u-student-6", studentId: "SSP-2026-006", name: "Bilal Ahmed", classId: "c-12a", rollNumber: 17, email: "bilal.ahmed@student.salmanschools.edu.pk", status: "active" },
  { id: "u-student-7", studentId: "SSP-2026-007", name: "Mahnoor Iqbal", classId: "c-12b", rollNumber: 3, email: "mahnoor.iqbal@student.salmanschools.edu.pk", status: "active" },
  { id: "u-student-8", studentId: "SSP-2026-008", name: "Usman Tariq", classId: "c-12b", rollNumber: 8, email: "usman.tariq@student.salmanschools.edu.pk", status: "inactive" },
  { id: "u-student-9", studentId: "SSP-2026-009", name: "Ayesha Farooq", classId: "c-11a", rollNumber: 4, email: "ayesha.farooq@student.salmanschools.edu.pk", status: "active" },
  { id: "u-student-10", studentId: "SSP-2026-010", name: "Omer Khalid", classId: "c-11a", rollNumber: 6, email: "omer.khalid@student.salmanschools.edu.pk", status: "active" },
];

// Sample submission roster for a given assignment, used by teacher grading views.
export function rosterForClass(classId) {
  return students.filter((s) => s.classId === classId);
}
