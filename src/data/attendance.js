export const subjectAttendance = [
  { subjectId: "sub-math", present: 38, absent: 2 },
  { subjectId: "sub-eng", present: 36, absent: 4 },
  { subjectId: "sub-cs", present: 39, absent: 1 },
  { subjectId: "sub-phy", present: 37, absent: 3 },
  { subjectId: "sub-chem", present: 35, absent: 5 },
];

// Daily attendance log for the calendar view — August 2026 (current month).
// status: present | absent | late | holiday
export const attendanceLog = [
  { date: "2026-08-03", status: "present" },
  { date: "2026-08-04", status: "present" },
  { date: "2026-08-05", status: "late" },
  { date: "2026-08-06", status: "present" },
  { date: "2026-08-07", status: "present" },
  { date: "2026-08-10", status: "present" },
  { date: "2026-08-11", status: "absent" },
  { date: "2026-08-12", status: "present" },
  { date: "2026-08-13", status: "present" },
  { date: "2026-08-14", status: "holiday", note: "Independence Day" },
];

export function overallAttendancePercent() {
  const totalPresent = subjectAttendance.reduce((a, s) => a + s.present, 0);
  const totalAll = subjectAttendance.reduce((a, s) => a + s.present + s.absent, 0);
  return Math.round((totalPresent / totalAll) * 1000) / 10;
}
