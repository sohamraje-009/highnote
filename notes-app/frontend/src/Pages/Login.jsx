// src/components/Login.jsx
import React from "react";

// Reuse components from your app
import EmailOtpAuth from "./auth/EmailOtpAuth";
import GoogleAuth from "./auth/GoogleAuth";

function Login({ onAuth }) {
  return (
    <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
      <EmailOtpAuth onSuccess={onAuth} />
      <GoogleAuth onSuccess={onAuth} />
    </div>
  );
}

export default Login;``