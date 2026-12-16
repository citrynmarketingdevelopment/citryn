"use client";

import { useRef, type MouseEvent, type PointerEvent } from "react";

/** Mouse dragging supplements native touch/trackpad scrolling. */
export function useDragScroll({ includeButtons = false } = {}) {
  const drag = useRef<{ id: number; x: number; left: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    const el = event.currentTarget;
    if (event.pointerType !== "mouse" || event.button !== 0 || el.scrollWidth <= el.clientWidth) return;
    if (!includeButtons && (event.target as HTMLElement).closest("button, a, input, select, textarea")) return;
    suppressClick.current = false;
    drag.current = { id: event.pointerId, x: event.clientX, left: el.scrollLeft, moved: false };
  }
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    const distance = event.clientX - current.x;
    if (!current.moved && Math.abs(distance) < 6) return;
    if (!current.moved) {
      current.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = "true";
      if (event.currentTarget.tabIndex >= 0) event.currentTarget.focus({ preventScroll: true });
    }
    event.preventDefault();
    event.currentTarget.scrollLeft = current.left - distance;
  }
  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
    suppressClick.current = current.moved;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    setTimeout(() => { suppressClick.current = false; }, 0);
  }
  return {
    onPointerDown, onPointerMove, onPointerUp: endDrag, onPointerCancel: endDrag, onLostPointerCapture: endDrag,
    onPointerLeave: (event: PointerEvent<HTMLDivElement>) => { if (!drag.current?.moved) endDrag(event); },
    onClickCapture: (event: MouseEvent<HTMLDivElement>) => {
      if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); }
    },
  };
}
