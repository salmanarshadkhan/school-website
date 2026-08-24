import { mockRequest } from "./api";
import { assignments as assignmentsSeed } from "../data/assignments";
import { classes } from "../data/classes";
import { subjects, getSubjectById } from "../data/subjects";
import { getTeacherById } from "../data/teachers";
import { rosterForClass } from "../data/students";
import { readStore, writeStore } from "../utils/storage";
import { isOverdue } from "../utils/format";

const ASSIGNMENTS_KEY = "teacher_assignments_extra";
const GRADES_KEY = "teacher_grades";
const ATTENDANCE_KEY = "teacher_attendance";

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

function loadExtraAssignments() {
  return readStore(ASSIGNMENTS_KEY, []);
}

function loadGrades() {
  return readStore(GRADES_KEY, {});
}

function saveGrades(map) {
  writeStore(GRADES_KEY, map);
}

// Deterministic mock submission/grade per (assignment, student) so the teacher
// grading views have a fully populated roster without a separate seed table
// for every student × assignment combination.
function mockSubmissionFor(assignment, student) {
  const h = hash(`${assignment.id}-${student.id}`);
  const overdue = isOverdue(assignment.dueDate);
  const submittedRoll = h % 10;

  if (submittedRoll === 0 && !overdue) {
    return { status: "pending", submission: null };
  }
  if (submittedRoll === 0 && overdue) {
    return { status: "overdue", submission: null };
  }

  const isLate = h % 7 === 0;
  const submittedDate = new Date(new Date(assignment.dueDate).getTime() - ((h % 5) + 1) * 86400000).toISOString();
  const gradeStore = loadGrades();
  const key = `${assignment.id}_${student.id}`;
  const persistedGrade = gradeStore[key];

  if (persistedGrade) {
    return {
      status: "graded",
      submission: {
        id: `sub-${key}`,
        submittedDate,
        isLate,
        file: { name: `${student.name.replace(/\s+/g, "_")}_submission.pdf`, size: 200000 + (h % 8) * 50000 },
        grade: persistedGrade,
      },
    };
  }

  const isGraded = h % 3 === 0;
  if (isGraded) {
    const marksObtained = Math.max(5, Math.round(assignment.maxMarks * (0.65 + (h % 30) / 100)));
    return {
      status: "graded",
      submission: {
        id: `sub-${key}`,
        submittedDate,
        isLate,
        file: { name: `${student.name.replace(/\s+/g, "_")}_submission.pdf`, size: 200000 + (h % 8) * 50000 },
        grade: {
          marksObtained,
          maxMarks: assignment.maxMarks,
          feedback: "Good effort overall. Keep up the consistent work.",
          gradedDate: submittedDate,
          teacherName: getTeacherById(assignment.teacherId)?.name,
        },
      },
    };
  }

  return {
    status: isLate ? "late" : "submitted",
    submission: {
      id: `sub-${key}`,
      submittedDate,
      isLate,
      file: { name: `${student.name.replace(/\s+/g, "_")}_submission.pdf`, size: 200000 + (h % 8) * 50000 },
      grade: null,
    },
  };
}

export const teacherService = {
  async myClasses(teacherId) {
    return mockRequest(() => {
      const teacher = getTeacherById(teacherId);
      return classes
        .filter((c) => teacher?.classIds?.includes(c.id))
        .map((c) => ({ ...c, roster: rosterForClass(c.id) }));
    }, { delay: 450 });
  },

  async mySubjects(teacherId) {
    return mockRequest(() => {
      const teacher = getTeacherById(teacherId);
      return subjects.filter((s) => teacher?.subjectIds?.includes(s.id));
    }, { delay: 300 });
  },

  async myAssignments(teacherId) {
    return mockRequest(() => {
      const extra = loadExtraAssignments();
      return [...assignmentsSeed, ...extra]
        .filter((a) => a.teacherId === teacherId)
        .map((a) => ({ ...a, subject: getSubjectById(a.subjectId) }))
        .sort((a, b) => new Date(b.dueDate) - new Date(a.dueDate));
    }, { delay: 450 });
  },

  async getAssignment(id) {
    return mockRequest(() => {
      const extra = loadExtraAssignments();
      const found = [...assignmentsSeed, ...extra].find((a) => a.id === id);
      if (!found) throw new Error("Assignment not found.");
      return { ...found, subject: getSubjectById(found.subjectId) };
    }, { delay: 350 });
  },

  async createAssignment(payload) {
    return mockRequest(() => {
      const extra = loadExtraAssignments();
      const record = {
        id: `asg-t-${Date.now()}`,
        createdDate: new Date().toISOString().slice(0, 10),
        attachments: [],
        priority: "medium",
        ...payload,
      };
      writeStore(ASSIGNMENTS_KEY, [...extra, record]);
      return record;
    }, { delay: 700 });
  },

  async updateAssignment(id, patch) {
    return mockRequest(() => {
      const extra = loadExtraAssignments();
      const idx = extra.findIndex((a) => a.id === id);
      if (idx === -1) throw new Error("This assignment was seeded as demo data and can't be edited.");
      extra[idx] = { ...extra[idx], ...patch };
      writeStore(ASSIGNMENTS_KEY, extra);
      return extra[idx];
    }, { delay: 600 });
  },

  async rosterWithSubmissions(assignmentId) {
    return mockRequest(() => {
      const extra = loadExtraAssignments();
      const assignment = [...assignmentsSeed, ...extra].find((a) => a.id === assignmentId);
      if (!assignment) throw new Error("Assignment not found.");
      const subject = getSubjectById(assignment.subjectId);
      const classId = classes.find((c) => getTeacherById(assignment.teacherId)?.classIds?.includes(c.id))?.id || "c-12a";
      const roster = rosterForClass(classId);
      return {
        assignment: { ...assignment, subject },
        roster: roster.map((student) => ({ id: student.id, student, ...mockSubmissionFor(assignment, student) })),
      };
    }, { delay: 500 });
  },

  async gradeSubmission(assignmentId, studentId, { marksObtained, feedback, maxMarks }) {
    return mockRequest(() => {
      const store = loadGrades();
      const key = `${assignmentId}_${studentId}`;
      store[key] = {
        marksObtained,
        maxMarks,
        feedback,
        gradedDate: new Date().toISOString(),
        teacherName: "You",
      };
      saveGrades(store);
      return store[key];
    }, { delay: 500 });
  },

  async pendingGradingQueue(teacherId) {
    return mockRequest(() => {
      const extra = loadExtraAssignments();
      const teacherAssignments = [...assignmentsSeed, ...extra].filter((a) => a.teacherId === teacherId);
      const items = [];
      for (const a of teacherAssignments) {
        const classId = classes.find((c) => getTeacherById(a.teacherId)?.classIds?.includes(c.id))?.id || "c-12a";
        const roster = rosterForClass(classId);
        for (const student of roster) {
          const { status } = mockSubmissionFor(a, student);
          if (status === "submitted" || status === "late") {
            items.push({ assignment: a, subject: getSubjectById(a.subjectId), student, status });
          }
        }
      }
      return items.slice(0, 8);
    }, { delay: 500 });
  },

  async dashboardSummary(teacherId) {
    return mockRequest(() => {
      const teacher = getTeacherById(teacherId);
      const myClasses = classes.filter((c) => teacher?.classIds?.includes(c.id));
      const studentCount = myClasses.reduce((a, c) => a + c.studentCount, 0);
      const extra = loadExtraAssignments();
      const myAssignments = [...assignmentsSeed, ...extra].filter((a) => a.teacherId === teacherId);

      let pendingGrading = 0;
      for (const a of myAssignments) {
        const classId = myClasses[0]?.id || "c-12a";
        for (const student of rosterForClass(classId)) {
          const { status } = mockSubmissionFor(a, student);
          if (status === "submitted" || status === "late") pendingGrading++;
        }
      }

      return {
        classCount: myClasses.length,
        studentCount,
        assignmentCount: myAssignments.length,
        pendingGrading,
      };
    }, { delay: 500 });
  },

  async markAttendance(classId, subjectId, date, records) {
    return mockRequest(() => {
      const store = readStore(ATTENDANCE_KEY, {});
      const key = `${classId}_${subjectId}_${date}`;
      store[key] = records;
      writeStore(ATTENDANCE_KEY, store);
      return records;
    }, { delay: 500 });
  },

  async getAttendance(classId, subjectId, date) {
    return mockRequest(() => {
      const store = readStore(ATTENDANCE_KEY, {});
      return store[`${classId}_${subjectId}_${date}`] || null;
    }, { delay: 300 });
  },
};
