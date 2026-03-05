import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import BlogPage from './pages/BlogPage';
import PostDetailsPage from './pages/PostDetailsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import NewPostPage from './pages/NewPostPage';
import { getMe, getToken, logout } from './services/authService';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    async function hydrateAuth() {
      if (!getToken()) {
        setIsAuthLoading(false);
        return;
      }

      try {
        const user = await getMe();
        setCurrentUser(user);
      } catch (error) {
        logout();
        setCurrentUser(null);
      } finally {
        setIsAuthLoading(false);
      }
    }

    hydrateAuth();
  }, []);

  function handleAuthSuccess(user) {
    setCurrentUser(user);
  }

  function handleLogout() {
    logout();
    setCurrentUser(null);
  }

  if (isAuthLoading) {
    return <div className="page-wrap">Checking authentication...</div>;
  }

  return (
    <div>
      <Navbar currentUser={currentUser} onLogout={handleLogout} />
      <main className="page-wrap">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<PostDetailsPage />} />
          <Route
            path="/login"
            element={
              currentUser ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <LoginPage onAuthSuccess={handleAuthSuccess} />
              )
            }
          />
          <Route
            path="/register"
            element={
              currentUser ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <RegisterPage onAuthSuccess={handleAuthSuccess} />
              )
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute currentUser={currentUser}>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/new-post"
            element={
              <ProtectedRoute currentUser={currentUser}>
                <NewPostPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
