import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {
    try {
      const response = await axios.post(
        "https://mern-ecommerce-website-2mdk.onrender.com/api/users/login",
        {
          email,
          password
        }
      );

      alert(response.data.message);
    } catch (error) {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Login</h2>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={loginUser}>
        Login
      </button>
    </div>
  );
}

export default Login;
