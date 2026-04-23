import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <div className="login-page">
      <div className="login-card">
        <div>
          <p className="eyebrow">React project</p>
          <h1>Admin Dashboard</h1>
          <p className="muted-text">Use this starter project for your GitHub portfolio.</p>
        </div>

        <form className="login-form">
          <label>
            Email
            <input type="email" placeholder="name@example.com" />
          </label>
          <label>
            Password
            <input type="password" placeholder="Enter password" />
          </label>
          <Link className="primary-button" to="/app/dashboard">
            Sign In
          </Link>
        </form>
      </div>
    </div>
  );
}
