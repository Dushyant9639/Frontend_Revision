import React, { useState } from "react";

export default function Login({ onLogin, token, onLogout }) {
  const [username, setUsername] = useState("mor_2314");
  const [password, setPassword] = useState("83r5^_");
  const [loading, setLoading] = useState(false);

  function submit() {
    setLoading(true);
    onLogin(username, password)
      .then(() => {
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }

  if (token) {
    return (
      <div className="login-box">
        <div>Signed in</div>
        <button className="btn outline" onClick={onLogout}>Sign out</button>
      </div>
    );
  }

  return (
    <div className="login-box">
      <h4>Login</h4>
      <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="username" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" />
      <div style={{ marginTop: 8 }}>
        <button className="btn" onClick={submit} disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </div>
    </div>
  );
}
