import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CampusPlateIntro } from './pages/CampusPlateIntro';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { HostelPlaceholder } from './portals/hostel/HostelPlaceholder';
import { StudentProvider } from './portals/student/StudentContext';
import { StudentHome } from './portals/student/StudentHome';
import { StudentLayout } from './portals/student/StudentLayout';
import { StudentNotFound } from './portals/student/StudentNotFound';
import { StudentOrderDetail } from './portals/student/StudentOrderDetail';
import { StudentOrders } from './portals/student/StudentOrders';
import { StudentProfile } from './portals/student/StudentProfile';
import { StudentRestaurantMenu } from './portals/student/StudentRestaurantMenu';
import { StudentRestaurants } from './portals/student/StudentRestaurants';
import { StudentServices } from './portals/student/StudentServices';
import { StudentWallet } from './portals/student/StudentWallet';
import { StudentWelcome } from './portals/student/StudentWelcome';
import { SwiggyPlaceholder } from './portals/swiggy/SwiggyPlaceholder';
import { AuthProvider } from './shared/auth/AuthContext';
import { RoleGuard } from './shared/auth/RoleGuard';
import { ToastProvider } from './shared/ui';

export function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/campus-plate" element={<CampusPlateIntro />} />
            <Route path="/login" element={<Login />} />

            <Route
              path="/student"
              element={
                <RoleGuard allowedRoles={['student']}>
                  <StudentProvider>
                    <StudentLayout />
                  </StudentProvider>
                </RoleGuard>
              }
            >
              <Route index element={<StudentHome />} />
              <Route path="restaurants" element={<StudentRestaurants />} />
              <Route path="restaurants/:id" element={<StudentRestaurantMenu />} />
              <Route path="orders" element={<StudentOrders />} />
              <Route path="orders/:id" element={<StudentOrderDetail />} />
              <Route path="wallet" element={<StudentWallet />} />
              <Route path="services" element={<StudentServices />} />
              <Route path="profile" element={<StudentProfile />} />
              <Route path="welcome" element={<StudentWelcome />} />
              <Route path="*" element={<StudentNotFound />} />
            </Route>

            <Route
              path="/hostel"
              element={
                <RoleGuard allowedRoles={['hostel_admin']}>
                  <HostelPlaceholder />
                </RoleGuard>
              }
            />

            <Route
              path="/swiggy"
              element={
                <RoleGuard allowedRoles={['swiggy_partner']}>
                  <SwiggyPlaceholder />
                </RoleGuard>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
