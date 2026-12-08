"use client";

import { useRouter } from "next/navigation";
import { resetDemoDb } from "@/lib/demo-store";
import { demoStorage, notifyDemoChange } from "./useDemoDb";

export function DemoBanner() {
  const router = useRouter();

  function reset() {
    resetDemoDb(demoStorage());
    notifyDemoChange();
    router.push("/");
  }

  return (
    <div className="demo-banner" role="status">
      <span>Demo: data stays in your browser.</span>
      <button type="button" className="demo-banner-reset" onClick={reset}>
        Reset demo
      </button>
    </div>
  );
}
