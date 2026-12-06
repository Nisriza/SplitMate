import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootEl = document.getElementById('root');

if (!rootEl) {
  document.body.innerHTML = '<pre style="padding:16px;font-family:monospace">Root element #root not found.</pre>';
} else {
  try {
    createRoot(rootEl).render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  } catch (err) {
    const message = err instanceof Error ? (err.stack || err.message) : String(err);
    rootEl.innerHTML = `<pre style="padding:16px;white-space:pre-wrap;font-family:monospace;color:#b91c1c;background:#fff">App failed to start:\n${message}</pre>`;
    console.error(err);
  }
}
