import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './components/Home';
import Register from './components/Register';
import Login from './components/Login';
import TaskList from './components/TaskList';
import PrivateRoute from './components/PrivateRoute';
import './styles/App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null);

  const handleSetToken = (t) => {
    if (!t) return;
    localStorage.setItem('token', t);
    setToken(t);
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('token');
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar token={token} onLogout={handleLogout} />

        <Routes>

          <Route path="/" element={<Home isLoggedIn={!!token} />} />

          <Route
            path="/register"
            element={
              !token ? (
                <>
                  <h2 className="section-title">Register</h2>
                  <Register setToken={handleSetToken} />
                  <p style={{ marginTop: '1rem', fontSize: '1rem', color: '#555' }}>
                    Already have an account?{' '}
                    <Link to="/login" style={{ color: '#007bff', textDecoration: 'underline' }}>
                      Log in here
                    </Link>
                  </p>
                </>
              ) : (
                <Navigate to="/" />
              )
            }
          />

          <Route
            path="/login"
            element={
              !token ? (
                <>
                  <h2 className="section-title">Login</h2>
                  <Login setToken={handleSetToken} />
                  <p style={{ marginTop: '1rem', fontSize: '1rem', color: '#555' }}>
                    Don’t have an account yet?{' '}
                    <Link to="/register" style={{ color: '#007bff', textDecoration: 'underline' }}>
                      Register now
                    </Link>
                  </p>
                </>
              ) : (
                <Navigate to="/" />
              )
            }
          />

          <Route
            path="/tasks"
            element={
              <PrivateRoute>
                <TaskList />
              </PrivateRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
