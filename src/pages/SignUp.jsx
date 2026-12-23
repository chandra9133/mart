
import { useState } from "react";
import { Link } from "react-router-dom";
import { UserPlus, Eye, EyeOff } from "lucide-react";

import "../styles/auth.css";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordValue, setPasswordValue] = useState("");

  const handleSignUp = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      alert("Passwords do not match. Please try again.");
      return;
    }

    alert("Account registration will be implemented later.");
  };

  return (
    <section className="auth-page">
      <div className="auth-card">

        <div className="auth-icon">
          <UserPlus size={30} />
        </div>

        <h1>Create Account</h1>

        <p className="auth-description">
          Join E-Mart and discover products you love.
        </p>

        <form className="auth-form" onSubmit={handleSignUp}>

          {/* Full Name */}
          <div className="auth-form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              required
            />
          </div>

          {/* Email */}
          <div className="auth-form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          {/* Phone Number */}
          <div className="auth-form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              pattern="[0-9]{10}"
              title="Please enter a valid 10-digit phone number"
              maxLength="10"
              required
            />
          </div>

          {/* Password */}
          <div className="auth-form-group">
            <label>Password</label>

            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a password"
                minLength="8"
                pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}"
                title="Password must contain at least 8 characters, one uppercase letter, one lowercase letter and one number"
                value={passwordValue}
                onChange={(event) =>
                  setPasswordValue(event.target.value)
                }
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>

            {/* Password Requirements */}
            <div className="password-requirements">
              <p>Password must contain:</p>

              <p className={passwordValue.length >= 8 ? "valid" : ""}>
                ✓ At least 8 characters
              </p>

              <p className={/[A-Z]/.test(passwordValue) ? "valid" : ""}>
                ✓ One uppercase letter
              </p>

              <p className={/[a-z]/.test(passwordValue) ? "valid" : ""}>
                ✓ One lowercase letter
              </p>

              <p className={/[0-9]/.test(passwordValue) ? "valid" : ""}>
                ✓ One number
              </p>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="auth-form-group">
            <label>Confirm Password</label>

            <div className="password-input-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm your password"
                minLength="8"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label="Toggle confirm password visibility"
              >
                {showConfirmPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="auth-submit-button"
          >
            Create Account
          </button>

        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <Link to="/signin">Sign In</Link>
        </p>

      </div>
    </section>
  );
};

export default SignUp;
