import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// The theme (dark by default, or the visitor's saved choice) is applied by the
// inline script in index.html before first paint, so there is no flash here.

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
