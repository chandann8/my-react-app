import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import News from './components/News';
import NewsDetail from './components/NewsDetail';
import './App.css';

export default function App() {
  const title = 'NewsApp';
  const [darkMode, setDarkMode] = useState(false);
  const [progress, setProgress] = useState(0);

  return (
    <Router>
      <div
        data-bs-theme={darkMode ? 'dark' : 'light'}
        className={`min-vh-100 d-flex flex-column ${darkMode ? 'text-light' : 'text-dark'}`}
        style={{
          backgroundColor: darkMode ? '#0f172a' : '#f1f5f9',
          transition: 'background-color 0.35s ease, color 0.35s ease',
        }}
      >
        <Navbar
          title={title}
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode(!darkMode)}
          progress={progress}
          setProgress={setProgress}
        />

        <Routes>
          <Route
            path="/"
            element={
              <News
                key="home"
                category="Home"
                darkMode={darkMode}
                setProgress={setProgress}
              />
            }
          />
          <Route
            path="/news/:id"
            element={<NewsDetail darkMode={darkMode} setProgress={setProgress} />}
          />
          <Route
            path="/business"
            element={
              <News
                key="business"
                category="Business"
                darkMode={darkMode}
                setProgress={setProgress}
              />
            }
          />
          <Route
            path="/technology"
            element={
              <News
                key="technology"
                category="Technology"
                darkMode={darkMode}
                setProgress={setProgress}
              />
            }
          />
          <Route
            path="/sports"
            element={
              <News
                key="sports"
                category="Sports"
                darkMode={darkMode}
                setProgress={setProgress}
              />
            }
          />
        </Routes>
      </div>
    </Router>
  );
}