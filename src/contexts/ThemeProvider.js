// src/contexts/ThemeProvider.js
import React, { useState } from 'react';
import { ThemeCustomContext } from '../helper/context/theme';
import { store as reduxStore, fpi as rawFpi } from '../store/fdkStore';

export function ThemeProvider({ children }) {
  const [bundle, setBundle] = useState({ fpi: rawFpi, store: reduxStore });
  const addExtensionToBundle = ext =>
    setBundle(b => ({ ...b, [ext.name]: ext.value }));

  return (
    <ThemeCustomContext.Provider value={{ bundle, addExtensionToBundle }}>
      {children}
    </ThemeCustomContext.Provider>
  );
}
