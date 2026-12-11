
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: "Inter", "Segoe UI", system-ui, sans-serif;
  background: #f8fafc;
  color: #0f172a;
}

#root {
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 0;
}

.layout {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
}

/* LEFT HERO SECTION */

.hero {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
  padding: 60px;
  text-align: left;
  color: white;
  background:
    radial-gradient(circle at 85% 15%, rgba(45,212,191,.3), transparent 40%),
    radial-gradient(circle at 10% 90%, rgba(99,102,241,.4), transparent 45%),
    linear-gradient(145deg, #0f172a, #1e1b4b);
}

.logo {
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -0.7px;
}

.hero h2 {
  max-width: 470px;
  margin: 0 0 28px;
  font-size: clamp(34px, 4vw, 48px);
  line-height: 1.15;
  letter-spacing: -1.5px;
  color: white;
}

.hero ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.hero li {
  margin-bottom: 18px;
  font-size: 15px;
  color: #cbd5e1;
}

.hero li::before {
  content: "✓";
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 23px;
  height: 23px;
  margin-right: 12px;
  border-radius: 50%;
  background: rgba(45,212,191,.15);
  color: #2dd4bf;
  font-weight: 800;
}

.hero small {
  color: #94a3b8;
  font-size: 13px;
}

/* RIGHT CONTENT */

.content {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 30px;
  background: #ffffff;
}

.card {
  width: 100%;
  max-width: 390px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  text-align: left;
  animation: fadeUp .6s ease;
}

h1 {
  margin: 0 0 8px;
  font-size: 32px;
  font-weight: 750;
  letter-spacing: -1px;
  color: #0f172a;
}

p {
  margin: 4px 0;
  font-size: 14px;
  line-height: 1.6;
  color: #64748b;
}

/* INPUT FIELDS */

input {
  width: 100%;
  padding: 14px 16px;
  font: inherit;
  font-size: 14px;
  color: #0f172a;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 11px;
  outline: none;
  transition: all .25s ease;
}

input::placeholder {
  color: #94a3b8;
}

input:hover {
  border-color: #cbd5e1;
}

input:focus {
  background: white;
  border-color: #6366f1;
  box-shadow: 0 0 0 4px rgba(99,102,241,.12);
}

/* BUTTONS */

button {
  width: 100%;
  padding: 14px;
  font: inherit;
  font-size: 14px;
  font-weight: 650;
  color: white;
  background: linear-gradient(135deg, #4f46e5, #6366f1);
  border: none;
  border-radius: 11px;
  cursor: pointer;
  transition: all .25s ease;
}

button:hover {
  background: linear-gradient(135deg, #4338ca, #4f46e5);
  box-shadow: 0 7px 18px rgba(79,70,229,.2);
  transform: translateY(-1px);
}

button:active {
  transform: scale(.98);
}

button:disabled {
  opacity: .6;
  cursor: not-allowed;
  transform: none;
}

/* SECONDARY BUTTON */

button + button {
  color: #dc2626;
  background: white;
  border: 1px solid #fecaca;
  box-shadow: none;
}

button + button:hover {
  background: #fef2f2;
  box-shadow: none;
}

/* LINKS */

a {
  color: #4f46e5;
  font-weight: 600;
  text-decoration: none;
  transition: color .2s ease;
}

a:hover {
  color: #3730a3;
  text-decoration: underline;
}

/* ERROR */

.error,
p.error {
  color: #dc2626;
  font-size: 13px;
}

/* ANIMATION */

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* RESPONSIVE */

@media (max-width: 800px) {
  .layout {
    grid-template-columns: 1fr;
  }

  .hero {
    display: none;
  }

  .content {
    min-height: 100vh;
    padding: 30px 22px;
  }

  .card {
    max-width: 420px;
  }
}

@media (max-width: 400px) {
  h1 {
    font-size: 27px;
  }

  .content {
    padding: 24px 18px;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }
}
