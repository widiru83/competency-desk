import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import { App } from './app/App';
import './index.css';

const ALLOWED_HOSTS = new Set(
  import.meta.env.DEV || import.meta.env.VITE_E2E_PREVIEW === '1'
    ? ['competency.widirustudio.com', 'widiru83.github.io', 'localhost', '127.0.0.1']
    : ['competency.widirustudio.com', 'widiru83.github.io']
);
const isEmbedded = (() => {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
})();
const isAuthorizedOrigin =
  !isEmbedded &&
  window.location.protocol !== 'file:' &&
  ALLOWED_HOSTS.has(window.location.hostname);

const rootEl = document.getElementById('root')!;
if (!isAuthorizedOrigin) {
  ReactDOM.createRoot(rootEl).render(
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 520, margin: '80px auto', padding: 24, border: '1px solid #d8e0ea', borderRadius: 8 }}>
      <h2 style={{ marginTop: 0 }}>Unauthorized Mirror / Framing Blocked</h2>
      <p style={{ color: '#475569', fontSize: 14 }}>
        Competency Desk is proprietary software by Widiru Studio. Access is permitted only from the official origin.
      </p>
      <a href="https://competency.widirustudio.com/" style={{ color: '#0066cc', fontWeight: 600 }}>
        Open Official Competency Desk
      </a>
    </div>
  );
} else {
  if ('serviceWorker' in navigator) {
    registerSW({
      immediate: true,
      onOfflineReady() {
        // App shell precached silently for offline use
      },
    });
  }

  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
