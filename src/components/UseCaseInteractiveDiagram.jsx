import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  CreditCard,
  ChefHat,
  ShieldCheck,
  Store,
  Video,
  Package,
  Monitor,
  Server,
  Database,
  RotateCcw,
  CheckCircle2,
  Move,
  Sparkles,
} from "lucide-react";

const ACTOR_ICONS = {
  cashier: CreditCard,
  kitchen: ChefHat,
  user: User,
  admin: ShieldCheck,
  store: Store,
  video: Video,
  box: Package,
};

const LAYER_ICONS = {
  client: Monitor,
  backend: Server,
  data: Database,
};

const CANVAS_W = 860;
const CANVAS_H = 380;
const ACTOR_W = 178;
const ACTOR_H = 62;
const ARCH_W = 194;
const ARCH_H = 74;

function buildInitialGraph(actors, architecture) {
  const nodes = [];
  const edges = [];

  // Column 1 (Left): User Roles vertically centered
  const actorCount = Math.max(1, actors.length);
  const actorGap = Math.min(20, Math.max(12, (CANVAS_H - 48 - actorCount * ACTOR_H) / Math.max(1, actorCount - 1)));
  const totalActorH = actorCount * ACTOR_H + (actorCount - 1) * actorGap;
  const startActorY = Math.max(20, (CANVAS_H - totalActorH) / 2);

  actors.forEach((actor, idx) => {
    nodes.push({
      id: `actor-${idx}`,
      kind: "actor",
      index: idx,
      title: actor.role,
      sub: `${actor.tasks.length} aktivitas`,
      tasks: actor.tasks,
      icon: actor.icon,
      x: 24,
      y: Math.round(startActorY + idx * (ACTOR_H + actorGap)),
      w: ACTOR_W,
      h: ACTOR_H,
    });
  });

  // Columns 2..4 (Center -> Right): Architecture Layers flowing left-to-right
  const archYOffsets = [68, 152, 236];

  architecture.forEach((layer, idx) => {
    const colX =
      architecture.length === 3
        ? [268, 464, 650][idx]
        : 268 + idx * 195;
    // Slight diagonal staggered aesthetic so curved Bezier flows look dynamic and readable
    const colY =
      architecture.length === 3
        ? [54, 152, 248][idx]
        : archYOffsets[idx % archYOffsets.length];

    nodes.push({
      id: `arch-${idx}`,
      kind: "arch",
      index: idx,
      title: layer.label,
      sub: layer.chips.slice(0, 2).join(" · "),
      chips: layer.chips,
      icon: layer.layer,
      x: Math.min(CANVAS_W - ARCH_W - 18, colX),
      y: Math.min(CANVAS_H - ARCH_H - 18, colY),
      w: ARCH_W,
      h: ARCH_H,
    });
  });

  // Connect every Actor -> first Architecture Layer (Client / Interface)
  if (architecture.length > 0) {
    actors.forEach((_, idx) => {
      edges.push({
        id: `e-a${idx}-0`,
        from: `actor-${idx}`,
        to: "arch-0",
        actorIdx: idx,
      });
    });
  }

  // Connect Architecture Layer i -> Layer i+1 (Client -> API -> Data)
  for (let i = 0; i < architecture.length - 1; i++) {
    edges.push({
      id: `e-arch-${i}-${i + 1}`,
      from: `arch-${i}`,
      to: `arch-${i + 1}`,
      actorIdx: null, // shared backbone
    });
  }

  return { nodes, edges };
}

function computeBezier(a, b) {
  const x1 = a.x + a.w;
  const y1 = a.y + a.h / 2;
  const x2 = b.x;
  const y2 = b.y + b.h / 2;
  const dx = Math.max(46, Math.abs(x2 - x1) * 0.45);
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

export default function UseCaseInteractiveDiagram({
  actors = [],
  architecture = [],
  actorsTitle,
  archTitle,
  isID,
  projectId,
}) {
  const initial = useMemo(
    () => buildInitialGraph(actors, architecture),
    [actors, architecture]
  );

  const [nodes, setNodes] = useState(initial.nodes);
  const [edges, setEdges] = useState(initial.edges);
  const [selectedId, setSelectedId] = useState("actor-0");

  const canvasRef = useRef(null);
  const dragRef = useRef(null);

  useEffect(() => {
    setNodes(initial.nodes);
    setEdges(initial.edges);
    setSelectedId(initial.nodes[0]?.id || null);
  }, [initial, projectId]);

  const handlePointerDown = (e, node) => {
    e.stopPropagation();
    setSelectedId(node.id);
    if (!canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = CANVAS_W / rect.width;
    const scaleY = CANVAS_H / rect.height;

    dragRef.current = {
      id: node.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: node.x,
      origY: node.y,
      w: node.w,
      h: node.h,
      scaleX,
      scaleY,
    };

    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = (e.clientX - drag.startX) * drag.scaleX;
    const dy = (e.clientY - drag.startY) * drag.scaleY;
    const nextX = Math.max(12, Math.min(CANVAS_W - drag.w - 12, drag.origX + dx));
    const nextY = Math.max(12, Math.min(CANVAS_H - drag.h - 12, drag.origY + dy));

    setNodes((prev) =>
      prev.map((n) => (n.id === drag.id ? { ...n, x: nextX, y: nextY } : n))
    );
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const handleReset = () => {
    setNodes(initial.nodes.map((n) => ({ ...n })));
    setSelectedId(initial.nodes[0]?.id || null);
  };

  const selectedNode = nodes.find((n) => n.id === selectedId) || nodes[0] || null;
  const activeActorIdx =
    selectedNode?.kind === "actor" ? selectedNode.index : null;

  return (
    <div className="space-y-5">
      {/* Section Header + Quick Role Filter Pills + Reset */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-[-0.03em] text-[var(--text-main)]">
            {actorsTitle} &amp; {archTitle}
          </h2>
          <p className="text-sm text-[var(--text-subtle)]">
            {isID
              ? "Seret blok bebas di kanvas atau klik peran pengguna untuk melihat jalur alirannya ke sistem."
              : "Drag blocks freely on the canvas or click any user role to trace its live path through the system."}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--brand-blue)] text-xs font-bold text-[var(--text-main)] transition-colors self-start sm:self-auto shrink-0 cursor-pointer"
        >
          <RotateCcw size={13} />
          <span>{isID ? "Reset Posisi" : "Reset Layout"}</span>
        </button>
      </div>

      {/* Quick Clickable Role & Layer Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {nodes.map((node) => {
          const active = node.id === selectedId;
          const Icon =
            node.kind === "actor"
              ? ACTOR_ICONS[node.icon] || User
              : LAYER_ICONS[node.icon] || Server;

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                active
                  ? "bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B] border-transparent shadow-2xs"
                  : "bg-[var(--bg-surface)] text-[var(--text-subtle)] border-[var(--border-main)] hover:text-[var(--text-main)] hover:border-[var(--border-hover)]"
              }`}
            >
              <Icon size={13} className="shrink-0" />
              <span>{node.title}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Playground-Style Dotted Blueprint Canvas */}
      <div className="overflow-x-auto rounded-3xl border border-[var(--border-main)] bg-[var(--bg-elevated)] shadow-xs">
        <div
          ref={canvasRef}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          style={{
            minWidth: `${CANVAS_W}px`,
            height: `${CANVAS_H}px`,
            backgroundImage:
              "radial-gradient(var(--border-hover) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
          className="relative w-full select-none touch-none"
        >
          {/* Subtle Column Zone Labels */}
          <div className="pointer-events-none absolute top-3 left-6 text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-muted)] opacity-75">
            {actorsTitle}
          </div>
          <div className="pointer-events-none absolute top-3 left-[270px] text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-muted)] opacity-75">
            {archTitle}
          </div>

          {/* Animated SVG Bezier Data-Flow Edges + Moving Data Packets */}
          <svg
            viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {edges.map((edge, idx) => {
              const a = nodes.find((n) => n.id === edge.from);
              const b = nodes.find((n) => n.id === edge.to);
              if (!a || !b) return null;
              const d = computeBezier(a, b);

              // Highlight all backbone lines + lines belonging to the selected actor (or all when an arch layer is selected)
              const isHighlighted =
                activeActorIdx === null ||
                edge.actorIdx === null ||
                edge.actorIdx === activeActorIdx;

              return (
                <g key={edge.id} opacity={isHighlighted ? 1 : 0.2}>
                  <path
                    d={d}
                    fill="none"
                    stroke="var(--border-hover)"
                    strokeWidth="2"
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke="var(--brand-blue)"
                    strokeWidth={isHighlighted ? "2.2" : "1.5"}
                    strokeDasharray="6 10"
                    className="canvas-flow-line"
                  />
                  {isHighlighted && (
                    <circle r="3.8" fill="var(--brand-blue)">
                      <animateMotion
                        dur={`${1.8 + (idx % 3) * 0.35}s`}
                        repeatCount="indefinite"
                        path={d}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Draggable Interactive Nodes */}
          {nodes.map((node) => {
            const isActor = node.kind === "actor";
            const Icon = isActor
              ? ACTOR_ICONS[node.icon] || User
              : LAYER_ICONS[node.icon] || Server;
            const isSelected = node.id === selectedId;
            const isDimmed =
              activeActorIdx !== null && isActor && node.index !== activeActorIdx;

            return (
              <motion.div
                key={node.id}
                onPointerDown={(e) => handlePointerDown(e, node)}
                animate={{ opacity: isDimmed ? 0.55 : 1 }}
                transition={{ duration: 0.2 }}
                style={{
                  left: `${(node.x / CANVAS_W) * 100}%`,
                  top: `${(node.y / CANVAS_H) * 100}%`,
                  width: `${node.w}px`,
                  height: `${node.h}px`,
                }}
                className={`absolute rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-sm transition-shadow cursor-grab active:cursor-grabbing ${
                  isSelected
                    ? "tone-mint border-2 border-[var(--brand-blue)] shadow-md z-20"
                    : "bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[var(--brand-blue)]/60 z-10"
                }`}
              >
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isSelected
                      ? "bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B]"
                      : isActor
                        ? "tone-mint text-[var(--brand-blue)]"
                        : "bg-[var(--bg-elevated)] text-[var(--brand-blue)]"
                  }`}
                >
                  <Icon size={16} />
                </span>

                <div className="min-w-0 flex-1">
                  <span className="block text-xs font-extrabold text-[var(--text-main)] truncate">
                    {node.title}
                  </span>
                  <span className="block text-[10.5px] font-medium text-[var(--text-muted)] truncate">
                    {isActor
                      ? `${node.tasks.length} ${isID ? "aktivitas" : "tasks"}`
                      : node.sub}
                  </span>
                </div>
              </motion.div>
            );
          })}

          {/* Subtle Bottom-Right Drag Hint */}
          <div className="pointer-events-none absolute bottom-3 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-surface)]/90 border border-[var(--border-main)] text-[10.5px] font-semibold text-[var(--text-muted)]">
            <Move size={11} />
            <span>{isID ? "Bisa digeser bebas" : "Drag nodes freely"}</span>
          </div>
        </div>
      </div>

      {/* Live Detail Inspector Below Canvas for the Selected Role or Architecture Layer */}
      <AnimatePresence mode="wait">
        {selectedNode && (
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs"
          >
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--brand-blue)]">
                <Sparkles size={12} />
                <span>
                  {selectedNode.kind === "actor"
                    ? isID
                      ? "Detail Peran Pengguna"
                      : "User Role Details"
                    : isID
                      ? "Modul Arsitektur"
                      : "Architecture Layer"}
                </span>
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-[var(--text-main)]">
                {selectedNode.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {(selectedNode.kind === "actor"
                ? selectedNode.tasks
                : selectedNode.chips
              ).map((entry) => (
                <span
                  key={entry}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl tone-mint text-xs font-semibold text-[var(--text-main)]"
                >
                  <CheckCircle2
                    size={13}
                    className="text-[var(--brand-blue)] shrink-0"
                  />
                  <span>{entry}</span>
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
