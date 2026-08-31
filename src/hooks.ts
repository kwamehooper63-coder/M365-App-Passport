import { useCallback, useEffect, useRef, useState } from "react";

/* Respect the user's motion preference everywhere JS drives animation. */
export function usePrefersReducedMotion(): boolean {
  const [prm, setPrm] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrm(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrm(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return prm;
}

/* IntersectionObserver-based reveal. */
export function useInView<T extends HTMLElement>(
  threshold = 0.18,
  once = true
): [React.RefObject<T>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            if (once) io.unobserve(e.target);
          } else if (!once) {
            setInView(false);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, once]);
  return [ref, inView];
}

const HEX = "0123456789abcdef";

/* Scramble-decode a hex string, resolving left to right. */
export function useScramble(target: string, active: boolean, speed = 26): string {
  const prm = usePrefersReducedMotion();
  const [display, setDisplay] = useState(() =>
    target.replace(/[0-9a-f]/gi, () => HEX[Math.floor(Math.random() * 16)])
  );
  const done = useRef(false);

  useEffect(() => {
    if (!active || done.current) return;
    if (prm) {
      setDisplay(target);
      done.current = true;
      return;
    }
    let frame = 0;
    const total = target.length;
    const id = window.setInterval(() => {
      frame += 1;
      const solved = Math.floor((frame / (total + 14)) * total);
      let out = "";
      for (let i = 0; i < total; i++) {
        const ch = target[i];
        if (i < solved || !/[0-9a-f]/i.test(ch)) out += ch;
        else out += HEX[Math.floor(Math.random() * 16)];
      }
      setDisplay(out);
      if (solved >= total) {
        setDisplay(target);
        done.current = true;
        window.clearInterval(id);
      }
    }, speed);
    return () => window.clearInterval(id);
  }, [active, target, prm, speed]);

  return display;
}

/* Animated number for the revenue estimator. */
export function useCountUp(target: number, duration = 650): number {
  const prm = usePrefersReducedMotion();
  const [value, setValue] = useState(target);
  const fromRef = useRef(target);
  const rafRef = useRef(0);

  useEffect(() => {
    if (prm) {
      setValue(target);
      fromRef.current = target;
      return;
    }
    const from = fromRef.current;
    if (from === target) return;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const v = Math.round(from + (target - from) * eased);
      setValue(v);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        fromRef.current = target;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration, prm]);

  return value;
}

/* Scroll progress 0..1 for the reading bar. */
export function useScrollProgress(): number {
  const [p, setP] = useState(0);
  const ticking = useRef(false);
  const onScroll = useCallback(() => {
    if (ticking.current) return;
    ticking.current = true;
    requestAnimationFrame(() => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      ticking.current = false;
    });
  }, []);
  useEffect(() => {
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);
  return p;
}
