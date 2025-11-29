import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import AuthHeader from "../../components/layout/AuthHeader.jsx";
import AuthFooter from "../../components/layout/AuthFooter.jsx";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(form);
      const redirect = location.state?.from?.pathname || "/";
      navigate(redirect);
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-layout">
      <AuthHeader />
      <div className="auth-page">
        <form onSubmit={handleSubmit}>
          <h2>Sign in</h2>
          {error && <p className="error">{error}</p>}
          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </label>
          <button type="submit">Login</button>
          <p>
            No account? <Link to="/register">Create one</Link>
          </p>
          <p>
            Forgot password? <Link to="/forgot-password">Reset</Link>
          </p>
        </form>
      </div>
      <AuthFooter />
    </div>
  );
};

export default Login;
