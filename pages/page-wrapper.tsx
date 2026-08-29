import type { ReactNode } from "react";
import App from "../index";

/**
 * Route page wrapper.
 *
 * The live INAMAAD application still owns the shared data, auth, modals,
 * handlers, and visual system in index.tsx. These route-level files give each
 * public/admin destination its own page component without changing that
 * working UI implementation.
 */
export function InamaadRoutePage(_props: { pageName: string; children?: ReactNode }) {
  return <App />;
}
