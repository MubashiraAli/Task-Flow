import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiCheckCircle, FiTrendingUp, FiTarget, FiArrowRight } from 'react-icons/fi';

const Landing = () => {
  const { user } = useAuth();

  return (
    <div className="landing-page">
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">#1 Task Management App</div>
          <h1 className="hero-title">
            Organize Your <span className="hero-highlight">Workflow</span>
            <br />With TaskFlow
          </h1>
          <p className="hero-subtitle">
            Drag & drop tasks, track progress, and boost productivity. The modern way to manage your projects.
          </p>
          <div className="hero-actions">
            {user ? (
              <Link to="/dashboard" className="btn btn-primary btn-lg">
                Go to Dashboard <FiArrowRight />
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary btn-lg">
                  Get Started Free <FiArrowRight />
                </Link>
                <Link to="/login" className="btn btn-secondary btn-lg">
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="features">
        <h2 className="section-title">Why TaskFlow?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon" style={{ background: 'rgba(99,102,241,0.1)', color: '#6366F1' }}>
              <FiCheckCircle />
            </div>
            <h3>Drag & Drop</h3>
            <p>Effortlessly reorder tasks with intuitive drag and drop functionality.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon" style={{ background: 'rgba(34,197,94,0.1)', color: '#22c55e' }}>
              <FiTrendingUp />
            </div>
            <h3>Track Progress</h3>
            <p>Visual progress bars and analytics to keep you on track.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon" style={{ background: 'rgba(245,158,11,0.1)', color: '#f59e0b' }}>
              <FiTarget />
            </div>
            <h3>Smart Filters</h3>
            <p>Filter by priority, category, and due date. Find tasks instantly.</p>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <p>TaskFlow &copy; {new Date().getFullYear()} &mdash; Built with React &amp; Node.js</p>
      </footer>
    </div>
  );
};

export default Landing;
