import { lazy } from "react";
import RoleGuard from "./components/layout/RoleGuard.jsx";

const Login = lazy(() => import("./pages/auth/Login.jsx"));
const Register = lazy(() => import("./pages/auth/Register.jsx"));
const ForgotPassword = lazy(() => import("./pages/auth/ForgotPassword.jsx"));
const AdminDashboard = lazy(() =>
  import("./pages/dashboard/AdminDashboard.jsx")
);
const OrganizerDashboard = lazy(() =>
  import("./pages/dashboard/OrganizerDashboard.jsx")
);
const VendorDashboard = lazy(() =>
  import("./pages/dashboard/VendorDashboard.jsx")
);
const GuestDashboard = lazy(() =>
  import("./pages/dashboard/GuestDashboard.jsx")
);
const EventList = lazy(() => import("./pages/events/EventList.jsx"));
const EventDetails = lazy(() => import("./pages/events/EventDetails.jsx"));
const CreateEvent = lazy(() => import("./pages/events/CreateEvent.jsx"));
const EditEvent = lazy(() => import("./pages/events/EditEvent.jsx"));
const TaskBoard = lazy(() => import("./pages/tasks/TaskBoard.jsx"));
const VendorList = lazy(() => import("./pages/vendors/VendorList.jsx"));
const BudgetOverview = lazy(() => import("./pages/budgets/BudgetOverview.jsx"));
const GuestList = lazy(() => import("./pages/guests/GuestList.jsx"));
const NotificationCenter = lazy(() =>
  import("./pages/notifications/NotificationCenter.jsx")
);
const Profile = lazy(() => import("./pages/settings/Profile.jsx"));

const routes = [
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  { path: "/forgot-password", element: <ForgotPassword /> },
  {
    path: "/",
    element: (
      <RoleGuard>
        <AdminDashboard />
      </RoleGuard>
    ),
  },
  {
    path: "/organizer",
    element: (
      <RoleGuard allowed={["ADMIN", "ORGANIZER"]}>
        <OrganizerDashboard />
      </RoleGuard>
    ),
  },
  {
    path: "/vendor",
    element: (
      <RoleGuard allowed={["VENDOR"]}>
        <VendorDashboard />
      </RoleGuard>
    ),
  },
  {
    path: "/guest",
    element: (
      <RoleGuard allowed={["GUEST"]}>
        <GuestDashboard />
      </RoleGuard>
    ),
  },
  {
    path: "/events",
    element: (
      <RoleGuard allowed={["ADMIN", "ORGANIZER"]}>
        <EventList />
      </RoleGuard>
    ),
  },
  {
    path: "/events/new",
    element: (
      <RoleGuard allowed={["ADMIN", "ORGANIZER"]}>
        <CreateEvent />
      </RoleGuard>
    ),
  },
  {
    path: "/events/:id/edit",
    element: (
      <RoleGuard allowed={["ADMIN", "ORGANIZER"]}>
        <EditEvent />
      </RoleGuard>
    ),
  },
  {
    path: "/events/:id",
    element: (
      <RoleGuard allowed={["ADMIN", "ORGANIZER", "VENDOR", "GUEST"]}>
        <EventDetails />
      </RoleGuard>
    ),
  },
  {
    path: "/tasks",
    element: (
      <RoleGuard allowed={["ADMIN", "ORGANIZER"]}>
        <TaskBoard />
      </RoleGuard>
    ),
  },
  {
    path: "/vendors",
    element: (
      <RoleGuard allowed={["ADMIN", "ORGANIZER"]}>
        <VendorList />
      </RoleGuard>
    ),
  },
  {
    path: "/budgets",
    element: (
      <RoleGuard allowed={["ADMIN", "ORGANIZER"]}>
        <BudgetOverview />
      </RoleGuard>
    ),
  },
  {
    path: "/guests",
    element: (
      <RoleGuard allowed={["ADMIN", "ORGANIZER"]}>
        <GuestList />
      </RoleGuard>
    ),
  },
  {
    path: "/notifications",
    element: (
      <RoleGuard>
        <NotificationCenter />
      </RoleGuard>
    ),
  },
  {
    path: "/settings/profile",
    element: (
      <RoleGuard>
        <Profile />
      </RoleGuard>
    ),
  },
];

export default routes;
