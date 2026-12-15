"use client";

import { useEffect } from "react";
import { BraceBuddy } from "@/components/brand/brace-buddy";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="py-24 text-center">
      <BraceBuddy expression="panic" className="mx-auto h-28 w-auto" />
      <h1 className="mt-8 text-4xl">Something broke. Mildly concerning.</h1>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-8 cursor-pointer bg-lime px-5 py-3 font-mono text-sm font-bold text-ink"
      >
        Try again
      </button>
    </div>
  );
}
