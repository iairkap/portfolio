"use client";
import { useEffect, useRef } from "react";

/** Aparece al entrar en pantalla. Sin JS el contenido queda visible. */
export default function Reveal({ children, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (node.getBoundingClientRect().top < window.innerHeight) {
      return;
    }
    node.classList.add("reveal-hidden");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.remove("reveal-hidden");
        observer.disconnect();
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
