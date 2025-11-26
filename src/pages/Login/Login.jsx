import { useState } from "react";
import Button from "../../components/common/Button";
import { login } from "../../services/authService";

export default function Login() {
  const [user, setUser] = useState({ username: "", password: "" });

  async function handleLogin() {
    await login(user);
    window.location.href = "/dashboard";
  }

  return (
    <div className="page">
      <h1>Login</h1>

      <input
        placeholder="Username"
        onChange={(e) => setUser({ ...user, username: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setUser({ ...user, password: e.target.value })}
      />

      <Button onClick={handleLogin}>Login</Button>
    </div>
  );
}
