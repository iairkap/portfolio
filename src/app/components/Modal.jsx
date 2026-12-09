"use client";
import { useEffect, useRef } from "react";
import { usePreferences } from "./Preferences";

/** Modal sobre <dialog>: foco, Escape y fondo los resuelve el navegador */
export default function Modal({ onClose, label, className = "", children }) {
  const ref = useRef(null);
  const { language } = usePreferences();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) {
      dialog.showModal();
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className={`modal ${className}`}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <div className="modal-body">
        <button type="button" className="modal-close" onClick={() => ref.current.close()}>
          <span aria-hidden="true">✕</span>
          <span className="sr-only">{language === "ES" ? "Cerrar" : "Close"}</span>
        </button>
        {children}
      </div>
    </dialog>
  );
}
