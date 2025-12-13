// src/components/Layout.jsx
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import LoadingOverlay from "./LoadingOverlay";

export default function Layout() {
  return (
    <>
      <LoadingOverlay />
      <Navbar />
      <main
        style={{
          padding: "2rem",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <Outlet />
      </main>
    </>
  );
}
