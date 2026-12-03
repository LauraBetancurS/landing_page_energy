import { createContext, useCallback, useContext, useMemo, useState } from 'react';

// Sesión del cliente. DEMO: vive en sessionStorage del navegador, sin servidor.
// TODO: reemplazar por la autenticación real cuando exista el backend.
const CLAVE = 'factoruno.sesion';
const SesionContext = createContext(null);

function leerGuardada() {
  try {
    const texto = sessionStorage.getItem(CLAVE);
    return texto ? JSON.parse(texto) : null;
  } catch {
    return null;
  }
}

export function SesionProvider({ children }) {
  const [usuario, setUsuario] = useState(leerGuardada);

  const iniciarSesion = useCallback((datos) => {
    setUsuario(datos);
    try {
      sessionStorage.setItem(CLAVE, JSON.stringify(datos));
    } catch {
      // Sin almacenamiento (modo privado): la sesión dura mientras la pestaña esté abierta.
    }
  }, []);

  const cerrarSesion = useCallback(() => {
    setUsuario(null);
    try {
      sessionStorage.removeItem(CLAVE);
    } catch {
      // nada que borrar
    }
  }, []);

  const valor = useMemo(() => ({ usuario, iniciarSesion, cerrarSesion }), [usuario, iniciarSesion, cerrarSesion]);
  return <SesionContext.Provider value={valor}>{children}</SesionContext.Provider>;
}

export function useSesion() {
  return useContext(SesionContext);
}
