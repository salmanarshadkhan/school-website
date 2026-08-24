import { mockRequest } from "./api";
import { subjectGrades, subjectTotals } from "../data/grades";
import { getSubjectById } from "../data/subjects";
import { assignments as assignmentsSeed } from "../data/assignments";
import { submissionsSeed } from "../data/submissions";
import { readStore } from "../utils/storage";
import { percentage, gradeLetter, gradeRemark } from "../utils/format";

function loadSubmissions() {
  return readStore("submissions", submissionsSeed);
}

function enrichSubject(sg) {
  const { total, obtained } = subjectTotals(sg);
  const pct = percentage(obtained, total);
  return {
    subjectId: sg.subjectId,
    subject: getSubjectById(sg.subjectId),
    components: sg.components,
    totalMarks: total,
    obtainedMarks: obtained,
    percentage: pct,
    grade: gradeLetter(pct),
    remark: gradeRemark(pct),
  };
}

export const gradeService = {
  async listSubjectGrades() {
    return mockRequest(() => subjectGrades.map(enrichSubject), { delay: 500 });
  },

  async getSubjectGrade(subjectId) {
    return mockRequest(() => {
      const sg = subjectGrades.find((s) => s.subjectId === subjectId);
      if (!sg) throw new Error("Grades not found for this subject.");
      return enrichSubject(sg);
    }, { delay: 400 });
  },

  async overallPerformance() {
    return mockRequest(() => {
      const enriched = subjectGrades.map(enrichSubject);
      const totalObtained = enriched.reduce((a, s) => a + s.obtainedMarks, 0);
      const totalMax = enriched.reduce((a, s) => a + s.totalMarks, 0);
      const overallPct = percentage(totalObtained, totalMax);
      const sorted = [...enriched].sort((a, b) => b.percentage - a.percentage);
      return {
        overallPercentage: overallPct,
        overallGrade: gradeLetter(overallPct),
        totalSubjects: enriched.length,
        highest: sorted[0],
        lowest: sorted[sorted.length - 1],
        subjects: enriched,
      };
    }, { delay: 500 });
  },

  async recentGrades(limit = 3) {
    return mockRequest(() => {
      const submissions = loadSubmissions();
      return assignmentsSeed
        .map((a) => ({ assignment: a, submission: submissions[a.id] }))
        .filter((x) => x.submission?.grade)
        .sort((a, b) => new Date(b.submission.grade.gradedDate) - new Date(a.submission.grade.gradedDate))
        .slice(0, limit)
        .map(({ assignment, submission }) => {
          const pct = percentage(submission.grade.marksObtained, submission.grade.maxMarks);
          return {
            assignmentId: assignment.id,
            subject: getSubjectById(assignment.subjectId),
            title: assignment.title,
            marksObtained: submission.grade.marksObtained,
            maxMarks: submission.grade.maxMarks,
            percentage: pct,
            remark: gradeRemark(pct),
            gradedDate: submission.grade.gradedDate,
          };
        });
    }, { delay: 450 });
  },
};
