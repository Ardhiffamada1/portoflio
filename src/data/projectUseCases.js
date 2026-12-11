export const projectUseCases = {
  ID: {
    backLabel: "Kembali ke Portofolio",
    allProjectsLabel: "Semua Proyek",
    problemTitle: "Tantangan",
    solutionTitle: "Solusi",
    flowTitle: "Alur Penggunaan",
    flowSubtitle: "Ringkasan 4 langkah cara sistem ini dipakai.",
    actorsTitle: "Peran Pengguna",
    archTitle: "Arsitektur Sistem",
    stackTitle: "Teknologi Utama",
    nextProjectTitle: "Proyek Lainnya",
    tryPreviewHint: "Preview interaktif — klik tab untuk mencoba",
    items: {
      "jualinaja-pos": {
        summary:
          "POS cloud multi-cabang untuk retail & F&B dengan sinkronisasi real-time kasir–dapur, stok otomatis, dan asisten AI.",
        problems: [
          "Pesanan kasir dan dapur sering telat sinkron saat ramai.",
          "Hitung HPP bahan baku & laba multi-cabang masih manual.",
          "Butuh cetak struk Bluetooth cepat dan order mandiri QR.",
        ],
        solutions: [
          "Sinkronisasi real-time Kasir, KDS, CFD & QR via WebSocket.",
          "Potong stok otomatis (BOM) & hitung HPP memakai Moving WAC.",
          "Cetak struk Bluetooth ESC/POS + asisten bisnis NVIDIA NIM AI.",
        ],
        steps: [
          {
            step: "01",
            icon: "qr",
            title: "Order Kasir / QR",
            desc: "Pesan lewat scan QR meja atau input langsung di kasir.",
          },
          {
            step: "02",
            icon: "sync",
            title: "Sync Real-Time",
            desc: "Otomatis masuk layar dapur (KDS) & pelanggan (CFD).",
          },
          {
            step: "03",
            icon: "receipt",
            title: "Bayar & Cetak",
            desc: "Stok BOM/WAC terpotong & struk cetak via Bluetooth.",
          },
          {
            step: "04",
            icon: "ai",
            title: "Laporan & AI",
            desc: "Pantau laba multi-cabang + tanya NVIDIA NIM AI.",
          },
        ],
        actors: [
          {
            role: "Kasir",
            icon: "cashier",
            tasks: ["Input order & terima QR", "Pembayaran", "Cetak struk Bluetooth"],
          },
          {
            role: "Dapur (KDS)",
            icon: "kitchen",
            tasks: ["Antrean real-time", "Update status masak"],
          },
          {
            role: "Pelanggan",
            icon: "user",
            tasks: ["Scan QR order mandiri", "Pantau layar CFD"],
          },
          {
            role: "Owner / Admin",
            icon: "admin",
            tasks: ["Multi-cabang & RBAC", "BOM, WAC & Laba", "Asisten AI"],
          },
        ],
        architecture: [
          {
            layer: "client",
            label: "Client & Hardware",
            chips: ["Next.js POS", "KDS & CFD", "QR Order", "Bluetooth ESC/POS"],
          },
          {
            layer: "backend",
            label: "API & Real-Time",
            chips: ["NestJS", "WebSocket", "JWT Auth", "RBAC"],
          },
          {
            layer: "data",
            label: "Data & AI",
            chips: ["Prisma ORM", "Supabase", "BOM / WAC", "NVIDIA NIM AI"],
          },
        ],
      },
      nusava: {
        summary:
          "Marketplace oleh-oleh daerah Indonesia (kuliner & kerajinan lokal) dalam arsitektur full-stack TypeScript monorepo.",
        problems: [
          "Produsen oleh-oleh daerah butuh etalase digital terpusat.",
          "Kontrak data frontend–backend rentan tidak sinkron saat berkembang.",
        ],
        solutions: [
          "Marketplace khusus kuliner & kerajinan lokal berbagai daerah.",
          "Full-stack TypeScript monorepo dengan shared types antar modul.",
        ],
        steps: [
          {
            step: "01",
            icon: "search",
            title: "Cari Daerah",
            desc: "Jelajahi katalog kuliner & kerajinan khas Indonesia.",
          },
          {
            step: "02",
            icon: "store",
            title: "Pilih Produk",
            desc: "Lihat detail asal daerah, harga, dan produsen lokal.",
          },
          {
            step: "03",
            icon: "cart",
            title: "Checkout",
            desc: "Pemesanan tervalidasi penuh dari frontend ke backend.",
          },
          {
            step: "04",
            icon: "layers",
            title: "Kelola Katalog",
            desc: "Produsen update stok & pesanan dalam satu sistem.",
          },
        ],
        actors: [
          {
            role: "Pembeli",
            icon: "user",
            tasks: ["Cari kuliner & kerajinan", "Keranjang & checkout"],
          },
          {
            role: "Produsen Lokal",
            icon: "store",
            tasks: ["Kelola produk daerah", "Pantau pesanan masuk"],
          },
          {
            role: "Tim Engineering",
            icon: "admin",
            tasks: ["Shared TypeScript types", "Pengembangan monorepo rapi"],
          },
        ],
        architecture: [
          {
            layer: "client",
            label: "Storefront",
            chips: ["Next.js", "TypeScript", "Tailwind CSS"],
          },
          {
            layer: "backend",
            label: "Monorepo Shared",
            chips: ["TypeScript Monorepo", "Node.js API", "Shared Types"],
          },
          {
            layer: "data",
            label: "Database",
            chips: ["PostgreSQL", "Katalog & Transaksi"],
          },
        ],
      },
      cariclipper: {
        summary:
          "Marketplace responsif yang menghubungkan content creator dengan video clipper lengkap dengan filter layanan & booking.",
        problems: [
          "Kreator sulit mencari video clipper yang pas lewat chat manual.",
          "Belum ada profil layanan & alur pemesanan yang terstruktur.",
        ],
        solutions: [
          "Direktori pencarian kreator & clipper dengan filter kategori.",
          "Halaman profil jelas + alur pemesanan responsif desktop & mobile.",
        ],
        steps: [
          {
            step: "01",
            icon: "search",
            title: "Cari & Filter",
            desc: "Filter clipper berdasarkan Short-Form, Reels, atau Podcast.",
          },
          {
            step: "02",
            icon: "user",
            title: "Cek Profil",
            desc: "Telusuri profil clipper, spesialisasi, dan kategori layanan.",
          },
          {
            step: "03",
            icon: "clipboard",
            title: "Buat Pesanan",
            desc: "Ajukan order klip lewat alur pemesanan terstruktur.",
          },
          {
            step: "04",
            icon: "mobile",
            title: "Lintas Perangkat",
            desc: "Nyaman diakses dan dikelola dari desktop maupun HP.",
          },
        ],
        actors: [
          {
            role: "Content Creator",
            icon: "user",
            tasks: ["Cari & filter clipper", "Tinjau profil", "Pesan jasa klip"],
          },
          {
            role: "Video Clipper",
            icon: "video",
            tasks: ["Tampilkan profil & kategori", "Terima order kreator"],
          },
        ],
        architecture: [
          {
            layer: "client",
            label: "Web App",
            chips: ["Next.js", "Tailwind CSS", "Responsive UI"],
          },
          {
            layer: "backend",
            label: "Fitur Inti",
            chips: ["Pencarian", "Filter Layanan", "Alur Pemesanan"],
          },
          {
            layer: "data",
            label: "Backend & DB",
            chips: ["Supabase Auth", "PostgreSQL"],
          },
        ],
      },
      "wms-system": {
        summary:
          "Web-Based Warehouse Management System (Tugas Akhir S.Kom.) untuk optimalisasi pencatatan dan mutasi stok gudang.",
        problems: [
          "Pencatatan manual/spreadsheet sering memicu selisih stok.",
          "Riwayat barang masuk–keluar sulit diaudit secara cepat.",
        ],
        solutions: [
          "Pencatatan SKU, barang masuk, dan barang keluar real-time.",
          "Dashboard pemantauan stok & laporan operasional gudang.",
        ],
        steps: [
          {
            step: "01",
            icon: "box",
            title: "Barang Masuk",
            desc: "Catat penerimaan SKU, jumlah, dan lokasi rak gudang.",
          },
          {
            step: "02",
            icon: "transfer",
            title: "Mutasi & Keluar",
            desc: "Saldo stok otomatis terupdate disertai jejak audit.",
          },
          {
            step: "03",
            icon: "activity",
            title: "Pantau Stok",
            desc: "Cek ketersediaan stok terkini lewat dashboard.",
          },
          {
            step: "04",
            icon: "report",
            title: "Laporan Gudang",
            desc: "Rekap transaksi untuk evaluasi & audit inventaris.",
          },
        ],
        actors: [
          {
            role: "Operator Gudang",
            icon: "box",
            tasks: ["Input barang masuk", "Catat barang keluar & mutasi"],
          },
          {
            role: "Supervisor / Admin",
            icon: "admin",
            tasks: ["Pantau dashboard stok", "Audit log & laporan"],
          },
        ],
        architecture: [
          {
            layer: "client",
            label: "Frontend",
            chips: ["React.js", "Tailwind CSS", "Dashboard Stok"],
          },
          {
            layer: "backend",
            label: "REST API",
            chips: ["Laravel", "Validasi Mutasi", "Role Access"],
          },
          {
            layer: "data",
            label: "Database",
            chips: ["MySQL", "Master SKU", "Log Mutasi"],
          },
        ],
      },
    },
  },

  EN: {
    backLabel: "Back to Portfolio",
    allProjectsLabel: "All Projects",
    problemTitle: "Challenge",
    solutionTitle: "Solution",
    flowTitle: "How It Works",
    flowSubtitle: "4-step overview of the user workflow.",
    actorsTitle: "User Roles",
    archTitle: "System Architecture",
    stackTitle: "Core Technologies",
    nextProjectTitle: "More Projects",
    tryPreviewHint: "Interactive preview — click tabs to explore",
    items: {
      "jualinaja-pos": {
        summary:
          "Multi-branch cloud POS for retail & F&B with real-time cashier–kitchen sync, automated inventory, and AI insights.",
        problems: [
          "Cashier and kitchen orders drift out of sync during peak hours.",
          "Tracking raw material COGS & branch profits manually is error-prone.",
          "Needed fast Bluetooth receipt printing and QR self-ordering.",
        ],
        solutions: [
          "Real-time WebSocket sync across Cashier, KDS, CFD & QR orders.",
          "Automated stock deduction (BOM) & Moving WAC cost calculation.",
          "Bluetooth ESC/POS thermal printing + NVIDIA NIM AI assistant.",
        ],
        steps: [
          {
            step: "01",
            icon: "qr",
            title: "Cashier / QR Order",
            desc: "Customers scan table QR or cashiers enter orders directly.",
          },
          {
            step: "02",
            icon: "sync",
            title: "Real-Time Sync",
            desc: "Instantly updates Kitchen (KDS) & Customer (CFD) screens.",
          },
          {
            step: "03",
            icon: "receipt",
            title: "Pay & Print",
            desc: "Deducts BOM/WAC stock & prints via Bluetooth ESC/POS.",
          },
          {
            step: "04",
            icon: "ai",
            title: "Reports & AI",
            desc: "Track multi-branch profit & query NVIDIA NIM AI.",
          },
        ],
        actors: [
          {
            role: "Cashier",
            icon: "cashier",
            tasks: ["POS & QR orders", "Checkout", "Bluetooth receipts"],
          },
          {
            role: "Kitchen (KDS)",
            icon: "kitchen",
            tasks: ["Live order queue", "Prep status updates"],
          },
          {
            role: "Customer",
            icon: "user",
            tasks: ["QR self-ordering", "Live CFD screen"],
          },
          {
            role: "Owner / Admin",
            icon: "admin",
            tasks: ["Multi-branch & RBAC", "BOM, WAC & Profit", "AI assistant"],
          },
        ],
        architecture: [
          {
            layer: "client",
            label: "Clients & Hardware",
            chips: ["Next.js POS", "KDS & CFD", "QR Order", "Bluetooth ESC/POS"],
          },
          {
            layer: "backend",
            label: "API & Real-Time",
            chips: ["NestJS", "WebSocket", "JWT Auth", "RBAC"],
          },
          {
            layer: "data",
            label: "Data & AI",
            chips: ["Prisma ORM", "Supabase", "BOM / WAC", "NVIDIA NIM AI"],
          },
        ],
      },
      nusava: {
        summary:
          "Indonesian regional souvenir e-commerce marketplace (culinary & crafts) built inside a full-stack TypeScript monorepo.",
        problems: [
          "Regional souvenir producers lacked a unified digital storefront.",
          "Frontend–backend data contracts easily drift in separate repos.",
        ],
        solutions: [
          "Dedicated marketplace for regional culinary & local crafts.",
          "Full-stack TypeScript monorepo sharing strict types end to end.",
        ],
        steps: [
          {
            step: "01",
            icon: "search",
            title: "Explore Regions",
            desc: "Browse Indonesian regional culinary & craft specialties.",
          },
          {
            step: "02",
            icon: "store",
            title: "Inspect Products",
            desc: "View regional origins, pricing, and local producers.",
          },
          {
            step: "03",
            icon: "cart",
            title: "Checkout Flow",
            desc: "Type-validated cart and ordering from UI to API.",
          },
          {
            step: "04",
            icon: "layers",
            title: "Manage Catalog",
            desc: "Producers manage stock and incoming orders smoothly.",
          },
        ],
        actors: [
          {
            role: "Buyer",
            icon: "user",
            tasks: ["Browse local goods", "Cart & checkout"],
          },
          {
            role: "Local Producer",
            icon: "store",
            tasks: ["Manage regional catalog", "Track orders"],
          },
          {
            role: "Engineering",
            icon: "admin",
            tasks: ["Shared TS types", "Unified monorepo"],
          },
        ],
        architecture: [
          {
            layer: "client",
            label: "Storefront",
            chips: ["Next.js", "TypeScript", "Tailwind CSS"],
          },
          {
            layer: "backend",
            label: "Monorepo Shared",
            chips: ["TypeScript Monorepo", "Node.js API", "Shared Types"],
          },
          {
            layer: "data",
            label: "Database",
            chips: ["PostgreSQL", "Catalog & Orders"],
          },
        ],
      },
      cariclipper: {
        summary:
          "Responsive marketplace matching content creators with video clippers, featuring category filters and booking flows.",
        problems: [
          "Creators wasted time vetting clippers manually over DMs.",
          "No structured service filters or clear booking workflow.",
        ],
        solutions: [
          "Searchable creator & clipper directory with category filters.",
          "Clear profiles and responsive booking across desktop & mobile.",
        ],
        steps: [
          {
            step: "01",
            icon: "search",
            title: "Search & Filter",
            desc: "Filter clippers by Short-Form, Reels, or Podcast style.",
          },
          {
            step: "02",
            icon: "user",
            title: "Review Profiles",
            desc: "Compare clipper specialties and service packages.",
          },
          {
            step: "03",
            icon: "clipboard",
            title: "Place Order",
            desc: "Submit clipping briefs through a guided booking flow.",
          },
          {
            step: "04",
            icon: "mobile",
            title: "Any Device",
            desc: "Smooth browsing and booking on desktop or mobile.",
          },
        ],
        actors: [
          {
            role: "Content Creator",
            icon: "user",
            tasks: ["Search & filter", "Review profiles", "Book clipping"],
          },
          {
            role: "Video Clipper",
            icon: "video",
            tasks: ["Showcase services", "Receive creator orders"],
          },
        ],
        architecture: [
          {
            layer: "client",
            label: "Web App",
            chips: ["Next.js", "Tailwind CSS", "Responsive UI"],
          },
          {
            layer: "backend",
            label: "Core Flows",
            chips: ["Directory Search", "Category Filters", "Booking"],
          },
          {
            layer: "data",
            label: "Backend & DB",
            chips: ["Supabase Auth", "PostgreSQL"],
          },
        ],
      },
      "wms-system": {
        summary:
          "Web-Based Warehouse Management System (B.C.S. Thesis) optimizing stock logging, mutations, and operational reports.",
        problems: [
          "Manual stock logs and spreadsheets caused stock discrepancies.",
          "Hard to trace inbound/outbound movement history quickly.",
        ],
        solutions: [
          "Real-time SKU logging for stock-in, stock-out, and transfers.",
          "Centralized inventory dashboard and audit-ready reports.",
        ],
        steps: [
          {
            step: "01",
            icon: "box",
            title: "Inbound Stock",
            desc: "Record incoming SKUs, quantities, and warehouse shelves.",
          },
          {
            step: "02",
            icon: "transfer",
            title: "Outbound & Transfer",
            desc: "Stock balances update automatically with audit trails.",
          },
          {
            step: "03",
            icon: "activity",
            title: "Live Monitoring",
            desc: "Track real-time stock health from one dashboard.",
          },
          {
            step: "04",
            icon: "report",
            title: "Inventory Reports",
            desc: "Summarize stock mutations for operational audits.",
          },
        ],
        actors: [
          {
            role: "Warehouse Operator",
            icon: "box",
            tasks: ["Log inbound goods", "Record outbound & transfers"],
          },
          {
            role: "Supervisor / Admin",
            icon: "admin",
            tasks: ["Monitor stock levels", "Audit logs & reports"],
          },
        ],
        architecture: [
          {
            layer: "client",
            label: "Frontend",
            chips: ["React.js", "Tailwind CSS", "Stock Dashboard"],
          },
          {
            layer: "backend",
            label: "REST API",
            chips: ["Laravel", "Mutation Validation", "Role Access"],
          },
          {
            layer: "data",
            label: "Database",
            chips: ["MySQL", "SKU Master", "Mutation Ledger"],
          },
        ],
      },
    },
  },
};
