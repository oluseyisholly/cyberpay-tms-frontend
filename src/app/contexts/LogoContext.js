import React, { createContext, useContext, useState } from 'react';

const LogoContext = createContext();

export const LogoProvider = ({ children }) => {
  const [logo, setLogo] = useState('');
  const [bankName, setBankName] = useState('')

  return (
    <LogoContext.Provider value={{ 
      logo, setLogo,
      bankName, setBankName
      }}>
      {children}
    </LogoContext.Provider>
  );
};

// Custom hook for using the LogoContext
export const useLogo = () => {
  return useContext(LogoContext);
};
