"use client";

import { useEffect, useState } from "react";
import type { CatalogRow } from "./project-catalog";

// The first page is server-rendered. Fetch the rest only for filtering,
// pagination or a nonempty portfolio. Progress IDs never leave the browser.
let pending: Promise<CatalogRow[]> | undefined;
function loadCatalog() {
  pending ??= fetch("/projects/catalog.json").then(response => {
    if (!response.ok) throw new Error("Project catalog unavailable");
    return response.json() as Promise<CatalogRow[]>;
  }).catch(error => {
    pending = undefined;
    throw error;
  });
  return pending;
}

export function useProjectCatalog(enabled: boolean) {
  const [rows, setRows] = useState<CatalogRow[]>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!enabled || rows || failed) return;
    let active = true;
    loadCatalog().then(
      list => { if (active) setRows(list); },
      () => { if (active) setFailed(true); },
    );
    return () => { active = false; };
  }, [enabled, rows, failed]);
  return { rows, loading: enabled && !rows, failed, retry: () => setFailed(false) };
}
