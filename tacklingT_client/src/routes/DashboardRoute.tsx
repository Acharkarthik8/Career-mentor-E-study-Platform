
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getRoleId } from "../utils/LocalStorageUtil";
import Dashboard from "../pages/Dashboard/dashboard";
import CourseViewerApp from "../pages/viewCourse/CourseViewApp";

const DashboardRouter = () => {
  const { user, loading } = useAuth();

  if (loading) return <p>Loading...</p>;

  if (!user) return <Navigate to="/signin" replace />;

  switch (getRoleId()) {
    case 1: 
    case 2:
      return <Dashboard />;
    case 3: // Instructor
      return <CourseViewerApp />;
    default:
      return <Navigate to="/dashboard/unauthorized" replace />;
  }
};

export default DashboardRouter;
