import { useState, useRef } from "react";
import {
  Monitor,
  Server,
  Database,
  Zap,
  Shield,
  Sparkles,
  Plus,
  Download,
  RotateCcw,
  Trash2,
  Link2,
} from "lucide-react";

const NODE_TYPES = {
  client: { label: "Web App", icon: Monitor, color: "#2F6657", darkColor: "#60A5FA" },
  api: { label: "API Server", icon: Server, color: "#3D5A80", darkColor: "#818CF8" },
  db: { label: "Database", icon: Database, color: "#4A5552", darkColor: "#38BDF8" },
  cache: { label: "Redis Cache", icon: Zap, color: "#B45309", darkColor: "#FBBF24" },
  auth: { label: "Auth / JWT", icon: Shield, color: "#6D28D9", darkColor: "#C084FC" },
  ai: { label: "AI Service", icon: Sparkles, color: "#0F766E", darkColor: "#34D399" },
};

const PRESETS = {
  pos: {
    labelID: "POS Cloud",
    labelEN: "Cloud POS",
    nodes: [
      { id: "n1", type: "client", title: "Next.js POS", sub: "Kasir & QR", x: 36, y: 62 },
      { id: "n2", type: "client", title: "Dapur KDS", sub: "Layar Real-Time", x: 36, y: 214 },
      { id: "n3", type: "api", title: "NestJS API", sub: "REST + WebSocket", x: 270, y: 136 },
      { id: "n4", type: "db", title: "PostgreSQL", sub: "Stok & Transaksi", x: 515, y: 74 },
      { id: "n5", type: "ai", title: "AI Insight", sub: "Analisis Margin", x: 515, y: 214 },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n3" },
      { id: "e2", from: "n2", to: "n3" },
      { id: "e3", from: "n3", to: "n4" },
      { id: "e4", from: "n3", to: "n5" },
    ],
  },
  ecommerce: {
    labelID: "E-Commerce",
    labelEN: "E-Commerce",
    nodes: [
      { id: "n1", type: "client", title: "Storefront", sub: "Next.js SSR", x: 40, y: 136 },
      { id: "n2", type: "auth", title: "Auth & Session", sub: "JWT / OAuth", x: 265, y: 48 },
      { id: "n3", type: "api", title: "Order Service", sub: "Checkout & Ongkir", x: 265, y: 218 },
      { id: "n4", type: "cache", title: "Edge Cache", sub: "Katalog Cepat", x: 515, y: 74 },
      { id: "n5", type: "db", title: "PostgreSQL", sub: "Produk & Order", x: 515, y: 214 },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2" },
      { id: "e2", from: "n1", to: "n3" },
      { id: "e3", from: "n2", to: "n4" },
      { id: "e4", from: "n3", to: "n5" },
    ],
  },
  saas: {
    labelID: "SaaS Modern",
    labelEN: "Modern SaaS",
    nodes: [
      { id: "n1", type: "client", title: "Dashboard App", sub: "React / Next.js", x: 42, y: 136 },
      { id: "n2", type: "api", title: "API Gateway", sub: "Rate Limit & RBAC", x: 270, y: 136 },
      { id: "n3", type: "cache", title: "Queue Worker", sub: "Background Jobs", x: 515, y: 66 },
      { id: "n4", type: "db", title: "Supabase DB", sub: "Postgres + Realtime", x: 515, y: 214 },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2" },
      { id: "e2", from: "n2", to: "n3" },
      { id: "e3", from: "n2", to: "n4" },
    ],
  },
};

const NODE_W = 166;
const NODE_H = 66;
const CANVAS_W = 720;
const CANVAS_H = 340;

export default function ArchitectureCanvas({ isID, onNotify }) {
  const [presetKey, setPresetKey] = useState("pos");
  const [nodes, setNodes] = useState(PRESETS.pos.nodes);
  const [edges, setEdges] = useState(PRESETS.pos.edges);
  const [selectedId, setSelectedId] = useState(null);
  const [connectFrom, setConnectFrom] = useState(null);

  const canvasRef = useRef(null);
  const dragRef = useRef(null);

  const loadPreset = (key) => {
    setPresetKey(key);
    setNodes(PRESETS[key].nodes.map((n) => ({ ...n })));
    setEdges(PRESETS[key].edges.map((e) => ({ ...e })));
    setSelectedId(null);
    setConnectFrom(null);
  };

  const handlePointerDown = (e, node) => {
    e.stopPropagation();

    if (connectFrom) {
      if (connectFrom !== node.id) {
        const exists = edges.some(
          (ed) =>
            (ed.from === connectFrom && ed.to === node.id) ||
            (ed.from === node.id && ed.to === connectFrom)
        );
        if (!exists) {
          setEdges((prev) => [
            ...prev,
            { id: `e-${Date.now()}`, from: connectFrom, to: node.id },
          ]);
        }
      }
      setConnectFrom(null);
      setSelectedId(node.id);
      return;
    }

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
    const nextX = Math.max(12, Math.min(CANVAS_W - NODE_W - 12, drag.origX + dx));
    const nextY = Math.max(12, Math.min(CANVAS_H - NODE_H - 12, drag.origY + dy));

    setNodes((prev) =>
      prev.map((n) => (n.id === drag.id ? { ...n, x: nextX, y: nextY } : n))
    );
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const addNode = (typeKey) => {
    const meta = NODE_TYPES[typeKey];
    const id = `n-${Date.now()}`;
    const offset = (nodes.length % 5) * 26;
    const newNode = {
      id,
      type: typeKey,
      title: meta.label,
      sub: isID ? "Seret untuk atur" : "Drag to move",
      x: Math.min(CANVAS_W - NODE_W - 24, 180 + offset),
      y: Math.min(CANVAS_H - NODE_H - 24, 90 + (nodes.length % 4) * 32),
    };
    setNodes((prev) => [...prev, newNode]);
    setSelectedId(id);
  };

  const deleteSelected = () => {
    if (!selectedId) return;
    setNodes((prev) => prev.filter((n) => n.id !== selectedId));
    setEdges((prev) =>
      prev.filter((e) => e.from !== selectedId && e.to !== selectedId)
    );
    setSelectedId(null);
    setConnectFrom(null);
  };

  const getEdgePath = (fromNode, toNode) => {
    const x1 = fromNode.x + NODE_W;
    const y1 = fromNode.y + NODE_H / 2;
    const x2 = toNode.x;
    const y2 = toNode.y + NODE_H / 2;
    const dx = Math.max(48, Math.abs(x2 - x1) * 0.45);
    return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
  };

  const exportSvg = () => {
    const paths = edges
      .map((edge) => {
        const a = nodes.find((n) => n.id === edge.from);
        const b = nodes.find((n) => n.id === edge.to);
        if (!a || !b) return "";
        return `<path d="${getEdgePath(a, b)}" fill="none" stroke="#2F6657" stroke-width="2" stroke-dasharray="6 5" opacity="0.65"/>`;
      })
      .join("");

    const boxes = nodes
      .map((n) => {
        const meta = NODE_TYPES[n.type] || NODE_TYPES.api;
        const safeTitle = n.title.replace(/&/g, "&amp;").replace(/</g, "&lt;");
        const safeSub = n.sub.replace(/&/g, "&amp;").replace(/</g, "&lt;");
        return `
          <g transform="translate(${n.x}, ${n.y})">
            <rect width="${NODE_W}" height="${NODE_H}" rx="16" fill="#FFFFFF" stroke="#E4E8E5" stroke-width="1.5"/>
            <rect x="12" y="15" width="36" height="36" rx="10" fill="${meta.color}" opacity="0.14"/>
            <circle cx="30" cy="33" r="6" fill="${meta.color}"/>
            <text x="58" y="30" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#181B1A">${safeTitle}</text>
            <text x="58" y="47" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#687470">${safeSub}</text>
          </g>`;
      })
      .join("");

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${CANVAS_W}" height="${CANVAS_H}" viewBox="0 0 ${CANVAS_W} ${CANVAS_H}">
      <rect width="100%" height="100%" rx="24" fill="#F8FAF9"/>
      ${paths}
      ${boxes}
    </svg>`;

    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `architecture-${presetKey}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify?.(isID ? "Diagram SVG berhasil diunduh" : "SVG diagram downloaded");
  };

  const selectedNode = nodes.find((n) => n.id === selectedId) || null;

  return (
    <div className="space-y-5">
      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {Object.entries(PRESETS).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => loadPreset(key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                presetKey === key
                  ? "bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B] border-transparent"
                  : "bg-[var(--bg-surface)] text-[var(--text-subtle)] border-[var(--border-main)] hover:text-[var(--text-main)]"
              }`}
            >
              {isID ? item.labelID : item.labelEN}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => loadPreset(presetKey)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-subtle)] hover:text-[var(--text-main)] transition-colors cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={exportSvg}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-hover)] text-white dark:text-[#0A0A0B] text-xs font-bold transition-colors cursor-pointer"
          >
            <Download size={13} />
            <span>{isID ? "Unduh SVG" : "Export SVG"}</span>
          </button>
        </div>
      </div>

      {/* Add Node Palette */}
      <div className="flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-main)]">
        <span className="text-[11px] font-semibold text-[var(--text-muted)] px-1">
          {isID ? "Tambah blok:" : "Add block:"}
        </span>
        {Object.entries(NODE_TYPES).map(([key, meta]) => {
          const Icon = meta.icon;
          return (
            <button
              key={key}
              type="button"
              onClick={() => addNode(key)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[var(--brand-blue)] text-xs font-semibold text-[var(--text-main)] transition-colors cursor-pointer"
            >
              <Plus size={12} className="text-[var(--brand-blue)]" />
              <Icon size={12} className="opacity-70" />
              <span>{meta.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Dotted Canvas */}
      <div className="overflow-x-auto rounded-3xl border border-[var(--border-main)] bg-[var(--bg-elevated)]">
        <div
          ref={canvasRef}
          onClick={() => {
            setSelectedId(null);
            setConnectFrom(null);
          }}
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
          {/* Animated SVG Bezier Data-Flow Edges */}
          <svg
            viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {edges.map((edge) => {
              const a = nodes.find((n) => n.id === edge.from);
              const b = nodes.find((n) => n.id === edge.to);
              if (!a || !b) return null;
              const d = getEdgePath(a, b);
              return (
                <g key={edge.id}>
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
                    strokeWidth="2"
                    strokeDasharray="6 10"
                    className="canvas-flow-line"
                  />
                </g>
              );
            })}
          </svg>

          {/* Draggable Nodes */}
          {nodes.map((node) => {
            const meta = NODE_TYPES[node.type] || NODE_TYPES.api;
            const Icon = meta.icon;
            const isSelected = selectedId === node.id;
            const isConnectSource = connectFrom === node.id;

            return (
              <div
                key={node.id}
                onPointerDown={(e) => handlePointerDown(e, node)}
                style={{
                  left: `${(node.x / CANVAS_W) * 100}%`,
                  top: `${(node.y / CANVAS_H) * 100}%`,
                  width: `${NODE_W}px`,
                  height: `${NODE_H}px`,
                }}
                className={`absolute rounded-2xl bg-[var(--bg-surface)] px-3 py-2.5 flex items-center gap-2.5 shadow-sm transition-shadow cursor-grab active:cursor-grabbing ${
                  isConnectSource
                    ? "border-2 border-[var(--brand-blue)] ring-4 ring-[var(--brand-blue)]/15"
                    : isSelected
                      ? "border-2 border-[var(--brand-blue)] shadow-md"
                      : "border border-[var(--border-main)] hover:border-[var(--border-hover)]"
                }`}
              >
                <span className="w-9 h-9 rounded-xl tone-mint text-[var(--brand-blue)] flex items-center justify-center shrink-0">
                  <Icon size={16} />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-extrabold text-[var(--text-main)] truncate">
                    {node.title}
                  </span>
                  <span className="block text-[10.5px] text-[var(--text-muted)] truncate">
                    {node.sub}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Contextual Action Bar for Selected Node */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] text-xs">
        {selectedNode ? (
          <>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-semibold text-[var(--text-muted)]">
                {isID ? "Edit blok:" : "Edit block:"}
              </span>
              <input
                type="text"
                value={selectedNode.title}
                onChange={(e) =>
                  setNodes((prev) =>
                    prev.map((n) =>
                      n.id === selectedNode.id
                        ? { ...n, title: e.target.value }
                        : n
                    )
                  )
                }
                className="px-2.5 py-1 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-main)] text-xs font-bold text-[var(--text-main)] w-36 focus:outline-none focus:border-[var(--brand-blue)]"
              />
              <input
                type="text"
                value={selectedNode.sub}
                onChange={(e) =>
                  setNodes((prev) =>
                    prev.map((n) =>
                      n.id === selectedNode.id
                        ? { ...n, sub: e.target.value }
                        : n
                    )
                  )
                }
                className="px-2.5 py-1 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-main)] text-xs text-[var(--text-subtle)] w-40 focus:outline-none focus:border-[var(--brand-blue)]"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setConnectFrom((prev) =>
                    prev === selectedNode.id ? null : selectedNode.id
                  )
                }
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold border transition-colors cursor-pointer ${
                  connectFrom === selectedNode.id
                    ? "bg-[var(--brand-blue)] text-white dark:text-[#0A0A0B] border-transparent"
                    : "bg-[var(--bg-elevated)] text-[var(--text-main)] border-[var(--border-main)] hover:border-[var(--brand-blue)]"
                }`}
              >
                <Link2 size={13} />
                <span>
                  {connectFrom === selectedNode.id
                    ? isID
                      ? "Klik blok tujuan..."
                      : "Click target block..."
                    : isID
                      ? "Sambungkan"
                      : "Connect"}
                </span>
              </button>

              <button
                type="button"
                onClick={deleteSelected}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-red-500/30 text-red-500 hover:bg-red-500/10 font-semibold transition-colors cursor-pointer"
              >
                <Trash2 size={13} />
                <span>{isID ? "Hapus" : "Delete"}</span>
              </button>
            </div>
          </>
        ) : (
          <p className="text-[var(--text-subtle)]">
            {isID
              ? "Tip: Seret blok mana saja untuk mengatur tata letak, atau klik blok untuk mengganti label & menyambungkan garis."
              : "Tip: Drag any block freely on the canvas, or click a block to rename it and connect data lines."}
          </p>
        )}
      </div>
    </div>
  );
}
