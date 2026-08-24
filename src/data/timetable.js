export const timeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00"];
export const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

// entries: one row per (day, time). subjectId === null marks a break.
export const timetableEntries = [
  { day: "Monday", time: "08:00", subjectId: "sub-math", room: "Room 12-A" },
  { day: "Monday", time: "09:00", subjectId: "sub-eng", room: "Room 12-A" },
  { day: "Monday", time: "10:00", subjectId: "sub-cs", room: "Computer Lab 1" },
  { day: "Monday", time: "11:00", subjectId: null, label: "Lunch Break" },
  { day: "Monday", time: "12:00", subjectId: "sub-phy", room: "Physics Lab" },
  { day: "Monday", time: "13:00", subjectId: "sub-chem", room: "Room 12-A" },

  { day: "Tuesday", time: "08:00", subjectId: "sub-eng", room: "Room 12-A" },
  { day: "Tuesday", time: "09:00", subjectId: "sub-math", room: "Room 12-A" },
  { day: "Tuesday", time: "10:00", subjectId: "sub-phy", room: "Physics Lab" },
  { day: "Tuesday", time: "11:00", subjectId: null, label: "Lunch Break" },
  { day: "Tuesday", time: "12:00", subjectId: "sub-cs", room: "Computer Lab 1" },
  { day: "Tuesday", time: "13:00", subjectId: "sub-chem", room: "Chemistry Lab" },

  { day: "Wednesday", time: "08:00", subjectId: "sub-cs", room: "Computer Lab 2" },
  { day: "Wednesday", time: "09:00", subjectId: "sub-phy", room: "Physics Lab" },
  { day: "Wednesday", time: "10:00", subjectId: "sub-chem", room: "Chemistry Lab" },
  { day: "Wednesday", time: "11:00", subjectId: null, label: "Lunch Break" },
  { day: "Wednesday", time: "12:00", subjectId: "sub-math", room: "Room 12-A" },
  { day: "Wednesday", time: "13:00", subjectId: "sub-eng", room: "Room 12-A" },

  { day: "Thursday", time: "08:00", subjectId: "sub-phy", room: "Physics Lab" },
  { day: "Thursday", time: "09:00", subjectId: "sub-cs", room: "Computer Lab 1" },
  { day: "Thursday", time: "10:00", subjectId: "sub-eng", room: "Room 12-A" },
  { day: "Thursday", time: "11:00", subjectId: null, label: "Lunch Break" },
  { day: "Thursday", time: "12:00", subjectId: "sub-chem", room: "Chemistry Lab" },
  { day: "Thursday", time: "13:00", subjectId: "sub-math", room: "Room 12-A" },

  { day: "Friday", time: "08:00", subjectId: "sub-math", room: "Room 12-A" },
  { day: "Friday", time: "09:00", subjectId: "sub-eng", room: "Room 12-A" },
  { day: "Friday", time: "10:00", subjectId: "sub-chem", room: "Chemistry Lab" },
  { day: "Friday", time: "11:00", subjectId: null, label: "Jumma Break" },
  { day: "Friday", time: "12:00", subjectId: "sub-cs", room: "Computer Lab 1" },
];
