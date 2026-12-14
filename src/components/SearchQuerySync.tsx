"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";

type Props = { onQuery: (query: string) => void };

function QueryReader({ onQuery }: Props) {
  const params = useSearchParams();
  useEffect(() => {
    onQuery(params.get("q") ?? "");
  }, [params, onQuery]);
  return null;
}

// Isolate the URL read so the initial catalog can still render statically.
export default function SearchQuerySync(props: Props) {
  return <Suspense fallback={null}><QueryReader {...props} /></Suspense>;
}
