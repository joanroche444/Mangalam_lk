import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';

const Mangalam = lazy(() => import('./Mangalam'));
const Register = lazy(() => import('./pages/Register'));
const Login = lazy(() => import('./pages/UserLogin'));
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));

const HomeNew = lazy(() => import('./pages/dashboard/HomeNew'));
const Income = lazy(() => import('./pages/dashboard/Income'));
const Expense = lazy(() => import('./pages/dashboard/Expense'));
const IncomeForm = lazy(() => import('./pages/dashboard/IncomeForm'));
const PlanningDashboard = lazy(() => import('./pages/PlanningDashboard'));
const Guests = lazy(() => import('./pages/Guests'));
const Schedule = lazy(() => import('./pages/Schedule'));
const WeddingThemes = lazy(() => import('./pages/WeddingThemes'));
const ThemeDetails = lazy(() => import('./pages/ThemeDetails'));
const CreateWeddingProject = lazy(() => import('./pages/CreateWeddingProject'));
const SeatingPage = lazy(() => import('./pages/SeatingPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const VendorDirectory = lazy(() => import('./pages/VendorDirectory'));
const VendorDashboard = lazy(() => import('./pages/vendor/VendorDashboard'));
const VendorProfile = lazy(() => import('./pages/vendor/VendorProfile'));

function App() {
  return (
    <Router>
      <Suspense fallback={
          <div className="flex items-center justify-center min-h-screen bg-[#f9efe7]">
            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full border-4 border-[#e0c9c3] border-t-[#b06a5d] animate-spin" />
              <p className="text-sm text-[#b06a5d] font-medium">Loading…</p>
            </div>
          </div>
        }>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Mangalam />} />
          <Route path="/signup" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />

          {/* Protected */}
          <Route path="/dashboard" element={<PrivateRoute><HomeNew /></PrivateRoute>} />
          <Route path="/planning" element={<PrivateRoute><PlanningDashboard /></PrivateRoute>} />
          <Route path="/guests" element={<PrivateRoute><Guests /></PrivateRoute>} />
          <Route path="/schedule" element={<PrivateRoute><Schedule /></PrivateRoute>} />
          <Route path="/seating" element={<PrivateRoute><SeatingPage /></PrivateRoute>} />
          <Route path="/income" element={<PrivateRoute><Income /></PrivateRoute>} />
          <Route path="/expense" element={<PrivateRoute><Expense /></PrivateRoute>} />
          <Route path="/themes" element={<PrivateRoute><WeddingThemes /></PrivateRoute>} />
          <Route path="/themes/:id" element={<PrivateRoute><ThemeDetails /></PrivateRoute>} />
          <Route path="/create-wedding-project" element={<PrivateRoute><CreateWeddingProject /></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />
          <Route path="/IncomeForm" element={<PrivateRoute><IncomeForm /></PrivateRoute>} />
          <Route path="/vendors" element={<PrivateRoute><VendorDirectory /></PrivateRoute>} />

          {/* Vendor portal */}
          <Route path="/vendor-dashboard" element={<PrivateRoute><VendorDashboard /></PrivateRoute>} />
          <Route path="/vendor/profile" element={<PrivateRoute><VendorProfile /></PrivateRoute>} />
          <Route path="/vendor/services" element={<PrivateRoute><VendorProfile /></PrivateRoute>} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
