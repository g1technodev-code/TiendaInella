import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SessionState {
  token: string | null;
  userId: string | null;
  role: "customer" | "admin" | null;
  fullName: string | null;
  setSession: (session: { token: string; userId: string; role: "customer" | "admin"; fullName?: string }) => void;
  clearSession: () => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      token: null,
      userId: null,
      role: null,
      fullName: null,

      setSession: ({ token, userId, role, fullName }) =>
        set({ token, userId, role, fullName: fullName ?? null }),

      clearSession: () => set({ token: null, userId: null, role: null, fullName: null }),
    }),
    { name: "tienda-inella-session" }
  )
);
