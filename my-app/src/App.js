import logo from './logo.svg';
import './App.css';

function App() {
  return (
<div className="bg-light min-vh-100">
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand" href="#home">MySite</a>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-5">
        <div className="card text-center shadow-sm mx-auto" style={{ maxWidth: '400px' }}>
          <div className="card-body">
            <h5 className="card-title">Welcome</h5>
            <p className="card-text text-muted">
              This is a static JSX component styled with Bootstrap CDN classes.
            </p>
            <a href="#more" className="btn btn-primary">Learn More</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
