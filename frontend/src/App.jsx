import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/landing/home";
import EventPage from "./pages/event/EventPage";
import EventDetailPage from "./pages/event/EventDetailPage";
import RoutinePage from "./pages/routine/RoutinePage";
import GalleryPage from "./pages/gallery/GalleryPage";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AdminEventsPage from "./pages/admin/AdminEventsPage";
import AdminEventCreatePage from "./pages/admin/AdminEventCreatePage";
import AdminRoutinesPage from "./pages/admin/AdminRoutinesPage";
import AdminRoutineCreatePage from "./pages/admin/AdminRoutineCreatePage";
import AdminGalleryPage from "./pages/admin/AdminGalleryPage";
import AdminMembersPage from "./pages/admin/AdminMembersPage";

const LAST_ROUTE_KEY = "wl_last_route";
const VALID_PATHS = new Set([
  "/",
  "/event",
  "/rutinan",
  "/galeri",
  "/login",
  "/register",
  "/admin",
  "/admin/event",
  "/admin/event/baru",
  "/admin/rutinan",
  "/admin/rutinan/baru",
  "/admin/galeri",
  "/admin/member",
]);

function isValidPath(path) {
  return VALID_PATHS.has(path) || path.startsWith("/event/");
}

function LastRouteTracker() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (isValidPath(pathname)) {
      sessionStorage.setItem(LAST_ROUTE_KEY, pathname);
    }
  }, [pathname]);

  return null;
}

function FallbackRedirect() {
  const lastRoute = sessionStorage.getItem(LAST_ROUTE_KEY);
  const target = lastRoute && isValidPath(lastRoute) ? lastRoute : "/";
  return <Navigate to={target} replace />;
}

function App() {
  return (
    <BrowserRouter>
      <LastRouteTracker />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/event" element={<EventPage />} />
        <Route path="/event/:id" element={<EventDetailPage />} />
        <Route path="/rutinan" element={<RoutinePage />} />
        <Route path="/galeri" element={<GalleryPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="/admin/event" element={<AdminEventsPage />} />
        <Route path="/admin/event/baru" element={<AdminEventCreatePage />} />
        <Route path="/admin/rutinan" element={<AdminRoutinesPage />} />
        <Route path="/admin/rutinan/baru" element={<AdminRoutineCreatePage />} />
        <Route path="/admin/galeri" element={<AdminGalleryPage />} />
        <Route path="/admin/member" element={<AdminMembersPage />} />
        <Route path="*" element={<FallbackRedirect />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
