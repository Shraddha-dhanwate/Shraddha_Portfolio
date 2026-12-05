import { useEffect, useRef, useState } from "react";

const getPrefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const useEnterView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [hasEnteredView, setHasEnteredView] = useState(getPrefersReducedMotion);

  useEffect(() => {
    if (hasEnteredView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [hasEnteredView, threshold]);

  return { ref, hasEnteredView };
};

export default useEnterView;
