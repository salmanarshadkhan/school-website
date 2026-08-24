import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import { ThemeProvider } from "./context/ThemeContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import RootRedirect from "./routes/RootRedirect";
import AppLayout from "./components/layout/AppLayout";
import SessionExpiredWatcher from "./components/layout/SessionExpiredWatcher";

import LoginPage from "./pages/auth/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";

import DashboardPage from "./pages/student/DashboardPage";
import SubjectsPage from "./pages/student/SubjectsPage";
import AssignmentsPage from "./pages/student/AssignmentsPage";
import AssignmentDetailPage from "./pages/student/AssignmentDetailPage";
import GradesPage from "./pages/student/GradesPage";
import GradeDetailPage from "./pages/student/GradeDetailPage";
import AttendancePage from "./pages/student/AttendancePage";
import TimetablePage from "./pages/student/TimetablePage";
import ExamsPage from "./pages/student/ExamsPage";
import AnnouncementsPage from "./pages/student/AnnouncementsPage";
import NotificationsPage from "./pages/student/NotificationsPage";
import ProfilePage from "./pages/student/ProfilePage";

import TeacherDashboardPage from "./pages/teacher/TeacherDashboardPage";
import TeacherClassesPage from "./pages/teacher/TeacherClassesPage";
import TeacherAssignmentsPage from "./pages/teacher/TeacherAssignmentsPage";
import TeacherAssignmentFormPage from "./pages/teacher/TeacherAssignmentFormPage";
import TeacherGradingPage from "./pages/teacher/TeacherGradingPage";
import TeacherSubmissionsPage from "./pages/teacher/TeacherSubmissionsPage";
import TeacherAttendancePage from "./pages/teacher/TeacherAttendancePage";
import TeacherAnnouncementsPage from "./pages/teacher/TeacherAnnouncementsPage";
import TeacherProfilePage from "./pages/teacher/TeacherProfilePage";

import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AdminStudentsPage from "./pages/admin/AdminStudentsPage";
import AdminTeachersPage from "./pages/admin/AdminTeachersPage";
import AdminClassesPage from "./pages/admin/AdminClassesPage";
import AdminAnnouncementsPage from "./pages/admin/AdminAnnouncementsPage";
import AdminAnalyticsPage from "./pages/admin/AdminAnalyticsPage";
import AdminSettingsPage from "./pages/admin/AdminSettingsPage";

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ToastProvider>
        <AuthProvider>
          <SessionExpiredWatcher />
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route path="/login" element={<LoginPage />} />

            <Route element={<ProtectedRoute allowedRoles={["student"]} />}>
              <Route path="/student" element={<AppLayout role="student" />}>
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="subjects" element={<SubjectsPage />} />
                <Route path="assignments" element={<AssignmentsPage />} />
                <Route path="assignments/:id" element={<AssignmentDetailPage />} />
                <Route path="grades" element={<GradesPage />} />
                <Route path="grades/:subjectId" element={<GradeDetailPage />} />
                <Route path="attendance" element={<AttendancePage />} />
                <Route path="timetable" element={<TimetablePage />} />
                <Route path="exams" element={<ExamsPage />} />
                <Route path="announcements" element={<AnnouncementsPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="profile" element={<ProfilePage />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["teacher"]} />}>
              <Route path="/teacher" element={<AppLayout role="teacher" />}>
                <Route path="dashboard" element={<TeacherDashboardPage />} />
                <Route path="classes" element={<TeacherClassesPage />} />
                <Route path="assignments" element={<TeacherAssignmentsPage />} />
                <Route path="assignments/new" element={<TeacherAssignmentFormPage />} />
                <Route path="assignments/:id/edit" element={<TeacherAssignmentFormPage />} />
                <Route path="assignments/:id/submissions" element={<TeacherSubmissionsPage />} />
                <Route path="grading" element={<TeacherGradingPage />} />
                <Route path="attendance" element={<TeacherAttendancePage />} />
                <Route path="announcements" element={<TeacherAnnouncementsPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="profile" element={<TeacherProfilePage />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route path="/admin" element={<AppLayout role="admin" />}>
                <Route path="dashboard" element={<AdminDashboardPage />} />
                <Route path="students" element={<AdminStudentsPage />} />
                <Route path="teachers" element={<AdminTeachersPage />} />
                <Route path="classes" element={<AdminClassesPage />} />
                <Route path="announcements" element={<AdminAnnouncementsPage />} />
                <Route path="analytics" element={<AdminAnalyticsPage />} />
                <Route path="settings" element={<AdminSettingsPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="profile" element={<TeacherProfilePage />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
