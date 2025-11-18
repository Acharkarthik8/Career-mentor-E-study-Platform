import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
const SignIn = lazy(() => import("../pages/AuthPages/SignIn"));
const SignUp = lazy(() => import("../pages/AuthPages/SignUp"));
const NotFound = lazy(() => import("../pages/OtherPage/NotFound"));
const UserProfiles = lazy(() => import("../pages/UserProfiles"));
const Videos = lazy(() => import("../pages/UiElements/Videos"));
const Images = lazy(() => import("../pages/UiElements/Images"));
const Alerts = lazy(() => import("../pages/UiElements/Alerts"));
const Badges = lazy(() => import("../pages/UiElements/Badges"));
const Avatars = lazy(() => import("../pages/UiElements/Avatars"));
const Buttons = lazy(() => import("../pages/UiElements/Buttons"));
const LineChart = lazy(() => import("../pages/Charts/LineChart"));
const BarChart = lazy(() => import("../pages/Charts/BarChart"));
const Calendar = lazy(() => import("../pages/Calendar"));
const BasicTables = lazy(() => import("../pages/Tables/BasicTables"));
const FormElements = lazy(() => import("../pages/Forms/FormElements"));
const Blank = lazy(() => import("../pages/Blank"));
const HomePage = lazy(() => import("../pages/HomePage"));
const CourseManagement = lazy(() => import("../pages/courseManagement/CourseManagement"));
const CourseViewerApp = lazy(() => import("../pages/viewCourse/CourseViewApp"));
const WorksheetAnswersList = lazy(() => import("../pages/viewCourse/WorkSheetAnswer/WorkSheetAnswerListPage"));
const DynamicTable = lazy(() => import("../pages/Tables/DynamicTable"));
const Dashboard = lazy(() => import("../pages/Dashboard/dashboard"))


import { useAuth } from "../context/AuthContext";
import AppLayout from "../layout/AppLayout";
import { ScrollToTop } from "../components/common/ScrollToTop";
import DashboardRouter from "./DashboardRoute";
import ViewCourseFilms from "../pages/ViewCourseFilms";
// import DynamicTable from "../pages/Tables/DynamicTable";




// Loading Component
function LoadingScreen() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <div className="text-center">
                <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-600">Loading...</p>
            </div>
        </div>
    );
}

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, loading } = useAuth();
    // console.log("ProtectedRoute");


    if (loading) {
        return <LoadingScreen />;
    }

    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
}

// Role-based Route Component
function RoleBasedRoute({
    children,
    allowedRoles
}: {
    children: React.ReactNode;
    allowedRoles: number[];
    }) {
    const { user, hasRole, loading } = useAuth();

    if (loading) {
        return <LoadingScreen />;
    }

    if (!user || !hasRole(allowedRoles)) {
        return <Navigate to="/dashboard/unauthorized" replace />;
    }

    return <>{children}</>;
}

// Public Route
function PublicRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return <LoadingScreen />;
    }

    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    return <>{children}</>;
}

export default function AppRoute() {
    return (
        <Router>
            <ScrollToTop />
            <Suspense fallback={<LoadingScreen />}>
            <Routes>
                {/* Landing/Home Page - Public */}
                <Route path="/" element={<HomePage />} />

                {/* Auth Routes - Only accessible when not logged in */}
                <Route
                    path="/signin"
                    element={
                        <PublicRoute>
                            <SignIn />
                        </PublicRoute>
                    }
                />
                <Route
                    path="/signup"
                    element={
                        <PublicRoute>
                            <SignUp />
                        </PublicRoute>
                    }
                />

                {/* Dashboard Layout - Protected Routes */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <AppLayout />
                        </ProtectedRoute>
                    }
                >
                    {/* Dashboard Home */}
                        <Route index element={<DashboardRouter />} />

                    {/* Profile - All authenticated users */}
                    <Route path="profile" element={<UserProfiles />} />

                    {/* Calendar - All authenticated users */}
                    <Route path="work-sheet" element={<WorksheetAnswersList />} />
                        <Route path="films" element={<ViewCourseFilms />} />

                    <Route path="manage-course" element={<CourseManagement />} />


                    {/* <Route path="view-course" element={<CourseViewerApp />} /> */}

                    {/* Add Course - Only for Admin (roleId: 1) and Instructor (roleId: 2) */}
                    {/* <Route
                        path="add-course"
                        element={
                            <RoleBasedRoute allowedRoles={[1, 2]}>
                                <AddCourse />
                            </RoleBasedRoute>
                        }
                    /> */}

                    <Route
                        path="manage-country"
                        element={
                            <RoleBasedRoute allowedRoles={[1, 2]}>
                                <DynamicTable title={"Manage Country"} children={"Home"} entityType={"Country"} />
                            </RoleBasedRoute>
                        }
                    />

                    <Route
                        path="manage-state"
                        element={
                            <RoleBasedRoute allowedRoles={[1, 2]}>
                                <DynamicTable title={"Manage State"} children={"Home"} entityType={"State"} />
                            </RoleBasedRoute>
                        }
                    />

                    <Route
                        path="manage-city"
                        element={
                            <RoleBasedRoute allowedRoles={[1, 2]}>
                                <DynamicTable title={"Manage City"} children={"Home"} entityType={"City"} />
                            </RoleBasedRoute>
                        }
                    />

                    <Route
                        path="manage-language"
                        element={
                            <RoleBasedRoute allowedRoles={[1, 2]}>
                                <DynamicTable title={"Manage language"} children={"Home"} entityType={"Language"} />
                            </RoleBasedRoute>
                        }
                    />

                    <Route
                        path="manage-users"
                        element={
                            <RoleBasedRoute allowedRoles={[1, 2]}>
                                <DynamicTable title={"Manage users"} children={"Home"} entityType={"User"} />
                            </RoleBasedRoute>
                        }
                    />
                    {/* Forms - Admin only (roleId: 1) */}
                    <Route
                        path="form-elements"
                        element={
                            <RoleBasedRoute allowedRoles={[1]}>
                                <FormElements />
                            </RoleBasedRoute>
                        }
                    />

                    {/* Tables - Admin and Manager (roleId: 1, 3) */}
                    <Route
                        path="basic-tables"
                        element={
                            <RoleBasedRoute allowedRoles={[1, 3]}>
                                <BasicTables />
                            </RoleBasedRoute>
                        }
                    />

                    {/* UI Elements - All authenticated users */}
                    <Route path="alerts" element={<Alerts />} />
                    <Route path="avatars" element={<Avatars />} />
                    <Route path="badge" element={<Badges />} />
                    <Route path="buttons" element={<Buttons />} />
                    <Route path="images" element={<Images />} />
                    <Route path="videos" element={<Videos />} />

                    {/* Charts - Admin and Analyst (roleId: 1, 4) */}
                    <Route
                        path="line-chart"
                        element={
                            <RoleBasedRoute allowedRoles={[1, 4]}>
                                <LineChart />
                            </RoleBasedRoute>
                        }
                    />
                    <Route
                        path="bar-chart"
                        element={
                            <RoleBasedRoute allowedRoles={[1, 4]}>
                                <BarChart />
                            </RoleBasedRoute>
                        }
                    />

                    {/* Blank Page - All authenticated users */}
                    <Route path="blank" element={<Blank />} />

                    {/* Unauthorized Page */}
                    <Route path="unauthorized" element={<Unauthorized />} />
                </Route>

                {/* Fallback Route */}
                <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
        </Router>
    );
}

// Unauthorized Component
function Unauthorized() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
            <div className="text-center">
                <h1 className="text-6xl font-bold text-red-600 mb-4">403</h1>
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                    Access Denied
                </h2>
                <p className="text-gray-600 mb-8">
                    You don't have permission to access this page.
                </p>
                <a
                    href="/dashboard"
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                    Go to Dashboard
                </a>
            </div>
        </div>
    );
}