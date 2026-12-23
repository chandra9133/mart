
import { useState } from "react";
import { Link } from "react-router-dom";
import { UserRound, Eye, EyeOff } from "lucide-react";

import "../styles/auth.css";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = (event) => {
    event.preventDefault();

    alert("Sign In functionality will be implemented later.");
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-icon">
          <UserRound size={30} />
        </div>

        <h1>Welcome Back</h1>

        <p className="auth-description">
          Sign in to continue shopping with E-Mart.
        </p>

        <form className="auth-form" onSubmit={handleSignIn}>
          <div className="auth-form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="auth-form-group">
            <label>Password</label>

            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          <button type="submit" className="auth-submit-button">
            Sign In
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/signup">Create Account</Link>
        </p>
      </div>
    </section>
  );
};

export default SignIn;
