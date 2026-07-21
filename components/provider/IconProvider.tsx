'use client';

import React from 'react';
import { IconContext } from 'react-icons';

export default function IconProvider({ children }: { children: React.ReactNode }) {
  return (
    <IconContext.Provider value={{ color: "blue", size: "1.5em" }}>
      {children}
    </IconContext.Provider>
  );
}