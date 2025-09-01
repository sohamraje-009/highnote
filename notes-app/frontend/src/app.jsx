import Login from "./components/Login";
import Navbar from "./components/Navbar";
import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Dashboard from "./components/Dashboard";
import { AuthProvider } from "./context/AuthContext";
import "./index.css"; // Tailwind + global styles

function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-4 py-8">
        {!user ? (
          <>
            <div className="mx-auto mb-6 max-w-2xl text-center">
              <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                Fast, clean, mobile-first notes
              </h1>
              <p className="mt-2 text-zinc-600">
                Sign up with Email + OTP or Google. Create and delete notes securely.
              </p>
            </div>
            <Login onAuth={setUser} />
          </>
        ) : (
          <Dashboard user={user} onSignOut={() => setUser(null)} />
        )}
      </main>
      {/* footer */}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);