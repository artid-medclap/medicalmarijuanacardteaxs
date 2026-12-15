"use client";

import { ApplicationForm } from "@/components/form/ApplicationForm";
import { X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

type ApplyModalContextValue = {
  isOpen: boolean;
  openApply: () => void;
  closeApply: () => void;
};

const ApplyModalContext = createContext<ApplyModalContextValue | null>(null);

export function useApplyModal() {
  const value = useContext(ApplyModalContext);
  if (!value) {
    throw new Error("useApplyModal must be used within ApplyModalProvider");
  }
  return value;
}

export function ApplyModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openApply = useCallback(() => {
    setIsOpen(true);
    if (typeof window !== "undefined" && window.location.hash !== "#apply") {
      window.history.pushState(null, "", "#apply");
    }
  }, []);

  const closeApply = useCallback(() => {
    setIsOpen(false);
    if (typeof window !== "undefined" && window.location.hash === "#apply") {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`
      );
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      setIsOpen(window.location.hash === "#apply");
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest?.('a[href="#apply"]');
      if (!link) {
        return;
      }
      event.preventDefault();
      openApply();
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);
    document.addEventListener("click", onClick, true);

    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
      document.removeEventListener("click", onClick, true);
    };
  }, [openApply]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeApply();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [closeApply, isOpen]);

  const value = useMemo(
    () => ({ isOpen, openApply, closeApply }),
    [closeApply, isOpen, openApply]
  );

  return (
    <ApplyModalContext.Provider value={value}>
      {children}
      {isOpen ? <ApplyModalDialog onClose={closeApply} /> : null}
    </ApplyModalContext.Provider>
  );
}

function ApplyModalDialog({ onClose }: { onClose: () => void }) {
  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <button
        type="button"
        className="absolute inset-0 bg-foreground/50 backdrop-blur-md transition-opacity duration-300"
        aria-label="Close evaluation form"
        onClick={onClose}
      />
      <div
        id="apply"
        role="dialog"
        aria-modal="true"
        aria-labelledby="apply-modal-title"
        className="apply-modal-card relative z-10 max-h-[92dvh] w-full max-w-lg overflow-y-auto sm:max-h-[88dvh]"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-white/90 text-foreground shadow-[var(--shadow-soft)] transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
          aria-label="Close evaluation form"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
        <ApplicationForm variant="modal" />
      </div>
    </div>,
    document.body
  );
}
