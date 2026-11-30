import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="login-layout">
      <div className="card" style={{ maxWidth: 420, width: '100%' }}>
        <h1 className="page-title">Page not found</h1>
        <p>The page you requested does not exist.</p>
        <Link to="/login">Return to login</Link>
      </div>
    </div>
  );
}
