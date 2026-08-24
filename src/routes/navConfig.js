import {
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  GraduationCap,
  CalendarCheck,
  CalendarClock,
  FileText,
  Megaphone,
  Bell,
  User,
  Users,
  School,
  BarChart3,
  Settings,
} from "lucide-react";

export const studentNav = [
  { to: "/student/dashboard", label: "Dashboard", icon: LayoutDashboard, mobilePrimary: true },
  { to: "/student/subjects", label: "My Subjects", icon: BookOpen },
  { to: "/student/assignments", label: "Assignments", shortLabel: "Tasks", icon: ClipboardList, mobilePrimary: true },
  { to: "/student/grades", label: "Grades", icon: GraduationCap, mobilePrimary: true },
  { to: "/student/attendance", label: "Attendance", icon: CalendarCheck },
  { to: "/student/timetable", label: "Timetable", icon: CalendarClock },
  { to: "/student/exams", label: "Exams & Results", icon: FileText },
  { to: "/student/announcements", label: "Announcements", icon: Megaphone },
  { to: "/student/notifications", label: "Notifications", shortLabel: "Alerts", icon: Bell, mobilePrimary: true },
  { to: "/student/profile", label: "Profile", icon: User },
];

export const teacherNav = [
  { to: "/teacher/dashboard", label: "Dashboard", icon: LayoutDashboard, mobilePrimary: true },
  { to: "/teacher/classes", label: "My Classes", icon: School },
  { to: "/teacher/assignments", label: "Assignments", shortLabel: "Tasks", icon: ClipboardList, mobilePrimary: true },
  { to: "/teacher/grading", label: "Grading", icon: GraduationCap, mobilePrimary: true },
  { to: "/teacher/attendance", label: "Attendance", icon: CalendarCheck },
  { to: "/teacher/announcements", label: "Announcements", icon: Megaphone },
  { to: "/teacher/notifications", label: "Notifications", shortLabel: "Alerts", icon: Bell, mobilePrimary: true },
  { to: "/teacher/profile", label: "Profile", icon: User },
];

export const adminNav = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard, mobilePrimary: true },
  { to: "/admin/students", label: "Students", icon: Users, mobilePrimary: true },
  { to: "/admin/teachers", label: "Teachers", icon: School, mobilePrimary: true },
  { to: "/admin/classes", label: "Classes & Subjects", icon: BookOpen },
  { to: "/admin/announcements", label: "Announcements", icon: Megaphone },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3, mobilePrimary: true },
  { to: "/admin/settings", label: "Sessions & Settings", icon: Settings },
];

export function navForRole(role) {
  if (role === "teacher") return teacherNav;
  if (role === "admin") return adminNav;
  return studentNav;
}
