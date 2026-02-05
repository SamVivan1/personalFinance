"use client";

import { useEffect } from "react";

export default function PwaRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      const register = async () => {
        try {
          await navigator.serviceWorker.register("/sw.js");
        } catch (error) {
          console.warn("SW registration failed", error);
        }
      };
      register();
    }
  }, []);

  return null;
}
