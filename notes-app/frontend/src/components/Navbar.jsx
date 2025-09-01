// src/components/Navbar.jsx
import React from "react";

function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-zinc-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3">
        {/* Logo + App Name */}
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-2xl bg-indigo-600 text-white font-bold">
            N
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-900">NoteStack</p>
            <p className="-mt-0.5 text-xs text-zinc-500">Secure notes with JWT</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden text-sm text-zinc-600 md:block">
          <span className="mr-4">Preview</span>
          <a className="underline decoration-dotted" href="#readme">
            Docs
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;