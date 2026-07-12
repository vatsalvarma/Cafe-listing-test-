import { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import DashboardLayout from './components/dashboard/DashboardLayout';
import ListingDetails from './pages/ListingDetails';
import DashboardOverview from './components/dashboard/DashboardOverview';
import LeadManagement from './components/dashboard/LeadManagement';
import SellCafeWizard from './pages/SellCafeWizard';
import BuyerDashboard from './components/dashboard/BuyerDashboard';
import ExploreListings from './pages/ExploreListings';
import Favorites from './components/dashboard/Favorites';
import Notifications from './components/dashboard/Notifications';
import Profile from './components/dashboard/Profile';
import Verification from './components/dashboard/Verification';
import Subscription from './components/dashboard/Subscription';
import Settings from './components/dashboard/Settings';

// Layout for public pages
const PublicLayout = () => (
  <div className="min-h-screen bg-dark-900 text-gray-100 selection:bg-primary/30">
    <Navbar />
    <main>
      <Outlet />
    </main>
  </div>
);

// Layout for dashboard pages
const SellerDashboardLayout = () => (
  <div className="bg-dark-900 text-gray-100 selection:bg-primary/30">
    <DashboardLayout role="seller">
      <Outlet />
    </DashboardLayout>
  </div>
);

const BuyerDashboardLayout = () => (
  <div className="bg-dark-900 text-gray-100 selection:bg-primary/30">
    <DashboardLayout role="buyer">
      <Outlet />
    </DashboardLayout>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<ExploreListings />} />
          <Route path="/sell" element={<SellCafeWizard />} />
          <Route path="/listing/:id" element={<ListingDetails />} />
        </Route>

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<SellerDashboardLayout />}>
          <Route index element={<DashboardOverview />} />
          <Route path="leads" element={<LeadManagement />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile />} />
          <Route path="verification" element={<Verification />} />
          <Route path="subscription" element={<Subscription />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<DashboardOverview />} />
        </Route>

        <Route path="/buyer" element={<BuyerDashboardLayout />}>
          <Route index element={<BuyerDashboard />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<BuyerDashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
