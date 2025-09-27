 // src/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ReCAPTCHA from "react-google-recaptcha";
import "./project.css";

const Login = () => {
  // State variables
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  // Hardcoded list of valid users
  const validUsers = [
    { email: "raghavendrakumar478@gmail.com", password: "raghav1234" },
    { email: "tharun.inkollu2005@gmail.com", password: "15987430" },
  ];

  // Handle CAPTCHA change
  const handleCaptchaChange = (value) => {
    setCaptchaVerified(!!value);
    setErrorMessage(""); // Clear error message
  };

  // Handle form submission
  const handleLogin = (e) => {
    e.preventDefault();

    // Check if CAPTCHA is verified
    if (!captchaVerified) {
      setErrorMessage("Please verify the CAPTCHA!");
      return;
    }

    // Trim input to remove accidental spaces
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    // Check if entered credentials match any valid user
    const userExists = validUsers.some(
      (user) =>
        user.email === trimmedEmail && user.password === trimmedPassword
    );

    if (userExists) {
      // Login successful - redirect to /home
      navigate("/home");
    } else {
      // Login failed
      setErrorMessage("Incorrect email or password!");
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        {/* Email input */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* Password input */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* Google reCAPTCHA */}
        <ReCAPTCHA
          sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI" // Test site key, replace with your own in production
          onChange={handleCaptchaChange}
        />

        {/* Submit button */}
        <button type="submit">Login</button>
      </form>

      {/* Error message */}
      {errorMessage && <p className="error-message">{errorMessage}</p>}

      {/* Redirect to signup */}
      <p className="redirect-text">
        Don't have an account? <a href="/signup">Sign up</a>
      </p>
    </div>
  );
};

export default Login;
