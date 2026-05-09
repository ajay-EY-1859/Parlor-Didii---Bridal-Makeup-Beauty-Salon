import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';

import AdminLayout from './pages/admin/AdminLayout';
import AdminOverview from './pages/admin/AdminOverview';
import AdminBookings from './pages/admin/AdminBookings';
import AdminSocialLinks from './pages/admin/AdminSocialLinks';
import AdminSiteSettings from './pages/admin/AdminSiteSettings';
import AdminEmployees from './pages/admin/AdminEmployees';
import AdminCustomers from './pages/admin/AdminCustomers';

import CustomerLayout from './pages/customer/CustomerLayout';
import CustomerOverview from './pages/customer/CustomerOverview';
import BookAppointment from './pages/customer/BookAppointment';
import MyBookings from './pages/customer/MyBookings';
import CustomerProfile from './pages/customer/CustomerProfile';

import EmployeeLayout from './pages/employee/EmployeeLayout';
import EmployeeOverview from './pages/employee/EmployeeOverview';
import EmployeeBookings from './pages/employee/EmployeeBookings';
import EmployeeSchedule from './pages/employee/EmployeeSchedule';
import EmployeeProfile from './pages/employee/EmployeeProfile';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: { fontFamily: 'Poppins, sans-serif', fontSize: '14px' },
            success: { iconTheme: { primary: '#EC407A', secondary: '#fff' } },
          }}
        />
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin Dashboard */}
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminLayout /></ProtectedRoute>}>
            <Route index element={<AdminOverview />} />
            <Route path="bookings" element={<AdminBookings />} />
            <Route path="social-links" element={<AdminSocialLinks />} />
            <Route path="site-settings" element={<AdminSiteSettings />} />
            <Route path="employees" element={<AdminEmployees />} />
            <Route path="customers" element={<AdminCustomers />} />
          </Route>

          {/* Customer Dashboard */}
          <Route path="/customer" element={<ProtectedRoute allowedRoles={['customer']}><CustomerLayout /></ProtectedRoute>}>
            <Route index element={<CustomerOverview />} />
            <Route path="book" element={<BookAppointment />} />
            <Route path="bookings" element={<MyBookings />} />
            <Route path="profile" element={<CustomerProfile />} />
          </Route>

          {/* Employee Dashboard */}
          <Route path="/employee" element={<ProtectedRoute allowedRoles={['employee']}><EmployeeLayout /></ProtectedRoute>}>
            <Route index element={<EmployeeOverview />} />
            <Route path="bookings" element={<EmployeeBookings />} />
            <Route path="schedule" element={<EmployeeSchedule />} />
            <Route path="profile" element={<EmployeeProfile />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
