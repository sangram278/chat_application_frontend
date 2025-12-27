import { useState } from "react";
import { registerUser } from "../api/UserAPI";

export default function RegisterPage({ setCurrentUser }) {
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const newUser = await registerUser({ username, phone });
      setCurrentUser(newUser);
      setSuccess("Registration successful!");
    } catch (err) {
      setError(err.response?.data || "Registration failed.");
    }
  };

  return (
    <div className="d-flex vh-100 justify-content-center align-items-center bg-light">
      <form onSubmit={handleRegister} className="p-4 bg-white shadow rounded">
        <h3 className="mb-3">Register</h3>

        <input
          type="text"
          className="form-control mb-2"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="text"
          className="form-control mb-2"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <button className="btn btn-success w-100" type="submit">
          Register
        </button>

        {error && <div className="text-danger mt-2">{error}</div>}
        {success && <div className="text-success mt-2">{success}</div>}
      </form>
    </div>
  );
}
