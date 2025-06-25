// src/contexts/I18nContext.js
import React, { createContext, useContext, useState } from 'react';

const I18nContext = createContext({ locale: 'en', cookies: {} });

export function I18nProvider({ children }) {
  const [cookies, setCookies] = useState({});
  return (
    <I18nContext.Provider value={{ cookies, setCookies }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
