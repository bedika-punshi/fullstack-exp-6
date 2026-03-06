import React, { useState } from "react";

function FormValidation() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailPattern = /^[^\s@]+@[^\s@]+\.(com|in|[a-z]{2,})$/;

    const passwordPattern =
      /^[A-Z](?=.*[0-9])(?=.*[!@#$%^&*]).{5,}$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (!passwordPattern.test(password)) {
      setError(
        "Password must start with capital letter, contain number, special character and be minimum 5 characters"
      );
      return;
    }

    setError("");
    alert("Form Submitted Successfully");
  };

  return (
    <form onSubmit={handleSubmit}>

      <h2>Login Form</h2>

      <label>Email</label>
      <input
        type="text"
        placeholder="Enter email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setError("");
        }}
      />

      <label>Password</label>
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          setError("");
        }}
      />

      <button type="submit">Submit</button>

      {error && <p className="error">{error}</p>}

    </form>
  );
}

export default FormValidation;