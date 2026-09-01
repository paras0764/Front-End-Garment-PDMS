export const getBackendUrl = () => {
  const configured = import.meta.env.VITE_BACKEND_URL?.replace(/\/+$/, '');

  // Production: Vercel sets this env var at build time → points to Railway backend
  if (configured) {
    return configured;
  }

  if (typeof window === 'undefined') return 'http://localhost:5000';

  const hostname = window.location.hostname;
  const port = window.location.port;

  // If Vite dev server (port 5173 or other dev port), point to backend port 5000
  if (port && port !== '5000') {
    return `http://${hostname}:5000`;
  }

  // If served from backend or standard port (5000 / 80 / 443 / domain)
  return window.location.origin;
};

