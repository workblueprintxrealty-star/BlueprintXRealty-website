"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * Accessible modal built on the native <dialog> element: focus is trapped,
 * Esc closes it, and the page behind cannot be scrolled or clicked.
 * Rendered into <body> so it never inherits styles from where it is used
 * (e.g. light text inside a dark hero). Only mounted while open, which also
 * keeps it out of the server-rendered HTML.
 */
export default function Modal({
  open,
  onClose,
  title,
  wide,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  wide?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!open || !d) return;
    if (!d.open) d.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <dialog
      ref={ref}
      className={`modal${wide ? " modal--wide" : ""}`}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => {
        // a click on the backdrop (outside the panel) closes it
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="modal__panel">
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          <span aria-hidden="true">×</span>
        </button>
        {children}
      </div>
    </dialog>,
    document.body
  );
}
