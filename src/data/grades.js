// Term-level grade breakdown per subject. Percentage/letter grade are derived
// at render time from totals rather than stored, so they can never drift out
// of sync with the underlying component marks.
export const subjectGrades = [
  {
    subjectId: "sub-math",
    components: [
      { name: "Assignments", total: 20, obtained: 18 },
      { name: "Class Quizzes", total: 10, obtained: 8 },
      { name: "Midterm Exam", total: 30, obtained: 26 },
      { name: "Final Exam", total: 40, obtained: 36 },
    ],
  },
  {
    subjectId: "sub-eng",
    components: [
      { name: "Assignments", total: 20, obtained: 16 },
      { name: "Class Quizzes", total: 10, obtained: 9 },
      { name: "Midterm Exam", total: 30, obtained: 25 },
      { name: "Final Exam", total: 40, obtained: 31 },
    ],
  },
  {
    subjectId: "sub-cs",
    components: [
      { name: "Assignments", total: 20, obtained: 19 },
      { name: "Practical / Labs", total: 10, obtained: 9 },
      { name: "Midterm Project", total: 30, obtained: 28 },
      { name: "Final Exam", total: 40, obtained: 38 },
    ],
  },
  {
    subjectId: "sub-phy",
    components: [
      { name: "Assignments", total: 20, obtained: 17 },
      { name: "Lab Reports", total: 10, obtained: 8 },
      { name: "Midterm Exam", total: 30, obtained: 27 },
      { name: "Final Exam", total: 40, obtained: 34 },
    ],
  },
  {
    subjectId: "sub-chem",
    components: [
      { name: "Assignments", total: 20, obtained: 15 },
      { name: "Lab Reports", total: 10, obtained: 8 },
      { name: "Midterm Exam", total: 30, obtained: 24 },
      { name: "Final Exam", total: 40, obtained: 31 },
    ],
  },
];

export function subjectTotals(sg) {
  const total = sg.components.reduce((a, c) => a + c.total, 0);
  const obtained = sg.components.reduce((a, c) => a + c.obtained, 0);
  return { total, obtained };
}
