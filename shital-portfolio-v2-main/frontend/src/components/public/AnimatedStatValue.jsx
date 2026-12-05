import { useEffect, useRef, useState } from "react";

const getPrefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const AnimatedStatValue = ({ value, animate = true, className = "" }) => {
  const containerRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  const match = String(value).match(/^(\d+)(.*)$/);
  const isNumeric = Boolean(match) && animate;
  const targetNumber = isNumeric ? parseInt(match[1], 10) : null;
  const suffix = isNumeric ? match[2] : "";

  const [animatedText, setAnimatedText] = useState(() =>
    isNumeric && !getPrefersReducedMotion() ? `0${suffix}` : String(value)
  );

  useEffect(() => {
    if (!isNumeric || getPrefersReducedMotion() || hasAnimated) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();

          const duration = 700;
          const startTime = performance.now();

          const step = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(easeOut * targetNumber);

            if (progress < 1) {
              setAnimatedText(`${current}${suffix}`);
              requestAnimationFrame(step);
            } else {
              setAnimatedText(`${targetNumber}${suffix}`);
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [isNumeric, targetNumber, suffix, hasAnimated]);

  const displayValue = isNumeric && !getPrefersReducedMotion() ? animatedText : value;

  return (
    <span ref={containerRef} className={`inline-block ${className}`}>
      {displayValue}
    </span>
  );
};

export default AnimatedStatValue;
