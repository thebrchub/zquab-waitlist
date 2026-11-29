import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CTAFooter from './components/CTAFooter';

import Home from './pages/Home';
import LoginPage from './pages/LoginPage';
import OnboardingPage from './pages/OnboardingPage';
import CreatorWaitlist from './pages/CreatorWaitlist';
import UserWaitlist from './pages/UserWaitlist';
import About from './pages/About';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';
import DevMenu from './components/dev/DevMenu';
import Contact from './pages/Contact';
import Safety from './pages/Safety';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function AppLayout() {
  const { pathname } = useLocation();
  const isHomePage = pathname === '/';

  return (
    <div className="flex min-h-screen flex-col bg-[#090a0c]">
      <Navbar />

      <div className="flex flex-1 flex-col">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/creators" element={<CreatorWaitlist />} />
          <Route path="/join" element={<UserWaitlist />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/safety" element={<Safety />} />
<Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      {/* Home gets CTAFooter; every other page gets standard Footer */}
      {isHomePage ? <CTAFooter /> : <Footer />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppLayout />
        <DevMenu />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;