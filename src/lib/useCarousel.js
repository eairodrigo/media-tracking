"use client";

import { useEffect, useState } from "react";

// troca de tela automática
export function useCarousel(totalFrames, delayMs = 6000) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % totalFrames);
    }, delayMs);

    return () => clearInterval(id);
  }, [totalFrames, delayMs]);

  return index;
}
