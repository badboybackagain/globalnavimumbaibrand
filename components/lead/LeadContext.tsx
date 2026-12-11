"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { LeadModal } from "./LeadModal";

interface LeadContextValue {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const LeadContext = createContext<LeadContextValue>({
  isOpen: false,
  openModal: () => {},
  closeModal: () => {},
});

export function useLeadModal() {
  return useContext(LeadContext);
}

export function LeadProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <LeadContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      <LeadModal />
    </LeadContext.Provider>
  );
}
