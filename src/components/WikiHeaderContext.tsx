"use client"

import { createContext, useContext, useEffect, useState } from "react";

interface HeaderMenuContextType {
  menu: React.ReactNode | null
  setMenu: (v: React.ReactNode | null) => unknown
}

const HeaderMenuContext = createContext<HeaderMenuContextType | null>(null)

function useHeaderMenu() {
  const context = useContext(HeaderMenuContext);
  if (!context) {
    throw new Error(
      "useHeader must be used within HeaderMenuProvider"
    );
  }
  return context;
}

export function SetHeaderMenu({
  children,
}: {
  children: React.ReactNode;
}) {
  const { setMenu } = useHeaderMenu();

  useEffect(() => {
    setMenu(children);

    return () => {
      setMenu(null);
    };
  }, [children, setMenu]);

  return null;
}

export function HeaderMenu() {
  const { menu } = useHeaderMenu()
  return menu
}

export function HeaderMenuProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [menu, setMenu] = useState<React.ReactNode>(null);

  return (
    <HeaderMenuContext.Provider value={{ menu, setMenu }}>
      {children}
    </HeaderMenuContext.Provider>
  );
}
