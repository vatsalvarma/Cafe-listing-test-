import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import DashboardLayout from './components/dashboard/DashboardLayout';
import ListingDetails from './pages/ListingDetails';
import DashboardOverview from './components/dashboard/DashboardOverview';
import LeadManagement from './components/dashboard/LeadManagement';
import SellCafeWizard from './pages/SellCafeWizard';
import BuyerDashboard from './components/dashboard/BuyerDashboard';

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
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/sell" element={<SellCafeWizard />} />
          <Route path="/listing/:id" element={<ListingDetails />} />
        </Route>

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<SellerDashboardLayout />}>
          <Route index element={<DashboardOverview />} />
          <Route path="leads" element={<LeadManagement />} />
          <Route path="*" element={<div className="flex items-center justify-center h-full text-gray-500">Coming Soon</div>} />
        </Route>

        <Route path="/buyer" element={<BuyerDashboardLayout />}>
          <Route index element={<BuyerDashboard />} />
          <Route path="*" element={<div className="flex items-center justify-center h-full text-gray-500">Coming Soon</div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
