import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import './index.css';
import App from './App.jsx';

registerSW({
  onNeedRefresh() {
    console.log('Nueva versión disponible.');
  },
  onOfflineReady() {
    console.log('Listo para funcionar sin conexión.');
  },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
