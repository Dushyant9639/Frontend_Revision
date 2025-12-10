import React from "react";
import Feed from "./components/Feed";

export default function App() {
  return (
    <div className="app-root">
      <header className="topbar">
        <h1>My Postsphere</h1>
        <p className="tag">Posts feed demo · JSONPlaceholder</p>
      </header>

      <main>
        <Feed />
      </main>
    </div>
  );
}
