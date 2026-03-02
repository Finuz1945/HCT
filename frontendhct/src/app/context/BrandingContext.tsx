"use client";

import { createContext, useContext, ReactNode } from "react";

export type Branding = {
  logo: string | null;
  siteName: string;
};

interface BrandingContextType {
  branding: Branding;
}

const BrandingContext = createContext<BrandingContextType | undefined>(undefined);

interface BrandingProviderProps {
  children: ReactNode;
  initialBranding: Branding;
}

export function BrandingProvider({ children, initialBranding }: BrandingProviderProps) {
  return <BrandingContext.Provider value={{ branding: initialBranding }}>{children}</BrandingContext.Provider>;
}

export const useBranding = () => {
  const context = useContext(BrandingContext);
  if (context === undefined) {
    throw new Error("useBranding must be used within a BrandingProvider");
  }
  return context;
};
