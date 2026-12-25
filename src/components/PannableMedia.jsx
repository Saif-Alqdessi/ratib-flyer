import React, { useRef, useCallback } from 'react';

/* ─── Flexible, pannable media block ─────────────────────────────────────────
   Shared by every print template. Does two jobs.

   1. Slack absorber. `flex: 1 1 auto` between min and max means it takes up
      whatever vertical space the copy on the page did not, and gives space back
      before anything can spill past the page edge.

   2. Drag-to-pan. With `object-fit: cover` an image always has hidden pixels on
      one axis; dragging slides it under the box by moving `object-position`, so
      the user chooses the crop instead of accepting the centred default. The
      chosen framing is owned by the caller (`pos` / `onPositionChange`) and lives
      in context, not in the DOM, so the hidden print copy renders exactly what
      the preview showed.

   While a drag is in flight the position is written straight to the node and
   only committed on release: a context write per pointermove would re-render
   both mounted layout trees on every mouse move.
─────────────────────────────────────────────────────────────────────────────── */
const clampPct = (n) => Math.min(100, Math.max(0, n));
const CENTERED = { x: 50, y: 50 };

const PAN_HINT = 'اسحب لتأطير الصورة · نقرتان لإعادة التوسيط';

const DEFAULT_PLACEHOLDER =
  'text-gray-400 text-xl border-2 border-dashed border-gray-300 bg-gray-50';

const PannableMedia = ({
  src,
  alt,
  placeholder,
  pos = CENTERED,
  onPositionChange,
  min,
  max,
  rounded = 'rounded-xl',
  gapAfter = 0,
  className = '',
  style,
  placeholderClassName = DEFAULT_PLACEHOLDER,
}) => {
  const boxRef = useRef(null);
  const imgRef = useRef(null);
  const dragRef = useRef(null);
  const framing = pos || CENTERED;

  /* How many pixels are hidden on each axis, and how much the preview's CSS
     transform is shrinking us by (so a drag tracks the cursor at any zoom). */
  const measure = useCallback(() => {
    const box = boxRef.current, img = imgRef.current;
    if (!box || !img || !img.naturalWidth || !img.naturalHeight) return null;
    const bw = box.clientWidth, bh = box.clientHeight;
    if (!bw || !bh) return null;
    const cover = Math.max(bw / img.naturalWidth, bh / img.naturalHeight);
    return {
      overflowX: img.naturalWidth * cover - bw,
      overflowY: img.naturalHeight * cover - bh,
      zoom: box.getBoundingClientRect().width / bw || 1,
    };
  }, []);

  /* Cursor and tooltip are written straight to the node. They are a hover
     affordance, not state React needs to own, and keeping them out of state
     avoids re-rendering the layout trees on hover and mid-drag. */
  const onPointerEnter = (e) => {
    const m = measure();
    const can = !!onPositionChange && !!m && (m.overflowX > 1 || m.overflowY > 1);
    e.currentTarget.style.cursor = can ? 'grab' : 'default';
    e.currentTarget.title = can ? PAN_HINT : '';
  };

  const onPointerDown = (e) => {
    if (!src || !onPositionChange || e.button !== 0) return;
    const m = measure();
    if (!m || (m.overflowX <= 1 && m.overflowY <= 1)) return;
    dragRef.current = { sx: e.clientX, sy: e.clientY, from: framing, ...m };
    // capture keeps the drag alive past the image edge; not fatal if refused
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* no capture */ }
    e.currentTarget.style.cursor = 'grabbing';
    e.preventDefault();
  };

  const onPointerMove = (e) => {
    const d = dragRef.current;
    if (!d || !imgRef.current) return;
    const dx = (e.clientX - d.sx) / d.zoom;
    const dy = (e.clientY - d.sy) / d.zoom;
    // drag right → image slides right → more of its left edge shows → x% falls
    const next = {
      x: d.overflowX > 1 ? clampPct(d.from.x - (dx / d.overflowX) * 100) : d.from.x,
      y: d.overflowY > 1 ? clampPct(d.from.y - (dy / d.overflowY) * 100) : d.from.y,
    };
    d.latest = next;
    imgRef.current.style.objectPosition = `${next.x}% ${next.y}%`;
  };

  const endDrag = (e) => {
    const d = dragRef.current;
    if (!d) return;
    dragRef.current = null;
    e.currentTarget.style.cursor = 'grab';
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* already gone */ }
    if (d.latest) onPositionChange(d.latest);
  };

  return (
    <div
      ref={boxRef}
      className={`w-full overflow-hidden ${rounded} ${className}`}
      style={{
        flex: '1 1 auto',
        minHeight: `${min}px`,
        maxHeight: `${max}px`,
        marginBottom: gapAfter ? `calc(${gapAfter}px * var(--s, 1))` : undefined,
        ...style,
      }}
    >
      {src ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          draggable={false}
          onPointerEnter={onPointerEnter}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onDoubleClick={onPositionChange ? () => onPositionChange(CENTERED) : undefined}
          className="w-full h-full object-cover select-none"
          style={{ objectPosition: `${framing.x}% ${framing.y}%`, touchAction: 'none' }}
        />
      ) : (
        <div className={`w-full h-full flex items-center justify-center ${placeholderClassName} ${rounded}`}>
          {placeholder}
        </div>
      )}
    </div>
  );
};

export default PannableMedia;
