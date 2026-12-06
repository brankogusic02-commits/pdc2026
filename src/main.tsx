import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { installLinkTracking, installMetaPixel } from './lib/track';
import { onConsentGranted } from './lib/consent';
import './index.css';

installLinkTracking();
onConsentGranted(() => installMetaPixel(import.meta.env.VITE_META_PIXEL_ID));

// The page is prerendered at build time; React re-renders it on load.
const root = document.getElementById('root')!;
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
