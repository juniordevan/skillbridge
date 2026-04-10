import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar, Footer } from './components/Layout';
import LandingPage from './pages/LandingPage';
import SimulationPage from './pages/SimulationPage';
import InsightsPage from './pages/InsightsPage';
import LearningPage from './pages/LearningPage';
import ShowcasePage from './pages/ShowcasePage';
import JobsPage from './pages/JobsPage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';

function AppContent() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/register' || location.pathname === '/login';

  return (
    <div className="min-h-screen flex flex-col">
      {!isAuthPage && <Navbar />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/simulation" element={<SimulationPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/learning" element={<LearningPage />} />
          <Route path="/showcase" element={<ShowcasePage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
