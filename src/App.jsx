// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import LoginPage from "./landing_page/login/LoginPage";
// import DashboardPI from "./landing_page/dashboard_pi/DashboardPI";
// import ProjectDivisionForm from "./landing_page/project_division_form/ProjectDivisionForm";
// import DivisionSummary from "./landing_page/division_summary/DivisionSummary";
// import NotFoundPage from "./NotFoundPage";
// import ProtectedRoute from "./components/ProtectedRoute";
// import NavBar from "./NavBar"
// import Footer from "./Footer"
// import { AuthProvider } from "./context/AuthContext";

// function App() {
//   return (
//     <BrowserRouter>
//     <AuthProvider>
//     <NavBar/>
//       <Routes>
//         <Route path="/" element={<LoginPage />} />
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute>
//               <DashboardPI />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/division/:projectId"
//           element={
//             <ProtectedRoute>
//               <ProjectDivisionForm />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/summary"
//           element={
//             <ProtectedRoute>
//               <DivisionSummary />
//             </ProtectedRoute>
//           }
//         />
//         <Route path="*" element={<NotFoundPage />} />
//       </Routes>
//       <Footer/>
//     </AuthProvider>
//     </BrowserRouter>
//   );
// }

// export default App;
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./landing_page/login/LoginPage";
import DashboardPI from "./landing_page/dashboard_pi/DashboardPI";
import DashboardRND from "./landing_page/dashboard_rnd/DashboardRND";
import DashboardDean from "./landing_page/dashboard_dean/DashboardDean";
import ProjectDivisionForm from "./landing_page/project_division_form/ProjectDivisionForm";
import DivisionSummary from "./landing_page/division_summary/DivisionSummary";
import NotFoundPage from "./NotFoundPage";
import ProtectedRoute from "./components/ProtectedRoute";
import NavBar from "./NavBar";
import Footer from "./Footer";
import { AuthProvider, useAuth } from "./context/AuthContext";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NavBar />
        <AppRoutes />
        <Footer />
      </AuthProvider>
    </BrowserRouter>
  );
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      {/* Redirect user based on their role */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            {user?.role === "PI" && <Navigate to="/dashboard/pi" replace />}
            {user?.role === "RND" && <Navigate to="/dashboard/rnd" replace />}
            {user?.role === "DEAN" && <Navigate to="/dashboard/dean" replace />}
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/pi"
        element={
          <ProtectedRoute>
            <DashboardPI />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/rnd"
        element={
          <ProtectedRoute>
            <DashboardRND />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/dean"
        element={
          <ProtectedRoute>
            <DashboardDean />
          </ProtectedRoute>
        }
      />

      <Route
        path="/division/:projectId"
        element={
          <ProtectedRoute>
            <ProjectDivisionForm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/summary"
        element={
          <ProtectedRoute>
            <DivisionSummary />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
