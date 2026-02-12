import { useState } from "react";
import axios from "axios";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await axios.post("http://localhost:5000/admin/login", {
        username,
        password
      });

      localStorage.setItem("token", res.data.token);
      alert("Login Success");
    } catch (err) {
      alert("Wrong username or password");
    }
  };

  return (
    <div style={{ padding: 50 }}>
      <h2>Admin Login</h2>

      <input
        placeholder="Username"
        onChange={e => setUsername(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={login}>Login</button>
    </div>
  );
}
