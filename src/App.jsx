import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';

import { AuthProvider, useAuth } from './context/AuthContext';

// Components & Pages
import PaymentPage from "./pages/PaymentPage";
import PredictionHistory from "./components/Predict/PredictionHistory";
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/auth/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';

import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import AboutPage from './pages/AboutPage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Predict from './components/Predict/Predict';

// ✅ NEW APPOINTMENT PAGES
import Appointments from './pages/Appointments';
import AppointmentHistory from './pages/AppointmentHistory';
import AppointmentPage from "./pages/AppointmentPage";

// Mental Health Pages
import Anxiety from "./pages/Anxiety";
import Depression from "./pages/Depression";
import Lifestyle from "./pages/Lifestyle";

import Chatbot from "./pages/Chatbot";  

function ChatbotGate() {
  const { isLoggedIn, loading } = useAuth();
  const location = useLocation();

  if (loading || !isLoggedIn) {
    return null;
  }

  return <Chatbot />;
}

function App() {
  return (
    <Router>

      <ScrollToTop />
      <AuthProvider>

      <ChatbotGate />
          <Routes>

            <Route path="/" element={<Layout />}>

              {/* Public Routes */}
              <Route index element={<HomePage />} />
              <Route path="menu" element={<MenuPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              <Route path="predict" element={<Predict />} />
              <Route path="history" element={<PredictionHistory />} />
              <Route
                path="profile"
                element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                }
              />

              {/* Booking Page */}
              <Route path="appointment/:id" element={<AppointmentPage />} />

              {/* Mental Health Pages */}
              <Route path="anxiety" element={<Anxiety />} />
              <Route path="depression" element={<Depression />} />
              <Route path="lifestyle" element={<Lifestyle />} />

              {/* ✅ APPOINTMENT SYSTEM (MAIN CHANGE) */}
              <Route
                path="appointments"
                element={
                  <ProtectedRoute>
                    <Appointments />
                  </ProtectedRoute>
                }
              />
                <Route
    path="payment/:id"
    element={
      <ProtectedRoute>
        <PaymentPage />
      </ProtectedRoute>
    }
/>

              <Route
                path="appointments/history"
                element={
                  <ProtectedRoute>
                    <AppointmentHistory />
                  </ProtectedRoute>
                }
              />

              {/* ❌ REMOVED (OLD ORDER SYSTEM) */}
              {/* 
              <Route path="checkout" ... />
              <Route path="order-confirmation" ... />
              <Route path="orders" ... />
              */}

              {/* 404 */}
              <Route path="*" element={<Navigate to="/" replace />} />

            </Route>

          </Routes>

      </AuthProvider>

    </Router>
  );
}

export default App;