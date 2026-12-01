"use client";

import { useEffect, useState } from "react";
import { initialData } from "./data";

export function useBusinessData() {
  const [data, setData] = useState(initialData);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("bizpilot-data");
      if (saved) setData(JSON.parse(saved));
    } catch {
      console.error("Could not load saved business data");
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      localStorage.setItem("bizpilot-data", JSON.stringify(data));
    }
  }, [data, ready]);

  return { data, setData, ready };
}