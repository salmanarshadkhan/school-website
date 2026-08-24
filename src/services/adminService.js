import { mockRequest } from "./api";
import { students as studentsSeed } from "../data/students";
import { teachers as teachersSeed } from "../data/teachers";
import { classes as classesSeed, academicSessions } from "../data/classes";
import { subjects } from "../data/subjects";
import { subjectGrades, subjectTotals } from "../data/grades";
import { overallAttendancePercent } from "../data/attendance";
import { readStore, writeStore } from "../utils/storage";
import { percentage } from "../utils/format";

const STUDENT_OVERRIDES_KEY = "admin_student_overrides";

function loadStudentOverrides() {
  return readStore(STUDENT_OVERRIDES_KEY, {});
}

function saveStudentOverrides(map) {
  writeStore(STUDENT_OVERRIDES_KEY, map);
}

export const adminService = {
  async dashboardSummary() {
    return mockRequest(() => {
      const totalObtained = subjectGrades.reduce((a, s) => a + subjectTotals(s).obtained, 0);
      const totalMax = subjectGrades.reduce((a, s) => a + subjectTotals(s).total, 0);
      return {
        totalStudents: studentsSeed.length,
        totalTeachers: teachersSeed.length,
        totalClasses: classesSeed.length,
        avgAttendance: overallAttendancePercent(),
        avgGrade: percentage(totalObtained, totalMax),
        activeSession: academicSessions.find((s) => s.status === "active")?.label,
      };
    }, { delay: 500 });
  },

  async classDistribution() {
    return mockRequest(
      () => classesSeed.map((c) => ({ name: `${c.name}-${c.section}`, students: c.studentCount })),
      { delay: 400 }
    );
  },

  async listStudents(filters = {}) {
    return mockRequest(() => {
      const overrides = loadStudentOverrides();
      let items = studentsSeed.map((s) => ({ ...s, ...(overrides[s.id] || {}) }));
      if (filters.classId) items = items.filter((s) => s.classId === filters.classId);
      if (filters.search) {
        const q = filters.search.toLowerCase();
        items = items.filter((s) => s.name.toLowerCase().includes(q) || s.studentId.toLowerCase().includes(q));
      }
      return items;
    }, { delay: 500 });
  },

  async toggleStudentStatus(id) {
    return mockRequest(() => {
      const overrides = loadStudentOverrides();
      const student = studentsSeed.find((s) => s.id === id);
      const current = overrides[id]?.status || student.status;
      overrides[id] = { status: current === "active" ? "inactive" : "active" };
      saveStudentOverrides(overrides);
      return overrides[id];
    }, { delay: 400 });
  },

  async listTeachers() {
    return mockRequest(
      () => teachersSeed.map((t) => ({ ...t, subjectNames: t.subjectIds.map((id) => subjects.find((s) => s.id === id)?.name) })),
      { delay: 500 }
    );
  },

  async listClasses() {
    return mockRequest(() => classesSeed.map((c) => ({ ...c, classTeacher: teachersSeed.find((t) => t.id === c.classTeacherId) })), {
      delay: 450,
    });
  },

  async listSubjects() {
    return mockRequest(() => subjects.map((s) => ({ ...s, teacher: teachersSeed.find((t) => t.id === s.teacherId) })), { delay: 400 });
  },

  async listSessions() {
    return mockRequest(() => academicSessions, { delay: 350 });
  },
};
