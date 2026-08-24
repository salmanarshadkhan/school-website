import { mockRequest } from "./api";
import { subjectAttendance, attendanceLog, overallAttendancePercent } from "../data/attendance";
import { getSubjectById } from "../data/subjects";
import { percentage } from "../utils/format";

export const attendanceService = {
  async overview() {
    return mockRequest(() => {
      const subjects = subjectAttendance.map((s) => ({
        ...s,
        subject: getSubjectById(s.subjectId),
        percentage: percentage(s.present, s.present + s.absent),
      }));
      return {
        overallPercentage: overallAttendancePercent(),
        subjects,
      };
    }, { delay: 450 });
  },

  async calendar() {
    return mockRequest(() => attendanceLog, { delay: 400 });
  },
};
