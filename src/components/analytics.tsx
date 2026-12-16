"use client";
import { useEffect } from "react";
import { track } from "@/lib/analytics";
export function Analytics() {
  useEffect(() => {
    const click = (event: MouseEvent) => { if ((event.target as Element).closest?.('a[data-analytics="signup_exit"]')) track("signup_exit"); };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  return null;
}
