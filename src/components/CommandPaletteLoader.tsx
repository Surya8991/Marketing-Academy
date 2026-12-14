"use client";

import dynamic from "next/dynamic";

/**
 * Keep the palette and Fuse.js separate from the initial layout bundle.
 * The palette requests the shared search index only when first opened.
 *
 * `ssr: false` requires a Client Component boundary; layout.tsx is a Server Component,
 * so this thin wrapper exists purely to host the dynamic() call.
 */
const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

export default function CommandPaletteLoader() {
  return <CommandPalette />;
}
