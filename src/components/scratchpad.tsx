import { Eraser, GripHorizontal, Pencil, Trash2, Undo2, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

// A movable sheet of scrap paper. Strokes are stored in the sheet's own coordinates,
// so whatever is drawn travels with the sheet when it is moved.
type Stroke = { erase: boolean; points: [number, number][] };
type Position = { x: number; y: number };

const MARGIN = 8;
const STEP = 24;

function clamp(pos: Position, width: number, height: number): Position {
  return {
    x: Math.min(Math.max(MARGIN, pos.x), Math.max(MARGIN, window.innerWidth - width - MARGIN)),
    y: Math.min(Math.max(MARGIN, pos.y), Math.max(MARGIN, window.innerHeight - height - MARGIN)),
  };
}

export function Scratchpad() {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<Position | null>(null);
  const [erasing, setErasing] = useState(false);
  const [strokeCount, setStrokeCount] = useState(0);
  const pad = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const strokes = useRef<Stroke[]>([]);
  const current = useRef<Stroke | null>(null);
  const grab = useRef<{ dx: number; dy: number } | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  const paint = useCallback(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const ratio = window.devicePixelRatio || 1;
    const { width, height } = el.getBoundingClientRect();
    if (el.width !== Math.round(width * ratio) || el.height !== Math.round(height * ratio)) {
      el.width = Math.round(width * ratio);
      el.height = Math.round(height * ratio);
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = getComputedStyle(el).color;
    for (const stroke of strokes.current) {
      const [first, ...rest] = stroke.points;
      if (!first) continue;
      ctx.globalCompositeOperation = stroke.erase ? "destination-out" : "source-over";
      ctx.lineWidth = stroke.erase ? 22 : 2.4;
      ctx.beginPath();
      ctx.moveTo(first[0], first[1]);
      // A single tap still leaves a dot.
      if (rest.length === 0) ctx.lineTo(first[0] + 0.01, first[1]);
      for (const [x, y] of rest) ctx.lineTo(x, y);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = "source-over";
  }, []);

  const place = useCallback((next: Position) => {
    const box = pad.current?.getBoundingClientRect();
    setPosition(clamp(next, box?.width ?? 0, box?.height ?? 0));
  }, []);

  // First opening: sit above the pencil button. Later openings: where it was left.
  useEffect(() => {
    if (!open) return;
    const box = pad.current?.getBoundingClientRect();
    if (box) {
      setPosition((prev) => clamp(prev ?? { x: window.innerWidth - box.width - 20, y: window.innerHeight - box.height - 88 }, box.width, box.height));
    }
    paint();
    const onResize = () => {
      const size = pad.current?.getBoundingClientRect();
      if (size) setPosition((prev) => (prev ? clamp(prev, size.width, size.height) : prev));
      paint();
    };
    // Escape closes the pad wherever the focus is, and hands focus back to the pencil button.
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("resize", onResize);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, paint]);

  function point(event: PointerEvent<HTMLCanvasElement>): [number, number] {
    const box = event.currentTarget.getBoundingClientRect();
    return [event.clientX - box.left, event.clientY - box.top];
  }
  function startStroke(event: PointerEvent<HTMLCanvasElement>) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    current.current = { erase: erasing, points: [point(event)] };
    strokes.current.push(current.current);
    paint();
  }
  function extendStroke(event: PointerEvent<HTMLCanvasElement>) {
    if (!current.current) return;
    current.current.points.push(point(event));
    paint();
  }
  function endStroke() {
    if (!current.current) return;
    current.current = null;
    setStrokeCount(strokes.current.length);
  }
  function undo() {
    strokes.current.pop();
    setStrokeCount(strokes.current.length);
    paint();
  }
  function clear() {
    strokes.current = [];
    setStrokeCount(0);
    paint();
  }

  function startMove(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !position) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    grab.current = { dx: event.clientX - position.x, dy: event.clientY - position.y };
  }
  function move(event: PointerEvent<HTMLDivElement>) {
    if (grab.current) place({ x: event.clientX - grab.current.dx, y: event.clientY - grab.current.dy });
  }
  function moveWithKeys(event: KeyboardEvent<HTMLDivElement>) {
    const shift: Record<string, [number, number]> = { ArrowLeft: [-STEP, 0], ArrowRight: [STEP, 0], ArrowUp: [0, -STEP], ArrowDown: [0, STEP] };
    const by = shift[event.key];
    if (!by || !position) return;
    event.preventDefault();
    place({ x: position.x + by[0], y: position.y + by[1] });
  }

  return (
    <>
      {open && (
        <div
          ref={pad}
          className="scratchpad"
          role="dialog"
          aria-label="Scratchpad"
          style={position ? { left: position.x, top: position.y } : { visibility: "hidden" }}
        >
          <div className="scratchpad-bar">
            <div
              className="scratchpad-handle"
              role="button"
              tabIndex={0}
              aria-label="Move scratchpad (drag, or use the arrow keys)"
              onPointerDown={startMove}
              onPointerMove={move}
              onPointerUp={() => (grab.current = null)}
              onPointerCancel={() => (grab.current = null)}
              onKeyDown={moveWithKeys}
            >
              <GripHorizontal size={16} aria-hidden="true" />
              <span>Scratchpad</span>
            </div>
            <button type="button" className={erasing ? "" : "is-active"} aria-pressed={!erasing} aria-label="Pencil" title="Pencil" onClick={() => setErasing(false)}><Pencil size={15} /></button>
            <button type="button" className={erasing ? "is-active" : ""} aria-pressed={erasing} aria-label="Eraser" title="Eraser" onClick={() => setErasing(true)}><Eraser size={15} /></button>
            <button type="button" aria-label="Undo last stroke" title="Undo" onClick={undo} disabled={strokeCount === 0}><Undo2 size={15} /></button>
            <button type="button" aria-label="Clear scratchpad" title="Clear" onClick={clear} disabled={strokeCount === 0}><Trash2 size={15} /></button>
            <button type="button" aria-label="Close scratchpad" title="Close" onClick={() => setOpen(false)}><X size={15} /></button>
          </div>
          <canvas
            ref={canvas}
            className="scratchpad-sheet"
            aria-label="Drawing area"
            onPointerDown={startStroke}
            onPointerMove={extendStroke}
            onPointerUp={endStroke}
            onPointerCancel={endStroke}
          />
        </div>
      )}
      <button ref={toggle} type="button" className="scratchpad-toggle" aria-label={open ? "Close scratchpad" : "Open scratchpad"} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        <Pencil size={20} />
      </button>
    </>
  );
}
