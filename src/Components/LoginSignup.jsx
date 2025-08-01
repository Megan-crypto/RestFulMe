import { useState } from 'react';
import './LoginSignup.css';


export default function LoginSignup() {
  const [isSignup, setIsSignup] = useState(false);

  const toggle = () => setIsSignup(!isSignup);

  const handleSignUp = async (e) => {
    e.preventDefault();

    const name = document.getElementById('signup-name').value;
    const user_name = document.getElementById('signup-username').value;
    const email_address = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm').value;
    const role = document.getElementById('signup-role').value;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const res = await fetch('http://localhost:3000/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, user_name, email_address, password, confirmPassword, role }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Signup failed.');
      }

      alert(data.message || 'Signup successful!');
    } catch (err) {
      console.error('SIGNUP ERROR:', err);
      alert(err.message || 'Signup failed.');
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();

    const email_address = document.getElementById('signin-email').value;
    const password = document.getElementById('signin-password').value;

    try {
      const res = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email_address, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Login failed.');
      }

      alert(data.message || 'Login successful!');
    } catch (err) {
      console.error('LOGIN ERROR:', err);
      alert(err.message || 'Login failed.');
    }
  };

  return (
    <div className={`container ${isSignup ? 'right-panel-active' : ''}`}>
      {/* Sign Up Form */}
      <div className="form-container sign-up-container">
        <form onSubmit={handleSignUp}>
          <h1>Create Account</h1>
          <input id="signup-name" type="text" placeholder="Full Name" required />
          <input id="signup-username" type="text" placeholder="Username" required />
          <input id="signup-email" type="email" placeholder="Email" required />
          <input id="signup-password" type="password" placeholder="Password" required />
          <input id="signup-confirm" type="password" placeholder="Confirm Password" required />
          <select id="signup-role" required>
            <option value="" disabled selected>Select Role</option>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit">Sign Up</button>
        </form>
      </div>

      {/* Sign In Form */}
      <div className="form-container sign-in-container">
        <form onSubmit={handleSignIn}>
          <h1>Sign In</h1>
          <input id="signin-email" type="email" placeholder="Email" required />
          <input id="signin-password" type="password" placeholder="Password" required />
          <button type="submit">Sign In</button>
        </form>
      </div>

      {/* Sliding Overlay */}
      <div className="overlay-container">
        <div className="overlay">
          <div className="overlay-panel overlay-left">
            <h1>Welcome Back!</h1>
            <p>To keep relaxing with DreamZone, please login</p>
            <button className="ghost" onClick={toggle}>Sign In</button>
          </div>
          <div className="overlay-panel overlay-right">
            <h1>Hello, Sleeper!</h1>
            <p>Enter your info and start your dream journey</p>
            <button className="ghost" onClick={toggle}>Sign Up</button>
          </div>
        </div>
      </div>
    </div>
  );
}
