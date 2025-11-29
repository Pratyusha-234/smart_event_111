import { useState } from "react";
import { Link } from "react-router-dom";
import AuthHeader from "../../components/layout/AuthHeader.jsx";
import AuthFooter from "../../components/layout/AuthFooter.jsx";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="auth-layout">
      <AuthHeader />
      <div className="auth-page">
        <form onSubmit={handleSubmit}>
          <h2>Password reset</h2>
          {sent ? (
            <div className="success">
              <p>Please check {email} for reset steps.</p>
            </div>
          ) : (
            <>
              <label>
                Email
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>
              <button type="submit">Send link</button>
            </>
          )}
          <p>
            Back to <Link to="/login">sign in</Link>
          </p>
        </form>
      </div>
      <AuthFooter />
    </div>
  );
};

export default ForgotPassword;
