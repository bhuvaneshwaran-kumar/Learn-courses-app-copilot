import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import RegisterForm from './components/RegisterForm';
// ConfirmAccount removed: confirmation flow disabled
import Login from './components/Login';
import RegistrationStatus from './components/RegistrationStatus';
import CourseCatalog from './components/CourseCatalog';
import MyEnrollments from './components/MyEnrollments';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider, useAuth } from './context/AuthContext';
import PublicRoute from './components/PublicRoute';

function NavBar() {
  const { isAuthenticated, signOut } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    signOut();
    navigate('/');
  }

  return (
    <header>
      <h1>Learn Courses App</h1>
      <nav style={{ marginBottom: 12 }}>
        {!isAuthenticated ? (
          <>
            <Link to="/">Register</Link> | <Link to="/login">Login</Link> | <Link to="/status">Status</Link>
          </>
        ) : (
          <>
            <Link to="/courses">Courses</Link> | <Link to="/enrollments">My Enrollments</Link> | <button className="btn btn-link p-0" onClick={handleLogout}>Log out</button>
          </>
        )}
      </nav>
    </header>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <div style={{ padding: 20 }}>
        <NavBar />
        <main>
          <Routes>
            <Route path="/" element={<PublicRoute><RegisterForm /></PublicRoute>} />
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/status" element={<PublicRoute><RegistrationStatus /></PublicRoute>} />
            <Route path="/courses" element={<ProtectedRoute><CourseCatalog /></ProtectedRoute>} />
            <Route path="/enrollments" element={<ProtectedRoute><MyEnrollments /></ProtectedRoute>} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  );
}
