import { useState, useEffect, useRef } from "react";
import {
  Plus,
  Trash2,
  Download,
  Copy,
  Check,
  Code,
  Briefcase,
  FolderGit2,
  RotateCcw,
  ArrowUp,
  ArrowDown,
  Save,
  ArrowLeft,
  Lock,
  User,
  ChevronDown,
  ChevronUp,
  Upload,
} from "lucide-react";

const SECRET_PASSCODE =
  import.meta.env.VITE_STUDIO_PASSCODE || "ardhiffa24";

export default function AdminStudio({
  portfolioData,
  onUpdateData,
  onResetData,
}) {
  const [unlocked, setUnlocked] = useState(() => {
    return sessionStorage.getItem("amp_studio_unlocked") === "true";
  });
  const [passInput, setPassInput] = useState("");
  const [passError, setPassError] = useState(false);

  const [editLang, setEditLang] = useState("ID");
  const [activeTab, setActiveTab] = useState("projects");
  const [draft, setDraft] = useState(portfolioData);
  const [jsonText, setJsonText] = useState("");
  const [jsonError, setJsonError] = useState("");
  const [copied, setCopied] = useState(false);
  const [saveStatus, setSaveStatus] = useState(""); // "" | "saving" | "disk" | "local"
  const [expandedProject, setExpandedProject] = useState(null);
  const [expandedExp, setExpandedExp] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null); // { type: 'project'|'exp', idx, id }
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (portfolioData) {
      setDraft(structuredClone(portfolioData));
      setJsonText(JSON.stringify(portfolioData, null, 2));
      setJsonError("");
    }
  }, [portfolioData]);

  const handleUnlock = (e) => {
    e.preventDefault();
    if (passInput === SECRET_PASSCODE) {
      sessionStorage.setItem("amp_studio_unlocked", "true");
      setUnlocked(true);
      setPassError(false);
    } else {
      setPassError(true);
    }
  };

  const handleSwitchTab = (tab) => {
    if (tab === "json") {
      setJsonText(JSON.stringify(draft, null, 2));
      setJsonError("");
    }
    setConfirmDelete(null);
    setActiveTab(tab);
  };

  const handleJsonChange = (val) => {
    setJsonText(val);
    try {
      const parsed = JSON.parse(val);
      if (!parsed.EN || !parsed.ID) {
        setJsonError("JSON harus memiliki root key 'EN' dan 'ID'.");
        return;
      }
      setDraft(parsed);
      setJsonError("");
    } catch (err) {
      setJsonError(err.message);
    }
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = String(ev.target?.result || "");
      handleJsonChange(text);
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  // Profile (Hero, About, Education, Contact) Handler
  const updateSectionField = (section, field, value) => {
    setDraft((prev) => ({
      ...prev,
      [editLang]: {
        ...prev[editLang],
        [section]: {
          ...(prev[editLang]?.[section] || {}),
          [field]: value,
        },
      },
    }));
  };

  // Experience Handlers
  const addExperience = () => {
    const newExpID = {
      period: "2026 — Sekarang",
      role: "Posisi / Role Baru",
      company: "Nama Perusahaan",
      points: ["Deskripsi pencapaian atau tanggung jawab utama."],
    };
    const newExpEN = {
      period: "2026 — Present",
      role: "New Role Title",
      company: "Company Name",
      points: ["Key achievement or core engineering responsibility."],
    };
    setDraft((prev) => ({
      ...prev,
      ID: {
        ...prev.ID,
        experience: [newExpID, ...(prev.ID?.experience || [])],
      },
      EN: {
        ...prev.EN,
        experience: [newExpEN, ...(prev.EN?.experience || [])],
      },
    }));
    setExpandedExp(0);
  };

  const updateExperience = (idx, field, value) => {
    setDraft((prev) => {
      const list = [...(prev[editLang]?.experience || [])];
      list[idx] = { ...list[idx], [field]: value };
      return {
        ...prev,
        [editLang]: { ...prev[editLang], experience: list },
      };
    });
  };

  const deleteExperienceBothLangs = (idx) => {
    setDraft((prev) => ({
      ...prev,
      ID: {
        ...prev.ID,
        experience: (prev.ID?.experience || []).filter((_, i) => i !== idx),
      },
      EN: {
        ...prev.EN,
        experience: (prev.EN?.experience || []).filter((_, i) => i !== idx),
      },
    }));
    setConfirmDelete(null);
    if (expandedExp === idx) setExpandedExp(null);
  };

  const moveExperience = (idx, dir) => {
    setDraft((prev) => {
      const swap = (arr = []) => {
        const list = [...arr];
        const target = idx + dir;
        if (target < 0 || target >= list.length) return list;
        [list[idx], list[target]] = [list[target], list[idx]];
        return list;
      };
      return {
        ...prev,
        ID: { ...prev.ID, experience: swap(prev.ID?.experience) },
        EN: { ...prev.EN, experience: swap(prev.EN?.experience) },
      };
    });
  };

  // Project Handlers
  const addProject = () => {
    const newId = `project-${Date.now()}`;
    const newProjID = {
      id: newId,
      title: "Nama Proyek Baru",
      category: "Aplikasi Web Full-Stack",
      year: String(new Date().getFullYear()),
      description: "Deskripsi singkat mengenai sistem yang dibangun.",
      techStack: ["React", "Laravel", "MySQL", "Tailwind CSS"],
      architecture: "Arsitektur MVC Modular & RESTful API",
      highlights: ["Fitur unggulan pertama pada sistem"],
      metrics: "Production Ready",
      github: "https://github.com/Ardhiffamada1",
      demo: "https://",
    };
    const newProjEN = {
      id: newId,
      title: "New Project Title",
      category: "Full-Stack Web App",
      year: String(new Date().getFullYear()),
      description: "Short description of the system built.",
      techStack: ["React", "Laravel", "MySQL", "Tailwind CSS"],
      architecture: "Modular MVC Architecture & RESTful API",
      highlights: ["First key capability of the system"],
      metrics: "Production Ready",
      github: "https://github.com/Ardhiffamada1",
      demo: "https://",
    };
    setDraft((prev) => ({
      ...prev,
      ID: {
        ...prev.ID,
        projects: [newProjID, ...(prev.ID?.projects || [])],
      },
      EN: {
        ...prev.EN,
        projects: [newProjEN, ...(prev.EN?.projects || [])],
      },
    }));
    setExpandedProject(newId);
  };

  const updateProject = (idx, field, value) => {
    setDraft((prev) => {
      const list = [...(prev[editLang]?.projects || [])];
      list[idx] = { ...list[idx], [field]: value };
      return {
        ...prev,
        [editLang]: { ...prev[editLang], projects: list },
      };
    });
  };

  // Delete project cleanly from BOTH ID & EN by matching id (or index fallback)
  const deleteProjectBothLangs = (idx, projId) => {
    setDraft((prev) => {
      const filterProj = (list = []) => {
        if (projId && list.some((p) => p.id === projId)) {
          return list.filter((p) => p.id !== projId);
        }
        return list.filter((_, i) => i !== idx);
      };
      return {
        ...prev,
        ID: { ...prev.ID, projects: filterProj(prev.ID?.projects) },
        EN: { ...prev.EN, projects: filterProj(prev.EN?.projects) },
      };
    });
    setConfirmDelete(null);
    if (expandedProject === projId) setExpandedProject(null);
  };

  const moveProject = (idx, dir) => {
    setDraft((prev) => {
      const swap = (arr = []) => {
        const list = [...arr];
        const target = idx + dir;
        if (target < 0 || target >= list.length) return list;
        [list[idx], list[target]] = [list[target], list[idx]];
        return list;
      };
      return {
        ...prev,
        ID: { ...prev.ID, projects: swap(prev.ID?.projects) },
        EN: { ...prev.EN, projects: swap(prev.EN?.projects) },
      };
    });
  };

  // Save directly to public/portfolio-data.json in local dev, or localStorage preview in production
  const handleSaveChanges = async () => {
    setSaveStatus("saving");
    try {
      const res = await fetch("/__save-portfolio-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      if (res.ok) {
        onUpdateData(draft, { clearLocal: true });
        setSaveStatus("disk");
        setTimeout(() => setSaveStatus(""), 3000);
        return;
      }
    } catch {
      // Production static hosting — fallback to local preview
    }

    onUpdateData(draft, { clearLocal: false });
    setSaveStatus("local");
    setTimeout(() => setSaveStatus(""), 3500);
  };

  const handleCopyJson = () => {
    const formatted = JSON.stringify(draft, null, 2);
    navigator.clipboard.writeText(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJson = () => {
    const formatted = JSON.stringify(draft, null, 2);
    const blob = new Blob([formatted], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  // Passcode Protection Screen
  if (!unlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 relative z-10">
        <form
          onSubmit={handleUnlock}
          className="glass-card w-full max-w-sm p-6 sm:p-8 rounded-sm space-y-5"
        >
          <div className="flex items-center gap-2.5 text-foreground">
            <Lock size={16} />
            <span className="text-xs font-mono uppercase tracking-widest font-semibold">
              Protected Studio Access
            </span>
          </div>
          <p className="text-xs text-subtle font-light leading-relaxed">
            Halaman ini dikunci. Masukkan kode akses untuk membuka editor
            portfolio Anda.
          </p>
          <div className="space-y-2">
            <input
              type="password"
              value={passInput}
              onChange={(e) => {
                setPassInput(e.target.value);
                setPassError(false);
              }}
              placeholder="Masukkan Passcode..."
              autoFocus
              className="w-full px-3.5 py-2.5 text-xs font-mono bg-background/80 border border-border rounded-xs text-foreground focus:outline-none focus:border-foreground"
            />
            {passError && (
              <p className="text-[11px] font-mono text-red-400">
                Passcode salah. Akses ditolak.
              </p>
            )}
          </div>
          <div className="flex items-center justify-between gap-3 pt-1">
            <a
              href="/"
              className="text-xs font-mono text-muted hover:text-foreground transition-colors"
            >
              ← Kembali
            </a>
            <button
              type="submit"
              className="px-4 py-2 bg-foreground text-background text-xs font-mono font-semibold rounded-xs hover:opacity-90 cursor-pointer"
            >
              Buka Studio
            </button>
          </div>
        </form>
      </div>
    );
  }

  if (!draft) return null;

  const currentLangData = draft[editLang] || {};
  const currentProjList = currentLangData.projects || [];
  const currentExpList = currentLangData.experience || [];

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] py-8 sm:py-10 px-4 sm:px-6 relative z-10">
      <div className="max-w-5xl mx-auto space-y-5">
        {/* Top Bar */}
        <div className="glass-card p-5 sm:p-6 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="text-sm font-mono uppercase tracking-widest text-foreground font-semibold">
                Portfolio Studio
              </span>
              <span className="px-2 py-0.5 text-[10px] font-mono border border-border rounded-xs text-muted">
                /studio-amp
              </span>
            </div>
            <p className="text-xs text-subtle">
              Edit <strong className="text-foreground">Projects</strong>,{" "}
              <strong className="text-foreground">Experience</strong>, dan{" "}
              <strong className="text-foreground">Profil</strong> dengan mudah.
              Klik <strong className="text-foreground">Simpan Perubahan</strong>{" "}
              untuk langsung menyimpan ke{" "}
              <code className="font-mono text-foreground">
                public/portfolio-data.json
              </code>{" "}
              (saat lokal) atau download JSON untuk update ke GitHub.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleSaveChanges}
              disabled={saveStatus === "saving"}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-foreground text-background text-xs font-mono font-semibold rounded-xs hover:opacity-90 cursor-pointer"
            >
              {saveStatus === "disk" || saveStatus === "local" ? (
                <Check size={14} />
              ) : (
                <Save size={14} />
              )}
              <span>
                {saveStatus === "saving"
                  ? "Menyimpan..."
                  : saveStatus === "disk"
                    ? "Tersimpan ke JSON!"
                    : saveStatus === "local"
                      ? "Preview Tersimpan!"
                      : "Simpan Perubahan"}
              </span>
            </button>

            <a
              href="/"
              className="glass-card inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-mono text-foreground hover:opacity-90 rounded-xs"
            >
              <ArrowLeft size={14} />
              <span>Lihat Web</span>
            </a>
          </div>
        </div>

        {/* Save Feedback Banner */}
        {saveStatus === "disk" && (
          <div className="px-4 py-2.5 rounded-xs border border-border bg-surface text-xs font-mono text-foreground">
            ✓ Berhasil disimpan langsung ke{" "}
            <code>public/portfolio-data.json</code>. Tinggal{" "}
            <code>git push</code> jika ingin update ke GitHub/Vercel.
          </div>
        )}
        {saveStatus === "local" && (
          <div className="px-4 py-2.5 rounded-xs border border-border bg-surface text-xs font-mono text-subtle">
            ✓ Perubahan tersimpan di preview browser Anda. Klik{" "}
            <strong className="text-foreground">Download JSON</strong> di bawah
            lalu timpa ke <code>public/portfolio-data.json</code> agar permanen
            untuk semua pengunjung.
          </div>
        )}

        {/* Action & Tab Bar */}
        <div className="glass-card p-3.5 sm:px-5 rounded-sm flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleSwitchTab("projects")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xs text-xs font-mono cursor-pointer transition-colors ${
                activeTab === "projects"
                  ? "bg-foreground text-background font-medium"
                  : "text-subtle hover:text-foreground border border-border"
              }`}
            >
              <FolderGit2 size={13} />
              <span>Projects ({currentProjList.length})</span>
            </button>

            <button
              type="button"
              onClick={() => handleSwitchTab("experience")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xs text-xs font-mono cursor-pointer transition-colors ${
                activeTab === "experience"
                  ? "bg-foreground text-background font-medium"
                  : "text-subtle hover:text-foreground border border-border"
              }`}
            >
              <Briefcase size={13} />
              <span>Experience ({currentExpList.length})</span>
            </button>

            <button
              type="button"
              onClick={() => handleSwitchTab("profile")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xs text-xs font-mono cursor-pointer transition-colors ${
                activeTab === "profile"
                  ? "bg-foreground text-background font-medium"
                  : "text-subtle hover:text-foreground border border-border"
              }`}
            >
              <User size={13} />
              <span>Profil & Info</span>
            </button>

            <button
              type="button"
              onClick={() => handleSwitchTab("json")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xs text-xs font-mono cursor-pointer transition-colors ${
                activeTab === "json"
                  ? "bg-foreground text-background font-medium"
                  : "text-subtle hover:text-foreground border border-border"
              }`}
            >
              <Code size={13} />
              <span>Raw JSON</span>
            </button>
          </div>

          {activeTab !== "json" && (
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-muted text-[11px]">Bahasa:</span>
              {["ID", "EN"].map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setEditLang(l)}
                  className={`px-3 py-1.5 rounded-xs border cursor-pointer ${
                    editLang === l
                      ? "bg-foreground text-background border-foreground font-semibold"
                      : "border-border text-subtle hover:text-foreground"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Main Editor Area */}
        <div className="glass-card p-4 sm:p-6 rounded-sm space-y-6">
          {/* TAB 1: PROJECTS EDITOR */}
          {activeTab === "projects" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-mono text-foreground font-medium block">
                    Kelola Daftar Proyek ({editLang})
                  </span>
                  <span className="text-[11px] text-muted">
                    Klik kartu proyek untuk mengedit, atau klik{" "}
                    <strong className="text-subtle">Hapus</strong> untuk
                    menghapus proyek dari kedua bahasa (ID & EN).
                  </span>
                </div>
                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-foreground text-background text-xs font-mono font-medium rounded-xs hover:opacity-90 cursor-pointer"
                >
                  <Plus size={14} />
                  <span>Tambah Proyek</span>
                </button>
              </div>

              {currentProjList.length === 0 ? (
                <div className="py-10 text-center border border-dashed border-border rounded-sm text-xs font-mono text-muted">
                  Belum ada proyek. Klik &quot;Tambah Proyek&quot; untuk menambahkan.
                </div>
              ) : (
                <div className="space-y-3">
                  {currentProjList.map((proj, idx) => {
                    const keyId = proj.id || `proj-${idx}`;
                    const isExpanded = expandedProject === keyId;
                    const isConfirming =
                      confirmDelete?.type === "project" &&
                      confirmDelete?.idx === idx;

                    return (
                      <div
                        key={keyId}
                        className="rounded-sm border border-border bg-background/60 overflow-hidden"
                      >
                        {/* Compact Project Header Row */}
                        <div className="p-4 flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedProject(isExpanded ? null : keyId)
                            }
                            className="flex-1 min-w-[200px] text-left flex items-center gap-3 cursor-pointer"
                          >
                            <span className="text-xs font-mono text-muted shrink-0">
                              [{String(idx + 1).padStart(2, "0")}]
                            </span>
                            <div className="min-w-0">
                              <h3 className="text-sm font-medium text-foreground truncate">
                                {proj.title}
                              </h3>
                              <p className="text-[11px] font-mono text-muted truncate">
                                {proj.category} • {proj.year}
                              </p>
                            </div>
                          </button>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => moveProject(idx, -1)}
                              disabled={idx === 0}
                              className="p-1.5 border border-border rounded-xs text-subtle hover:text-foreground disabled:opacity-30 cursor-pointer"
                              title="Pindah ke Atas"
                            >
                              <ArrowUp size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveProject(idx, 1)}
                              disabled={idx === currentProjList.length - 1}
                              className="p-1.5 border border-border rounded-xs text-subtle hover:text-foreground disabled:opacity-30 cursor-pointer"
                              title="Pindah ke Bawah"
                            >
                              <ArrowDown size={13} />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setExpandedProject(isExpanded ? null : keyId)
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-border rounded-xs text-[11px] font-mono text-subtle hover:text-foreground cursor-pointer"
                            >
                              <span>{isExpanded ? "Tutup" : "Edit"}</span>
                              {isExpanded ? (
                                <ChevronUp size={12} />
                              ) : (
                                <ChevronDown size={12} />
                              )}
                            </button>

                            {isConfirming ? (
                              <div className="inline-flex items-center gap-1.5 ml-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    deleteProjectBothLangs(idx, proj.id)
                                  }
                                  className="px-2.5 py-1.5 bg-red-600 text-white text-[11px] font-mono font-semibold rounded-xs hover:bg-red-700 cursor-pointer"
                                >
                                  Ya, Hapus
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDelete(null)}
                                  className="px-2 py-1.5 border border-border text-[11px] font-mono text-subtle hover:text-foreground rounded-xs cursor-pointer"
                                >
                                  Batal
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmDelete({
                                    type: "project",
                                    idx,
                                    id: proj.id,
                                  })
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-red-500/40 text-red-400 hover:bg-red-500/15 rounded-xs text-[11px] font-mono cursor-pointer ml-1 transition-colors"
                                title="Hapus Proyek"
                              >
                                <Trash2 size={12} />
                                <span>Hapus</span>
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Collapsible Edit Form */}
                        {isExpanded && (
                          <div className="p-4 sm:p-5 border-t border-border bg-surface/30 space-y-3.5">
                            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                              <div className="sm:col-span-2">
                                <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                                  Judul Proyek
                                </label>
                                <input
                                  type="text"
                                  value={proj.title}
                                  onChange={(e) =>
                                    updateProject(idx, "title", e.target.value)
                                  }
                                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-xs text-foreground"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                                  Kategori
                                </label>
                                <input
                                  type="text"
                                  value={proj.category}
                                  onChange={(e) =>
                                    updateProject(
                                      idx,
                                      "category",
                                      e.target.value
                                    )
                                  }
                                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-xs text-foreground"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                                  Tahun
                                </label>
                                <input
                                  type="text"
                                  value={proj.year}
                                  onChange={(e) =>
                                    updateProject(idx, "year", e.target.value)
                                  }
                                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-xs text-foreground font-mono"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                                Deskripsi Utama
                              </label>
                              <textarea
                                rows={2}
                                value={proj.description}
                                onChange={(e) =>
                                  updateProject(
                                    idx,
                                    "description",
                                    e.target.value
                                  )
                                }
                                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-xs text-foreground"
                              />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                                  Ringkasan Arsitektur (System Breakdown Modal)
                                </label>
                                <input
                                  type="text"
                                  value={proj.architecture || ""}
                                  onChange={(e) =>
                                    updateProject(
                                      idx,
                                      "architecture",
                                      e.target.value
                                    )
                                  }
                                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-xs text-foreground font-mono"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                                  Badge Status / Metrik
                                </label>
                                <input
                                  type="text"
                                  value={proj.metrics || ""}
                                  onChange={(e) =>
                                    updateProject(
                                      idx,
                                      "metrics",
                                      e.target.value
                                    )
                                  }
                                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-xs text-foreground font-mono"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                                Fitur Utama / Highlights di Modal (1 baris = 1
                                poin)
                              </label>
                              <textarea
                                rows={3}
                                value={(proj.highlights || []).join("\n")}
                                onChange={(e) =>
                                  updateProject(
                                    idx,
                                    "highlights",
                                    e.target.value.split("\n")
                                  )
                                }
                                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-xs text-foreground leading-relaxed"
                              />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div>
                                <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                                  Tech Stack (pisahkan koma)
                                </label>
                                <input
                                  type="text"
                                  value={(proj.techStack || []).join(", ")}
                                  onChange={(e) =>
                                    updateProject(
                                      idx,
                                      "techStack",
                                      e.target.value
                                        .split(",")
                                        .map((s) => s.trim())
                                        .filter(Boolean)
                                    )
                                  }
                                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-xs text-foreground font-mono"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                                  URL Live Demo (kosongkan jika tidak ada)
                                </label>
                                <input
                                  type="text"
                                  value={proj.demo || ""}
                                  onChange={(e) =>
                                    updateProject(
                                      idx,
                                      "demo",
                                      e.target.value || null
                                    )
                                  }
                                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-xs text-foreground font-mono"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                                  URL GitHub (kosongkan jika private)
                                </label>
                                <input
                                  type="text"
                                  value={proj.github || ""}
                                  onChange={(e) =>
                                    updateProject(
                                      idx,
                                      "github",
                                      e.target.value || null
                                    )
                                  }
                                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-xs text-foreground font-mono"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: EXPERIENCE EDITOR */}
          {activeTab === "experience" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-mono text-foreground font-medium block">
                    Kelola Pengalaman Kerja ({editLang})
                  </span>
                  <span className="text-[11px] text-muted">
                    Klik kartu pengalaman untuk mengedit atau hapus dari kedua
                    bahasa.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={addExperience}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-foreground text-background text-xs font-mono font-medium rounded-xs hover:opacity-90 cursor-pointer"
                >
                  <Plus size={14} />
                  <span>Tambah Pengalaman</span>
                </button>
              </div>

              <div className="space-y-3">
                {currentExpList.map((exp, idx) => {
                  const isExpanded = expandedExp === idx;
                  const isConfirming =
                    confirmDelete?.type === "exp" && confirmDelete?.idx === idx;

                  return (
                    <div
                      key={idx}
                      className="rounded-sm border border-border bg-background/60 overflow-hidden"
                    >
                      <div className="p-4 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedExp(isExpanded ? null : idx)
                          }
                          className="flex-1 min-w-[200px] text-left flex items-center gap-3 cursor-pointer"
                        >
                          <span className="text-xs font-mono text-muted shrink-0">
                            [{String(idx + 1).padStart(2, "0")}]
                          </span>
                          <div className="min-w-0">
                            <h3 className="text-sm font-medium text-foreground truncate">
                              {exp.role} — {exp.company}
                            </h3>
                            <p className="text-[11px] font-mono text-muted">
                              {exp.period}
                            </p>
                          </div>
                        </button>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => moveExperience(idx, -1)}
                            disabled={idx === 0}
                            className="p-1.5 border border-border rounded-xs text-subtle hover:text-foreground disabled:opacity-30 cursor-pointer"
                            title="Pindah ke Atas"
                          >
                            <ArrowUp size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveExperience(idx, 1)}
                            disabled={idx === currentExpList.length - 1}
                            className="p-1.5 border border-border rounded-xs text-subtle hover:text-foreground disabled:opacity-30 cursor-pointer"
                            title="Pindah ke Bawah"
                          >
                            <ArrowDown size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedExp(isExpanded ? null : idx)
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-border rounded-xs text-[11px] font-mono text-subtle hover:text-foreground cursor-pointer"
                          >
                            <span>{isExpanded ? "Tutup" : "Edit"}</span>
                            {isExpanded ? (
                              <ChevronUp size={12} />
                            ) : (
                              <ChevronDown size={12} />
                            )}
                          </button>

                          {isConfirming ? (
                            <div className="inline-flex items-center gap-1.5 ml-1">
                              <button
                                type="button"
                                onClick={() => deleteExperienceBothLangs(idx)}
                                className="px-2.5 py-1.5 bg-red-600 text-white text-[11px] font-mono font-semibold rounded-xs hover:bg-red-700 cursor-pointer"
                              >
                                Ya, Hapus
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDelete(null)}
                                className="px-2 py-1.5 border border-border text-[11px] font-mono text-subtle hover:text-foreground rounded-xs cursor-pointer"
                              >
                                Batal
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                setConfirmDelete({ type: "exp", idx })
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-red-500/40 text-red-400 hover:bg-red-500/15 rounded-xs text-[11px] font-mono cursor-pointer ml-1 transition-colors"
                              title="Hapus Pengalaman"
                            >
                              <Trash2 size={12} />
                              <span>Hapus</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="p-4 sm:p-5 border-t border-border bg-surface/30 space-y-3.5">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                              <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                                Periode
                              </label>
                              <input
                                type="text"
                                value={exp.period}
                                onChange={(e) =>
                                  updateExperience(
                                    idx,
                                    "period",
                                    e.target.value
                                  )
                                }
                                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-xs text-foreground font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                                Role / Jabatan
                              </label>
                              <input
                                type="text"
                                value={exp.role}
                                onChange={(e) =>
                                  updateExperience(idx, "role", e.target.value)
                                }
                                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-xs text-foreground"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                                Perusahaan
                              </label>
                              <input
                                type="text"
                                value={exp.company}
                                onChange={(e) =>
                                  updateExperience(
                                    idx,
                                    "company",
                                    e.target.value
                                  )
                                }
                                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-xs text-foreground"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                              Poin Deskripsi (1 baris = 1 bullet point)
                            </label>
                            <textarea
                              rows={3}
                              value={(exp.points || []).join("\n")}
                              onChange={(e) =>
                                updateExperience(
                                  idx,
                                  "points",
                                  e.target.value.split("\n")
                                )
                              }
                              className="w-full px-3 py-2 text-xs bg-background border border-border rounded-xs text-foreground leading-relaxed"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: PROFILE / HERO / ABOUT / EDUCATION / CONTACT */}
          {activeTab === "profile" && (
            <div className="space-y-6">
              {/* Hero */}
              <div className="p-4 sm:p-5 rounded-sm border border-border bg-background/60 space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-foreground border-b border-border pb-2">
                  Hero & Bio ({editLang})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                      Role Utama
                    </label>
                    <input
                      type="text"
                      value={currentLangData.hero?.role || ""}
                      onChange={(e) =>
                        updateSectionField("hero", "role", e.target.value)
                      }
                      className="w-full px-3 py-2 text-xs bg-surface border border-border rounded-xs text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                      Lokasi
                    </label>
                    <input
                      type="text"
                      value={currentLangData.hero?.location || ""}
                      onChange={(e) =>
                        updateSectionField("hero", "location", e.target.value)
                      }
                      className="w-full px-3 py-2 text-xs bg-surface border border-border rounded-xs text-foreground"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={currentLangData.hero?.tagline || ""}
                    onChange={(e) =>
                      updateSectionField("hero", "tagline", e.target.value)
                    }
                    className="w-full px-3 py-2 text-xs bg-surface border border-border rounded-xs text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                    Deskripsi Singkat Hero
                  </label>
                  <textarea
                    rows={2}
                    value={currentLangData.hero?.description || ""}
                    onChange={(e) =>
                      updateSectionField("hero", "description", e.target.value)
                    }
                    className="w-full px-3 py-2 text-xs bg-surface border border-border rounded-xs text-foreground"
                  />
                </div>
              </div>

              {/* About */}
              <div className="p-4 sm:p-5 rounded-sm border border-border bg-background/60 space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-foreground border-b border-border pb-2">
                  Tentang Saya ({editLang})
                </h3>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                    Paragraf 1
                  </label>
                  <textarea
                    rows={2}
                    value={currentLangData.about?.text1 || ""}
                    onChange={(e) =>
                      updateSectionField("about", "text1", e.target.value)
                    }
                    className="w-full px-3 py-2 text-xs bg-surface border border-border rounded-xs text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                    Paragraf 2
                  </label>
                  <textarea
                    rows={2}
                    value={currentLangData.about?.text2 || ""}
                    onChange={(e) =>
                      updateSectionField("about", "text2", e.target.value)
                    }
                    className="w-full px-3 py-2 text-xs bg-surface border border-border rounded-xs text-foreground"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                      Stat Pengalaman (misal: 2+ Years)
                    </label>
                    <input
                      type="text"
                      value={currentLangData.about?.statYears || ""}
                      onChange={(e) =>
                        updateSectionField("about", "statYears", e.target.value)
                      }
                      className="w-full px-3 py-2 text-xs bg-surface border border-border rounded-xs text-foreground font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                      Stat Gelar
                    </label>
                    <input
                      type="text"
                      value={currentLangData.about?.statDegree || ""}
                      onChange={(e) =>
                        updateSectionField(
                          "about",
                          "statDegree",
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 text-xs bg-surface border border-border rounded-xs text-foreground font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                      Stat Sertifikasi
                    </label>
                    <input
                      type="text"
                      value={currentLangData.about?.statCert || ""}
                      onChange={(e) =>
                        updateSectionField("about", "statCert", e.target.value)
                      }
                      className="w-full px-3 py-2 text-xs bg-surface border border-border rounded-xs text-foreground font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Links */}
              <div className="p-4 sm:p-5 rounded-sm border border-border bg-background/60 space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-foreground border-b border-border pb-2">
                  Tautan Kontak & Sosial ({editLang})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                      Website URL
                    </label>
                    <input
                      type="text"
                      value={currentLangData.contact?.websiteUrl || ""}
                      onChange={(e) =>
                        updateSectionField(
                          "contact",
                          "websiteUrl",
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 text-xs bg-surface border border-border rounded-xs text-foreground font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                      GitHub URL
                    </label>
                    <input
                      type="text"
                      value={currentLangData.contact?.githubUrl || ""}
                      onChange={(e) =>
                        updateSectionField(
                          "contact",
                          "githubUrl",
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 text-xs bg-surface border border-border rounded-xs text-foreground font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-muted mb-1">
                      LinkedIn URL
                    </label>
                    <input
                      type="text"
                      value={currentLangData.contact?.linkedinUrl || ""}
                      onChange={(e) =>
                        updateSectionField(
                          "contact",
                          "linkedinUrl",
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 text-xs bg-surface border border-border rounded-xs text-foreground font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: RAW JSON EDITOR */}
          {activeTab === "json" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-subtle">
                  Edit langsung format JSON (`public/portfolio-data.json`)
                </span>
                <div className="flex items-center gap-3">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportFile}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-border text-xs font-mono text-subtle hover:text-foreground rounded-xs cursor-pointer"
                  >
                    <Upload size={12} />
                    <span>Import File JSON</span>
                  </button>
                  {jsonError ? (
                    <span className="text-xs font-mono text-red-400">
                      Error: {jsonError}
                    </span>
                  ) : (
                    <span className="text-xs font-mono text-subtle">
                      ✓ Valid JSON
                    </span>
                  )}
                </div>
              </div>
              <textarea
                rows={20}
                value={jsonText}
                onChange={(e) => handleJsonChange(e.target.value)}
                spellCheck={false}
                className="w-full p-4 text-xs font-mono bg-background/80 border border-border rounded-sm text-foreground focus:outline-none focus:border-foreground leading-relaxed"
              />
            </div>
          )}

          {/* Bottom Save / Export Bar */}
          <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onResetData}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-border text-xs font-mono text-subtle hover:text-foreground rounded-xs cursor-pointer"
            >
              <RotateCcw size={13} />
              <span>Reset ke JSON Asli</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyJson}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-border bg-surface text-xs font-mono text-foreground hover:border-border-hover rounded-xs cursor-pointer"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? "Tersalin!" : "Copy JSON"}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-border bg-surface text-xs font-mono text-foreground hover:border-border-hover rounded-xs cursor-pointer"
              >
                <Download size={13} />
                <span>Download JSON</span>
              </button>

              <button
                type="button"
                onClick={handleSaveChanges}
                disabled={saveStatus === "saving"}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-foreground text-background text-xs font-mono font-semibold rounded-xs hover:opacity-90 cursor-pointer"
              >
                {saveStatus === "disk" || saveStatus === "local" ? (
                  <Check size={13} />
                ) : (
                  <Save size={13} />
                )}
                <span>Simpan Perubahan</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
