"use client";

import { useEffect, useRef } from "react";

/**
 * Makes a <details> dropdown behave like a menu: it closes on a click or tap outside it,
 * on Escape, and after an item inside it is chosen. Native <details> only closes when its
 * own <summary> is clicked again.
 */
export function useDismissableDetails<T extends HTMLDetailsElement = HTMLDetailsElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const close = () => {
      const el = ref.current;
      if (el?.open) el.open = false;
    };
    const onPointerDown = (e: PointerEvent) => {
      const el = ref.current;
      if (el?.open && !el.contains(e.target as Node)) close();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const el = ref.current;
      if (e.key !== "Escape" || !el?.open) return;
      close();
      el.querySelector("summary")?.focus();
    };
    // A choice inside the menu (anything but the summary itself) closes it too.
    const onClick = (e: MouseEvent) => {
      const el = ref.current;
      const target = e.target as Element | null;
      if (!el?.open || !target || !el.contains(target)) return;
      if (target.closest("button, a") && !target.closest("summary")) close();
    };

    // Listen on the document: the menu may mount after this effect runs.
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return ref;
}
