export const COMPONENT_GROUPS = [
  {
    id: "actions",
    labelID: "Aksi & Form",
    labelEN: "Actions & Forms",
    items: [
      {
        id: "button",
        name: "Button",
        descID: "Tombol aksi dengan varian primary, secondary, outline, ghost, dan status loading.",
        descEN: "Action buttons with primary, secondary, outline, ghost, and loading states.",
        code: `<div className="flex flex-wrap items-center gap-3">
  <button className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors">
    Primary Action
  </button>
  <button className="px-4 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-sm font-semibold transition-colors">
    Secondary
  </button>
  <button className="px-4 py-2.5 rounded-xl border border-neutral-200 hover:border-neutral-400 text-sm font-semibold transition-colors">
    Outline
  </button>
  <button className="px-4 py-2.5 rounded-xl hover:bg-neutral-100 text-neutral-600 text-sm font-semibold transition-colors">
    Ghost
  </button>
</div>`,
      },
      {
        id: "input-otp",
        name: "Input & OTP",
        descID: "Kolom input pencarian bersih dan kotak kode verifikasi 6 digit dengan auto-focus.",
        descEN: "Clean search input and 6-digit verification OTP slots with auto-advance focus.",
        code: `const [otp, setOtp] = useState(["4", "8", "2", "", "", ""]);

<div className="flex items-center gap-2">
  {otp.map((digit, i) => (
    <input
      key={i}
      maxLength={1}
      value={digit}
      onChange={(e) => handleOtpChange(i, e.target.value)}
      className="w-11 h-12 text-center font-mono text-lg font-bold rounded-xl border border-neutral-200 focus:border-emerald-700 focus:outline-none"
    />
  ))}
</div>`,
      },
      {
        id: "switch-slider",
        name: "Switch & Slider",
        descID: "Kontrol toggle switch aksesibel, checkbox, dan range slider interaktif.",
        descEN: "Accessible toggle switches, checkboxes, and an interactive range slider.",
        code: `<button
  role="switch"
  aria-checked={enabled}
  onClick={() => setEnabled(!enabled)}
  className={\`relative inline-flex h-6 w-11 items-center rounded-full transition-colors \${
    enabled ? "bg-emerald-700" : "bg-neutral-300"
  }\`}
>
  <span
    className={\`inline-block h-4 w-4 rounded-full bg-white transition-transform \${
      enabled ? "translate-x-6" : "translate-x-1"
    }\`}
  />
</button>`,
      },
      {
        id: "dropdown",
        name: "Dropdown Menu",
        descID: "Menu aksi melayang dengan pemisah bagian, shortcut keyboard, dan tutup klik luar.",
        descEN: "Floating action menu with section dividers, key hints, and click-outside dismissal.",
        code: `<div className="relative inline-block">
  <button
    onClick={() => setOpen(!open)}
    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold"
  >
    Account Menu
  </button>
  {open && (
    <div className="absolute right-0 mt-2 w-52 rounded-2xl border bg-white p-1.5 shadow-lg">
      <button className="w-full text-left px-3 py-2 rounded-xl text-sm hover:bg-neutral-100">
        Profile Settings
      </button>
      <button className="w-full text-left px-3 py-2 rounded-xl text-sm hover:bg-neutral-100">
        Team Billing
      </button>
    </div>
  )}
</div>`,
      },
    ],
  },
  {
    id: "feedback",
    labelID: "Feedback & Overlay",
    labelEN: "Feedback & Overlays",
    items: [
      {
        id: "alert",
        name: "Alert Banner",
        descID: "Pesan notifikasi kontekstual (Info, Sukses, Peringatan, Error) yang bisa ditutup.",
        descEN: "Contextual callout banners (Info, Success, Warning, Error) with dismiss support.",
        code: `<div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
  <div className="space-y-0.5">
    <h4 className="text-sm font-bold">Deployment completed</h4>
    <p className="text-xs text-emerald-800">
      Your production build is live and serving traffic.
    </p>
  </div>
</div>`,
      },
      {
        id: "badge",
        name: "Badge & Tags",
        descID: "Label status minimalis dengan titik indikator dan tag filter yang bisa dihapus.",
        descEN: "Minimal status pills with live dots and interactive removable filter tags.",
        code: `<div className="flex flex-wrap items-center gap-2">
  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold">
    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
    Operational
  </span>
  <span className="px-3 py-1 rounded-full border border-neutral-200 text-xs font-semibold">
    v2.4.0
  </span>
</div>`,
      },
      {
        id: "dialog",
        name: "Modal Dialog",
        descID: "Dialog konfirmasi dengan backdrop blur halus, animasi spring, dan tutup via tombol Esc.",
        descEN: "Confirmation dialog with soft backdrop blur, spring entrance, and Esc dismissal.",
        code: `{open && (
  <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
    <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl space-y-4">
      <h3 className="text-lg font-extrabold">Publish changes?</h3>
      <p className="text-sm text-neutral-600">
        This will immediately deploy your updated layout to production.
      </p>
      <div className="flex justify-end gap-2 pt-2">
        <button onClick={() => setOpen(false)} className="px-4 py-2 rounded-xl border text-sm">
          Cancel
        </button>
        <button className="px-4 py-2 rounded-xl bg-emerald-800 text-white text-sm font-bold">
          Confirm
        </button>
      </div>
    </div>
  </div>
)}`,
      },
      {
        id: "toast-tooltip",
        name: "Toast & Tooltip",
        descID: "Pemicu notifikasi toast bertumpuk dan tooltip mengambang saat elemen di-hover.",
        descEN: "Stacked toast notification trigger and crisp hover tooltips.",
        code: `<div className="relative group inline-block">
  <button className="px-4 py-2 rounded-xl border text-sm font-semibold">
    Hover for Tooltip
  </button>
  <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-neutral-900 text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
    Quick keyboard shortcut: Ctrl+S
  </span>
</div>`,
      },
    ],
  },
  {
    id: "layout",
    labelID: "Navigasi & Data",
    labelEN: "Navigation & Data",
    items: [
      {
        id: "tabs",
        name: "Segmented Tabs",
        descID: "Tab tersegmentasi dengan latar geser pegas (layoutId) yang mulus saat berpindah.",
        descEN: "Segmented pill tabs with a shared spring sliding background indicator.",
        code: `<div className="inline-flex p-1 rounded-2xl bg-neutral-100 border">
  {tabs.map((tab) => (
    <button
      key={tab.id}
      onClick={() => setActive(tab.id)}
      className="relative px-4 py-2 rounded-xl text-xs font-bold"
    >
      {active === tab.id && (
        <motion.span
          layoutId="segmentedPill"
          className="absolute inset-0 rounded-xl bg-white shadow-xs"
        />
      )}
      <span className="relative z-10">{tab.label}</span>
    </button>
  ))}
</div>`,
      },
      {
        id: "accordion",
        name: "Accordion",
        descID: "Panel buka-tutup halus untuk FAQ, pengaturan lanjutan, atau detail spesifikasi.",
        descEN: "Smooth collapsible disclosures for FAQs, settings, or technical specs.",
        code: `<div className="divide-y rounded-2xl border overflow-hidden">
  {items.map((item) => (
    <div key={item.id}>
      <button
        onClick={() => toggle(item.id)}
        className="w-full px-5 py-4 flex items-center justify-between text-left text-sm font-bold"
      >
        <span>{item.q}</span>
        <ChevronDown className={open === item.id ? "rotate-180 transition-transform" : "transition-transform"} />
      </button>
      {open === item.id && (
        <div className="px-5 pb-4 text-sm text-neutral-600">{item.a}</div>
      )}
    </div>
  ))}
</div>`,
      },
      {
        id: "table",
        name: "Data Table",
        descID: "Tabel data responsif dengan filter status instan dan badge warna bersih.",
        descEN: "Responsive data table with instant status filtering and clean status badges.",
        code: `<div className="overflow-x-auto rounded-2xl border">
  <table className="w-full text-left text-sm">
    <thead className="bg-neutral-50 text-xs text-neutral-500">
      <tr>
        <th className="px-4 py-3">Invoice</th>
        <th className="px-4 py-3">Client</th>
        <th className="px-4 py-3">Status</th>
        <th className="px-4 py-3 text-right">Amount</th>
      </tr>
    </thead>
    <tbody className="divide-y">
      {/* rows */}
    </tbody>
  </table>
</div>`,
      },
      {
        id: "skeleton",
        name: "Skeleton Loader",
        descID: "Placeholder loading shimmer yang mencegah layout shift saat mengambil data API.",
        descEN: "Shimmer loading placeholders that prevent layout shift while fetching API data.",
        code: `<div className="rounded-2xl border p-5 flex items-center gap-4 animate-pulse">
  <div className="w-12 h-12 rounded-2xl bg-neutral-200" />
  <div className="flex-1 space-y-2.5">
    <div className="h-3.5 w-1/3 rounded-full bg-neutral-200" />
    <div className="h-3 w-2/3 rounded-full bg-neutral-100" />
  </div>
</div>`,
      },
    ],
  },
];

export const ALL_COMPONENTS = COMPONENT_GROUPS.flatMap((g) =>
  g.items.map((item) => ({ ...item, groupId: g.id }))
);
