import { mockRequest } from "./api";
import { overallAttendancePercent } from "../data/attendance";
import { assignments as assignmentsSeed } from "../data/assignments";
import { submissionsSeed } from "../data/submissions";
import { subjectGrades, subjectTotals } from "../data/grades";
import { upcomingExams } from "../data/exams";
import { subjects } from "../data/subjects";
import { readStore } from "../utils/storage";
import { percentage } from "../utils/format";
import { computeStatus } from "./assignmentService";

function loadSubmissions() {
  return readStore("submissions", submissionsSeed);
}

export const studentService = {
  async dashboardSummary() {
    return mockRequest(() => {
      const submissions = loadSubmissions();
      const pendingCount = assignmentsSeed.filter((a) => {
        const status = computeStatus(a, submissions[a.id]);
        return status === "pending" || status === "overdue" || status === "late";
      }).length;

      const totalObtained = subjectGrades.reduce((a, s) => a + subjectTotals(s).obtained, 0);
      const totalMax = subjectGrades.reduce((a, s) => a + subjectTotals(s).total, 0);

      return {
        attendancePercent: overallAttendancePercent(),
        pendingAssignments: pendingCount,
        averageGrade: percentage(totalObtained, totalMax),
        upcomingExamsCount: upcomingExams.length,
        currentClass: "Grade 12 — Section A",
        subjectsCount: subjects.length,
      };
    }, { delay: 500 });
  },

  async updateProfile(patch) {
    return mockRequest(() => patch, { delay: 600 });
  },
};
