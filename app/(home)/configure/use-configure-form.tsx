"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { Stop } from "./stop/actions";

export interface ConfigureFormData {
  network: string | null;
  stopAreaId: string | null;
  stop: Stop | null;
  routes: string[];
  design: string | null;
}

interface ConfigureFormContextType {
  formData: ConfigureFormData;
  setNetwork: (networkId: string) => void;
  setStop: (stopAreaId: string, stop: Stop) => void;
  setRoutes: (routes: string[]) => void;
  setDesign: (design: string) => void;
  completeConfiguration: () => void;
  isStepValid: (step: keyof ConfigureFormData) => boolean;
}

const ConfigureFormContext = createContext<ConfigureFormContextType | undefined>(undefined);

export function ConfigureFormProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [formData, setFormData] = useState<ConfigureFormData>({
    network: null,
    stopAreaId: null,
    stop: null,
    routes: [],
    design: null,
  });

  const setNetwork = useCallback((networkId: string) => {
    setFormData((prev) => ({ ...prev, network: networkId }));
  }, []);

  const setStop = useCallback((stopAreaId: string, stop: Stop) => {
    setFormData((prev) => ({ ...prev, stopAreaId, stop }));
  }, []);

  const setRoutes = useCallback((routes: string[]) => {
    setFormData((prev) => ({ ...prev, routes }));
  }, []);

  const setDesign = useCallback((design: string) => {
    setFormData((prev) => ({ ...prev, design }));
  }, []);

  const completeConfiguration = useCallback(() => {
    // Build URL params
    const params = new URLSearchParams();

    if (formData.network) params.append("network", formData.network);
    if (formData.stopAreaId) params.append("stop", formData.stopAreaId);
    if (formData.routes.length > 0) params.append("routes", formData.routes.join(","));
    if (formData.design) params.append("design", formData.design);

    // Redirect to display page
    router.push(`/display?${params.toString()}`);
  }, [formData, router]);

  const isStepValid = useCallback((step: keyof ConfigureFormData) => {
    switch (step) {
      case "network":
        return formData.network !== null;
      case "stopAreaId":
      case "stop":
        return formData.stopAreaId !== null && formData.stop !== null;
      case "routes":
        return formData.routes.length > 0;
      case "design":
        return formData.design !== null;
      default:
        return false;
    }
  }, [formData]);

  return (
    <ConfigureFormContext.Provider
      value={{
        formData,
        setNetwork,
        setStop,
        setRoutes,
        setDesign,
        completeConfiguration,
        isStepValid,
      }}
    >
      {children}
    </ConfigureFormContext.Provider>
  );
}

export function useConfigureForm() {
  const context = useContext(ConfigureFormContext);
  if (context === undefined) {
    throw new Error("useConfigureForm must be used within ConfigureFormProvider");
  }
  return context;
}
