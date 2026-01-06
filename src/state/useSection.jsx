import { createContext, useContext, useState } from "react";

const SectionContext = createContext();

export function SectionProvider({ children }) {
  const [section, setSection] = useState(0);

  const next = (i) => {
    setSection(i);
  };

  return (
    <SectionContext.Provider value={{ section, setSection, next }}>
      {children}
    </SectionContext.Provider>
  );
}

export const useSection = () => useContext(SectionContext);
