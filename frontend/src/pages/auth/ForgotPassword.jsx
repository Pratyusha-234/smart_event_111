import { useState } from 'react';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="auth-page">
      <form onSubmit={handleSubmit}>
        <h2>Password reset</h2>
        {sent ? (
          <p>Please check {email} for reset steps.</p>
        ) : (
          <>
            <label>
              Email
              <input value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <button type="submit">Send link</button>
          </>
        )}
        <p>
          Back to <Link to="/login">sign in</Link>
        </p>
      </form>
    </div>
  );
};

export default ForgotPassword;

