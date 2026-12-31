"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Toaster, toast } from "sonner";
import {
  isSoundEnabled,
  playToggle,
  setSoundPreference,
} from "@/lib/soundEngine";
import BlueprintHUD from "@/components/ui/BlueprintHUD";
import AudienceLensBanner from "@/components/ui/AudienceLensBanner";
import CommandPalette from "@/components/ui/CommandPalette";
import DigitalIdCardModal from "@/components/ui/DigitalIdCardModal";
import CredentialsArchiveModal from "@/components/ui/CredentialsArchiveModal";

export type IndexMode = "editorial" | "swiss";
export type AudienceLens = "all" | "medtech" | "robotics" | "venture";

interface StudioContextValue {
  blueprintMode: boolean;
  setBlueprintMode: (v: boolean) => void;
  toggleBlueprintMode: () => void;
  indexMode: IndexMode;
  setIndexMode: (m: IndexMode) => void;
  toggleIndexMode: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  audienceLens: AudienceLens;
  setAudienceLens: (l: AudienceLens) => void;
  commandOpen: boolean;
  setCommandOpen: (v: boolean) => void;
  idCardOpen: boolean;
  setIdCardOpen: (v: boolean) => void;
  archiveOpen: boolean;
  setArchiveOpen: (v: boolean) => void;
}

const StudioContext = createContext<StudioContextValue | null>(null);

export function useStudio(): StudioContextValue {
  const ctx = useContext(StudioContext);
  if (!ctx) {
    throw new Error("useStudio must be used inside StudioProvider");
  }
  return ctx;
}

export default function StudioProvider({ children }: { children: ReactNode }) {
  const [blueprintMode, setBlueprintState] = useState(false);
  const [indexMode, setIndexState] = useState<IndexMode>("editorial");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [audienceLens, setAudienceLens] = useState<AudienceLens>("all");
  const [commandOpen, setCommandOpen] = useState(false);
  const [idCardOpen, setIdCardOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);

  // Hydrate sound preference from localStorage (defaults strictly OFF)
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setSoundEnabled(isSoundEnabled());
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  // Sync html[data-blueprint="1"] attribute
  useEffect(() => {
    if (blueprintMode) {
      document.documentElement.dataset.blueprint = "1";
    } else {
      delete document.documentElement.dataset.blueprint;
    }
  }, [blueprintMode]);

  const setBlueprintMode = useCallback((next: boolean) => {
    setBlueprintState(next);
    playToggle(next);
    toast(next ? "CAD Blueprint Mode ON" : "Studio Mode Restored", {
      description: next ? "Hardware callout pins active (Shift+B)" : "Drafting overlay hidden",
    });
  }, []);

  const toggleBlueprintMode = useCallback(() => {
    setBlueprintState((prev) => {
      const next = !prev;
      playToggle(next);
      toast(next ? "CAD Blueprint Mode ON" : "Studio Mode Restored", {
        description: next ? "Hardware callout pins active (Shift+B)" : "Drafting overlay hidden",
      });
      return next;
    });
  }, []);

  const setIndexMode = useCallback((mode: IndexMode) => {
    setIndexState(mode);
    playToggle(mode === "swiss");
    toast(mode === "swiss" ? "Swiss Index View" : "Editorial Showcase View", {
      description: "Press Shift+X to switch anytime",
    });
  }, []);

  const toggleIndexMode = useCallback(() => {
    setIndexState((prev) => {
      const next: IndexMode = prev === "editorial" ? "swiss" : "editorial";
      playToggle(next === "swiss");
      toast(next === "swiss" ? "Swiss Index View" : "Editorial Showcase View", {
        description: "Press Shift+X to switch anytime",
      });
      return next;
    });
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      setSoundPreference(next);
      if (next) playToggle(true);
      toast(next ? "Mechanical Soundscape ON" : "Soundscape Muted", {
        description: next ? "Sub-20ms tactile detents active" : "Audio feedback disabled",
      });
      return next;
    });
  }, []);

  // Global keyboard shortcuts: Cmd/Ctrl+K, Shift+B, Shift+X
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inField =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((o) => !o);
        return;
      }

      if (inField || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.shiftKey && e.key.toUpperCase() === "B") {
        e.preventDefault();
        toggleBlueprintMode();
      } else if (e.shiftKey && e.key.toUpperCase() === "X") {
        e.preventDefault();
        toggleIndexMode();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleBlueprintMode, toggleIndexMode]);

  return (
    <StudioContext.Provider
      value={{
        blueprintMode,
        setBlueprintMode,
        toggleBlueprintMode,
        indexMode,
        setIndexMode,
        toggleIndexMode,
        soundEnabled,
        toggleSound,
        audienceLens,
        setAudienceLens,
        commandOpen,
        setCommandOpen,
        idCardOpen,
        setIdCardOpen,
        archiveOpen,
        setArchiveOpen,
      }}
    >
      {children}
      <BlueprintHUD />
      <AudienceLensBanner />
      <CommandPalette />
      <DigitalIdCardModal open={idCardOpen} onClose={() => setIdCardOpen(false)} />
      <CredentialsArchiveModal open={archiveOpen} onClose={() => setArchiveOpen(false)} />
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "#0E1116",
            color: "#F3F5F7",
            border: "1px solid #232A35",
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
          },
        }}
      />
    </StudioContext.Provider>
  );
}
