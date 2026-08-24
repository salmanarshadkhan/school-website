import { mockRequest } from "./api";
import { timetableEntries, timeSlots, days } from "../data/timetable";
import { getSubjectById } from "../data/subjects";

export const timetableService = {
  async get() {
    return mockRequest(() => {
      const enriched = timetableEntries.map((e) => ({
        ...e,
        subject: e.subjectId ? getSubjectById(e.subjectId) : null,
      }));
      return { timeSlots, days, entries: enriched };
    }, { delay: 450 });
  },
};
