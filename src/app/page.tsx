import React, { Suspense } from "react";
import { FreeFeed } from "@/components/FreeFeed";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto min-h-[60vh] max-w-[42rem] px-5 py-10" aria-busy="true" />
      }
    >
      <FreeFeed />
    </Suspense>
  );
}
