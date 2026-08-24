# Salman International School — Student LMS

A production-quality frontend for a school Learning Management System, built with React + Vite + Tailwind CSS v4. Supports three roles (Student, Teacher, Admin) with role-based routing, a full assignment submission workflow, grading, attendance, timetable, exams, announcements, and notifications.

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

### Demo accounts

| Role    | Email / Student ID                     | Password     |
| ------- | -------------------------------------- | ------------ |
| Student | `SSP-2026-001`                         | `student123` |
| Teacher | `imran.qureshi@salmanschools.edu.pk`   | `teacher123` |
| Admin   | `admin@salmanschools.edu.pk`           | `admin123`   |

The login page also has one-click buttons to fill each demo account.

## Scripts

```bash
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview the production build
npm run lint     # oxlint
```

## Project Structure

```text
src/
├── components/
│   ├── ui/             reusable primitives (Button, Input, Modal, Table, …)
│   ├── layout/         AppLayout, Sidebar, BottomNav, Header, PageHeader
│   ├── dashboard/      StatCard, charts, dashboard widgets
│   ├── assignments/    AssignmentCard, SubmissionForm, StatusBadge, …
│   ├── grades/         GradeSubmissionModal
│   ├── attendance/     AttendanceCalendar
│   ├── timetable/      TimetableGrid (desktop), TimetableDayView (mobile)
│   ├── announcements/  CategoryBadge, AnnouncementsManager
│   └── notifications/  NotificationIcon
├── pages/
│   ├── auth/           LoginPage, ForgotPasswordModal
│   ├── student/        dashboard, subjects, assignments, grades, attendance, …
│   ├── teacher/        dashboard, classes, assignments, grading, attendance, …
│   └── admin/          dashboard, students, teachers, classes, analytics, …
├── services/           API/service layer (see below)
├── context/            AuthContext, ToastContext
├── hooks/              useAsync
├── routes/             ProtectedRoute, RootRedirect, navConfig
├── data/               mock data (subjects, assignments, grades, …)
└── utils/              cn, format, storage
```

## Connecting a Real Backend

All data access goes through `src/services/*`. Components never call `axios` directly, so swapping in a real API means editing only the service layer.

1. Set `VITE_API_BASE_URL` in a `.env` file.
2. Flip `USE_MOCK` to `false` in `src/services/api.js`.
3. In each service, replace the `mockRequest(() => …)` bodies with `api.get(...)` / `api.post(...)` calls returning the same shapes.

`src/services/api.js` already configures the axios instance with:

- a request interceptor that attaches the JWT as `Authorization: Bearer <token>`
- a response interceptor that clears the token on `401` and emits an `auth:session-expired` event, which `AuthContext` listens for to log the user out and show a toast

Auth token/session handling lives in `src/services/authService.js` and `src/context/AuthContext.jsx`.

## Notes

- Mock writes (submissions, grades, attendance, new assignments/announcements) persist to `localStorage` so the prototype behaves statefully across reloads. Clearing site data resets to the seed fixtures in `src/data/`.
- Service calls run through `mockRequest`, which adds artificial latency so loading skeletons and error states are exercised the same way they will be against a real API.
- Tables render as real `<table>` elements from `sm` upward and collapse into stacked cards on mobile (`src/components/ui/Table.jsx`).
- Navigation is a sidebar on desktop and a bottom bar plus a "More" sheet on mobile, rather than a shrunken sidebar.
