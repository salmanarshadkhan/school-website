export const teachers = [
  { id: "t-1", name: "Sir Imran Qureshi", email: "imran.qureshi@salmanschools.edu.pk", subjectIds: ["sub-math"], classIds: ["c-12a", "c-11a"] },
  { id: "t-2", name: "Ms. Ayesha Malik", email: "ayesha.malik@salmanschools.edu.pk", subjectIds: ["sub-eng"], classIds: ["c-12a"] },
  { id: "t-3", name: "Sir Bilal Hassan", email: "bilal.hassan@salmanschools.edu.pk", subjectIds: ["sub-cs"], classIds: ["c-12a", "c-12b"] },
  { id: "t-4", name: "Dr. Farah Siddiqui", email: "farah.siddiqui@salmanschools.edu.pk", subjectIds: ["sub-phy"], classIds: ["c-12a"] },
  { id: "t-5", name: "Ms. Sana Tariq", email: "sana.tariq@salmanschools.edu.pk", subjectIds: ["sub-chem"], classIds: ["c-12a"] },
];

export function getTeacherById(id) {
  return teachers.find((t) => t.id === id);
}
