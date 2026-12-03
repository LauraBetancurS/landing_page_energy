import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { DiagnosticoProvider } from './context/DiagnosticoContext.jsx';
import { SesionProvider } from './context/SesionContext.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Quien pidió menos movimiento en su sistema ve la página sin animaciones. */}
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <SesionProvider>
          <DiagnosticoProvider>
            <App />
          </DiagnosticoProvider>
        </SesionProvider>
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>,
);
