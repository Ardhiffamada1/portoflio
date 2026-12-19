import { useState, useEffect, useRef } from "react";
import { Shuffle, RotateCcw, Sparkles, ArrowDown } from "lucide-react";
import TechLogo from "../TechLogo";

const STACK_BODIES = [
  { id: "nextjs", label: "Next.js", w: 118, h: 46 },
  { id: "typescript", label: "TypeScript", w: 136, h: 46 },
  { id: "react", label: "React", w: 108, h: 46 },
  { id: "nestjs", label: "NestJS", w: 114, h: 46 },
  { id: "laravel", label: "Laravel", w: 116, h: 46 },
  { id: "postgresql", label: "PostgreSQL", w: 140, h: 46 },
  { id: "supabase", label: "Supabase", w: 128, h: 46 },
  { id: "docker", label: "Docker", w: 114, h: 46 },
  { id: "tailwindcss", label: "Tailwind", w: 122, h: 46 },
  { id: "aws", label: "AWS", w: 98, h: 46 },
];

const ARENA_H = 340;

function createInitialBodies(arenaW) {
  const safeW = Math.max(320, arenaW);
  return STACK_BODIES.map((item, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const spreadX = (safeW - item.w - 40) * ((col + 0.5) / 3);
    return {
      ...item,
      x: Math.max(16, Math.min(safeW - item.w - 16, 20 + spreadX + ((idx % 2) * 18 - 9))),
      y: 16 + row * 56,
      vx: ((idx % 2 === 0 ? 1 : -1) * (1.2 + (idx % 3) * 0.5)),
      vy: 0,
      angle: ((idx % 5) - 2) * 3.5,
      va: ((idx % 2 === 0 ? 1 : -1) * 0.4),
    };
  });
}

export default function PhysicsStackBox({ isID }) {
  const arenaRef = useRef(null);
  const bodiesRef = useRef([]);
  const elsRef = useRef({});
  const dragRef = useRef(null);
  const gravityRef = useRef(true);

  const [zeroGravity, setZeroGravity] = useState(false);

  const syncDom = () => {
    const bodies = bodiesRef.current;
    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      const el = elsRef.current[b.id];
      if (el) {
        el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${b.angle.toFixed(1)}deg)`;
      }
    }
  };

  useEffect(() => {
    gravityRef.current = !zeroGravity;
    if (zeroGravity) {
      // Gentle upward float impulse when toggling zero gravity
      bodiesRef.current.forEach((b) => {
        b.vy -= 1.8 + Math.random() * 2.2;
        b.vx += (Math.random() - 0.5) * 3.5;
        b.va = (Math.random() - 0.5) * 1.6;
      });
    }
  }, [zeroGravity]);

  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena) return;
    bodiesRef.current = createInitialBodies(arena.clientWidth);
    syncDom();

    let rafId = 0;

    const tick = () => {
      const w = arena.clientWidth || 640;
      const h = ARENA_H;
      const bodies = bodiesRef.current;
      const useGravity = gravityRef.current;
      const dragId = dragRef.current?.id;

      // 1. Integrate forces & wall collisions
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (b.id === dragId) continue;

        if (useGravity) {
          b.vy += 0.42;
          b.vx *= 0.992;
          b.vy *= 0.995;
          b.va *= 0.96;
        } else {
          b.vx *= 0.996;
          b.vy *= 0.996;
          b.va *= 0.99;
        }

        b.x += b.vx;
        b.y += b.vy;
        b.angle += b.va;

        // Clamp rotation gently so labels stay readable
        if (b.angle > 24) {
          b.angle = 24;
          b.va *= -0.5;
        } else if (b.angle < -24) {
          b.angle = -24;
          b.va *= -0.5;
        }

        // Walls
        if (b.x < 10) {
          b.x = 10;
          b.vx = Math.abs(b.vx) * 0.68;
          b.va += b.vy * 0.08;
        } else if (b.x + b.w > w - 10) {
          b.x = w - b.w - 10;
          b.vx = -Math.abs(b.vx) * 0.68;
          b.va -= b.vy * 0.08;
        }

        if (b.y < 10) {
          b.y = 10;
          b.vy = Math.abs(b.vy) * 0.65;
        } else if (b.y + b.h > h - 10) {
          b.y = h - b.h - 10;
          b.vy = -Math.abs(b.vy) * (useGravity ? 0.52 : 0.78);
          if (useGravity) {
            b.vx *= 0.88;
            if (Math.abs(b.vy) < 0.7) b.vy = 0;
            b.angle *= 0.9;
          }
        }
      }

      // 2. Simple AABB body-to-body collisions
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];

          const overlapX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
          const overlapY = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);

          if (overlapX > 0 && overlapY > 0) {
            const aDragged = a.id === dragId;
            const bDragged = b.id === dragId;

            if (overlapX < overlapY) {
              const dir = a.x < b.x ? -1 : 1;
              const push = overlapX * 0.52;
              if (!aDragged) a.x += dir * push;
              if (!bDragged) b.x -= dir * push;

              const dvx = (b.vx - a.vx) * 0.55;
              if (!aDragged) a.vx += dvx;
              if (!bDragged) b.vx -= dvx;
            } else {
              const dir = a.y < b.y ? -1 : 1;
              const push = overlapY * 0.52;
              if (!aDragged) a.y += dir * push;
              if (!bDragged) b.y -= dir * push;

              const dvy = (b.vy - a.vy) * 0.45;
              if (!aDragged) a.vy += dvy;
              if (!bDragged) b.vy -= dvy;
            }
          }
        }
      }

      syncDom();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e, id) => {
    const arena = arenaRef.current;
    if (!arena) return;
    const rect = arena.getBoundingClientRect();
    const body = bodiesRef.current.find((b) => b.id === id);
    if (!body) return;

    dragRef.current = {
      id,
      offsetX: e.clientX - rect.left - body.x,
      offsetY: e.clientY - rect.top - body.y,
      lastX: e.clientX,
      lastY: e.clientY,
      vx: 0,
      vy: 0,
    };
    body.vx = 0;
    body.vy = 0;
    body.va = 0;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const drag = dragRef.current;
    const arena = arenaRef.current;
    if (!drag || !arena) return;
    const rect = arena.getBoundingClientRect();
    const body = bodiesRef.current.find((b) => b.id === drag.id);
    if (!body) return;

    const nextX = e.clientX - rect.left - drag.offsetX;
    const nextY = e.clientY - rect.top - drag.offsetY;
    drag.vx = Math.max(-18, Math.min(18, (e.clientX - drag.lastX) * 0.9));
    drag.vy = Math.max(-18, Math.min(18, (e.clientY - drag.lastY) * 0.9));
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;

    body.x = Math.max(10, Math.min(rect.width - body.w - 10, nextX));
    body.y = Math.max(10, Math.min(ARENA_H - body.h - 10, nextY));
    body.angle = Math.max(-20, Math.min(20, drag.vx * 0.8));
  };

  const handlePointerUp = () => {
    const drag = dragRef.current;
    if (!drag) return;
    const body = bodiesRef.current.find((b) => b.id === drag.id);
    if (body) {
      body.vx = drag.vx;
      body.vy = drag.vy;
      body.va = drag.vx * 0.14;
    }
    dragRef.current = null;
  };

  const handleShake = () => {
    bodiesRef.current.forEach((b) => {
      b.vx = (Math.random() - 0.5) * 14;
      b.vy = -(6 + Math.random() * 9);
      b.va = (Math.random() - 0.5) * 5;
    });
  };

  const handleReset = () => {
    const arena = arenaRef.current;
    if (!arena) return;
    bodiesRef.current = createInitialBodies(arena.clientWidth);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs sm:text-[13px] text-[var(--text-subtle)]">
          {isID
            ? "Tangkap, seret, dan lempar kartu stack di bawah ini — atau nyalakan mode tanpa gravitasi."
            : "Grab, toss, and collide the stack badges below — or toggle Zero Gravity mode."}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setZeroGravity((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              zeroGravity
                ? "bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B] border-transparent"
                : "bg-[var(--bg-surface)] text-[var(--text-main)] border-[var(--border-main)] hover:border-[var(--brand-blue)]"
            }`}
          >
            {zeroGravity ? <Sparkles size={13} /> : <ArrowDown size={13} />}
            <span>
              {zeroGravity
                ? isID
                  ? "Zero Gravity: Aktif"
                  : "Zero Gravity: On"
                : isID
                  ? "Zero Gravity"
                  : "Zero Gravity"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleShake}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--brand-blue)] text-xs font-bold text-[var(--text-main)] transition-colors cursor-pointer"
          >
            <Shuffle size={13} />
            <span>{isID ? "Kocok" : "Shake"}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-subtle)] hover:text-[var(--text-main)] transition-colors cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Interactive Physics Arena */}
      <div
        ref={arenaRef}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        style={{
          height: `${ARENA_H}px`,
          backgroundImage:
            "radial-gradient(var(--border-hover) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
        className="relative w-full rounded-3xl border border-[var(--border-main)] bg-[var(--bg-elevated)] overflow-hidden select-none touch-none"
      >
        {STACK_BODIES.map((item) => (
          <div
            key={item.id}
            ref={(el) => {
              elsRef.current[item.id] = el;
            }}
            onPointerDown={(e) => handlePointerDown(e, item.id)}
            style={{ width: `${item.w}px`, height: `${item.h}px` }}
            className="absolute top-0 left-0 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[var(--brand-blue)] shadow-sm px-3 flex items-center justify-center gap-2 cursor-grab active:cursor-grabbing will-change-transform"
          >
            <TechLogo id={item.id} className="w-5 h-5 shrink-0 pointer-events-none" />
            <span className="text-xs font-extrabold text-[var(--text-main)] pointer-events-none whitespace-nowrap">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
