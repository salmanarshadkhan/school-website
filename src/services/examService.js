import { mockRequest } from "./api";
import { upcomingExams, previousExamResults } from "../data/exams";
import { getSubjectById } from "../data/subjects";
import { percentage, gradeLetter } from "../utils/format";

export const examService = {
  async upcoming() {
    return mockRequest(
      () =>
        [...upcomingExams]
          .sort((a, b) => new Date(a.date) - new Date(b.date))
          .map((e) => ({ ...e, subject: getSubjectById(e.subjectId) })),
      { delay: 450 }
    );
  },

  async previousResults() {
    return mockRequest(
      () =>
        [...previousExamResults]
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .map((r) => {
            const pct = percentage(r.obtainedMarks, r.totalMarks);
            return { ...r, subject: getSubjectById(r.subjectId), percentage: pct, grade: gradeLetter(pct) };
          }),
      { delay: 450 }
    );
  },
};
