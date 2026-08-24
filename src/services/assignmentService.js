import { mockRequest } from "./api";
import { assignments as assignmentsSeed, getAssignmentById } from "../data/assignments";
import { submissionsSeed } from "../data/submissions";
import { getSubjectById } from "../data/subjects";
import { getTeacherById } from "../data/teachers";
import { readStore, writeStore } from "../utils/storage";
import { isOverdue } from "../utils/format";

const STORE_KEY = "submissions";

function loadSubmissions() {
  return readStore(STORE_KEY, submissionsSeed);
}

function saveSubmissions(map) {
  writeStore(STORE_KEY, map);
}

export function computeStatus(assignment, submission) {
  if (submission?.grade) return "graded";
  if (submission && submission.isLate) return "late";
  if (submission) return "submitted";
  if (isOverdue(assignment.dueDate)) return "overdue";
  return "pending";
}

function enrich(assignment, submissions) {
  const submission = submissions[assignment.id] || null;
  return {
    ...assignment,
    subject: getSubjectById(assignment.subjectId),
    teacher: getTeacherById(assignment.teacherId),
    submission,
    status: computeStatus(assignment, submission),
  };
}

export const assignmentService = {
  async list(filters = {}) {
    return mockRequest(() => {
      const submissions = loadSubmissions();
      let items = assignmentsSeed.map((a) => enrich(a, submissions));

      if (filters.subjectId) items = items.filter((a) => a.subjectId === filters.subjectId);
      if (filters.status) items = items.filter((a) => a.status === filters.status);
      if (filters.search) {
        const q = filters.search.toLowerCase();
        items = items.filter(
          (a) => a.title.toLowerCase().includes(q) || a.subject?.name.toLowerCase().includes(q)
        );
      }

      items.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
      return items;
    }, { delay: 500 });
  },

  async get(id) {
    return mockRequest(() => {
      const assignment = getAssignmentById(id);
      if (!assignment) throw new Error("Assignment not found.");
      return enrich(assignment, loadSubmissions());
    }, { delay: 400 });
  },

  async submit(assignmentId, { file, comment, repoLink }) {
    return mockRequest(() => {
      const assignment = getAssignmentById(assignmentId);
      if (!assignment) throw new Error("Assignment not found.");
      const submissions = loadSubmissions();
      const submittedDate = new Date().toISOString();
      const record = {
        id: `sub-${Date.now()}`,
        assignmentId,
        submittedDate,
        isLate: isOverdue(assignment.dueDate),
        file: file ? { name: file.name, size: file.size } : null,
        comment: comment || "",
        repoLink: repoLink || "",
        grade: null,
      };
      submissions[assignmentId] = record;
      saveSubmissions(submissions);
      return enrich(assignment, submissions);
    }, { delay: 900 });
  },

  async upcomingForDashboard(limit = 3) {
    return mockRequest(() => {
      const submissions = loadSubmissions();
      return assignmentsSeed
        .map((a) => enrich(a, submissions))
        .filter((a) => a.status === "pending" || a.status === "overdue")
        .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
        .slice(0, limit);
    }, { delay: 450 });
  },
};
