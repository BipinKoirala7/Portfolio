"use client";
import { createContext, useContext, useState } from "react";

type IntroContextType = {
  done: boolean;
  setDone: (done: boolean) => void;
};

const IntroContext = createContext<IntroContextType>({
  done: false,
  setDone: (_: boolean) => {},
});
export const useIntro = () => useContext(IntroContext);

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [done, setDone] = useState(false);
  return (
    <IntroContext.Provider value={{ done, setDone }}>
      {children}
    </IntroContext.Provider>
  );
}
