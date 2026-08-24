export const subjects = [
  { id: "sub-math", name: "Mathematics", code: "MATH-12", color: "primary", teacherId: "t-1" },
  { id: "sub-eng", name: "English", code: "ENG-12", color: "info", teacherId: "t-2" },
  { id: "sub-cs", name: "Computer Science", code: "CS-12", color: "accent", teacherId: "t-3" },
  { id: "sub-phy", name: "Physics", code: "PHY-12", color: "orange", teacherId: "t-4" },
  { id: "sub-chem", name: "Chemistry", code: "CHEM-12", color: "success", teacherId: "t-5" },
];

export function getSubjectById(id) {
  return subjects.find((s) => s.id === id);
}
