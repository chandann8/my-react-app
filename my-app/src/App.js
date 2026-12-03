import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Alert from './components/Alert';
import Home from './components/Home';
import About from './components/About';
import './App.css';

function App() {
  const title = 'QuickReach';
  const [darkMode, setDarkMode] = useState(false);
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type = 'theme-warning') => {
    setAlert({ message, type });
  };

  useEffect(() => {
    if (!alert) return;
    const timer = setTimeout(() => setAlert(null), 3000);
    return () => clearTimeout(timer);
  }, [alert]);

  useEffect(() => {
    document.title = darkMode ? `${title} - Dark` : title;
  }, [darkMode, title]);

  const handleThemeToggle = () => {
    const nextDarkMode = !darkMode;
    setDarkMode(nextDarkMode);

    if (nextDarkMode) {
      showAlert('Dark mode has been enabled.', 'theme-warning');
    }
  };

  return (
    <Router>
      <div
        data-bs-theme={darkMode ? 'dark' : 'light'}
        className={`min-vh-100 d-flex flex-column ${darkMode ? 'text-light' : 'text-dark'}`}
        style={{
          background: darkMode
            ? 'radial-gradient(circle at top, #1e293b 0%, #0f172a 100%)'
            : 'radial-gradient(circle at top, #f8fafc 0%, #e2e8f0 100%)',
        }}
      >
        <Navbar
          title={title}
          darkMode={darkMode}
          onToggleTheme={handleThemeToggle}
        />

        <Alert alert={alert} onClose={() => setAlert(null)} />

        <main className="container flex-grow-1 d-flex flex-column justify-content-center align-items-center py-5">
          <Routes>
            <Route
              path="/"
              element={<Home darkMode={darkMode} showAlert={showAlert} />}
            />
            <Route
              path="/about"
              element={<About darkMode={darkMode} />}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;