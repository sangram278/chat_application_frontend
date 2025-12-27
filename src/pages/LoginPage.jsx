import { useState } from "react";
import { loginUser, updateUserStatus } from "../api/UserAPI";
import { Link } from "react-router-dom";

export default function LoginPage({ setCurrentUser }) {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

     try {
    const user = await loginUser({ phone });

    // update online status in DB
    await updateUserStatus(user.userId, true);

    // update local user object
    const updatedUser = { ...user, onlineStatus: true };

    // save correct user
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    setCurrentUser(updatedUser);
    
  // eslint-disable-next-line no-unused-vars
  } catch (err) {
    setError("Login failed. Check your number.");
  }
  };

  return (
    <div className="d-flex vh-100 justify-content-center align-items-center bg-light">
      <form onSubmit={handleLogin} className="p-4 bg-white shadow rounded">
        <h3 className="mb-3">Login</h3>

        <input
          type="text"
          className="form-control mb-2"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <Link to="/register">New? Register here</Link>

        <button className="btn btn-primary w-100" type="submit">
          Login
        </button>

        {error && <div className="text-danger mt-2">{error}</div>}
      </form>
    </div>
  );
}
