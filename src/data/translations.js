export const translations = {
  ID: {
    nav: {
      about: "Tentang",
      projects: "Proyek",
      experience: "Pengalaman",
      skills: "Keahlian",
      education: "Pendidikan",
      contact: "Kontak",
    },
    hero: {
      name: "Ardhiffa Mada Perdana",
      location: "Semarang, Indonesia",
      headlineLine1: "Full-Stack",
      headlineLine2: "web engineer",
      tagline:
        "Membangun aplikasi web, sistem bisnis, dan platform digital dari frontend hingga deployment.",
      barItem1Label: "Pengalaman",
      barItem1Value: "2+ Tahun",
      barItem1Sub: "Full-Time & Independen",
      barItem2Label: "Lokasi",
      barItem2Value: "Semarang, ID",
      barItem2Sub: "Aktif Bekerja · Full-Stack",
      barCta: "Lihat Proyek",
      barCtaSub: "4 Karya Utama",
    },
    about: {
      title: "Yang saya kerjakan",
      subtitle:
        "Saya Ardhiffa Mada Perdana, Full-Stack Developer asal Semarang. Fokus membangun aplikasi web operasional — mulai dari sistem kasir cloud, marketplace, hingga manajemen gudang.",
      showcase: [
        {
          id: "product",
          title: "Frontend & Antarmuka Web",
          description:
            "Membangun aplikasi web yang cepat, responsif di desktop maupun mobile, dan terstruktur rapi.",
          tone: "mint",
          points: [
            "Next.js, React.js, TypeScript & Tailwind CSS",
            "Desain komponen reusable dari Figma ke kode",
            "Optimasi performa & pengalaman pengguna",
          ],
        },
        {
          id: "systems",
          title: "Backend, Database & Cloud",
          description:
            "Merancang API, database relasional, sinkronisasi real-time, hingga rilis ke server produksi.",
          tone: "cream",
          points: [
            "NestJS, Node.js, Laravel, REST API & WebSocket",
            "Skema relasional PostgreSQL, MySQL & Supabase",
            "Deployment produksi di Docker, AWS & Vercel",
          ],
        },
      ],
    },
    projects: {
      title: "Proyek",
      subtitle: "Beberapa aplikasi web yang pernah saya buat dan rilis.",
      repoBtn: "GitHub",
      liveBtn: "Buka Web",
      detailsBtn: "Lihat Use Case",
      closeModal: "Tutup",
      highlightsLabel: "Yang dikerjakan",
      stackLabel: "Teknologi",
      items: [
        {
          id: "jualinaja-pos",
          title: "JualinAja POS",
          subtitle: "Aplikasi Kasir Cloud Multi-Cabang",
          category: "POS Cloud",
          year: "2025 – 2026",
          tone: "mint",
          description:
            "Aplikasi kasir cloud untuk bisnis retail & F&B banyak cabang. Kasir, layar dapur (KDS), layar pelanggan (CFD), dan order QR langsung sinkron real-time — plus cetak struk Bluetooth, hitung stok otomatis, dan asisten AI.",
          techStack: [
            "Next.js",
            "React.js",
            "TypeScript",
            "Tailwind CSS",
            "NestJS",
            "Prisma ORM",
            "Supabase",
            "WebSocket",
            "JWT",
            "NVIDIA NIM AI",
            "Bluetooth ESC/POS",
          ],
          highlights: [
            "Membangun web POS cloud multi-cabang untuk retail dan F&B dengan Next.js, TypeScript, NestJS, Prisma ORM, dan Supabase.",
            "Menghubungkan kasir, dapur (KDS), layar pelanggan (CFD), order mandiri QR, dan cetak struk Bluetooth secara real-time lewat WebSocket.",
            "Membuat hitung stok otomatis (BOM & Moving WAC), laporan laba cabang, serta asisten bisnis berbasis NVIDIA NIM AI.",
          ],
          github: null,
          demo: "https://jualinajapos.web.id",
          demoLabel: "jualinajapos.web.id",
        },
        {
          id: "nusava",
          title: "Nusava",
          subtitle: "Marketplace Oleh-Oleh Daerah Indonesia",
          category: "E-Commerce",
          year: "2025",
          tone: "apricot",
          description:
            "Marketplace oleh-oleh khas daerah Indonesia untuk produk kuliner dan kerajinan lokal. Frontend dan backend saya susun dalam satu TypeScript monorepo supaya tipe datanya tetap seragam.",
          techStack: [
            "TypeScript",
            "Full-Stack Monorepo",
            "Next.js",
            "Node.js",
            "PostgreSQL",
            "Tailwind CSS",
          ],
          highlights: [
            "Membangun marketplace siap pakai yang menghubungkan pembeli langsung dengan produsen kuliner dan kerajinan daerah.",
            "Menyatukan frontend dan backend dalam satu TypeScript monorepo agar pengembangan antar modul lebih rapi.",
          ],
          github: null,
          demo: "https://nusava-jet.vercel.app/",
          demoLabel: "nusava-jet.vercel.app",
        },
        {
          id: "cariclipper",
          title: "CariClipper",
          subtitle: "Marketplace Kreator & Video Clipper",
          category: "Marketplace",
          year: "2025",
          tone: "mist",
          description:
            "Web yang mempertemukan content creator dengan video clipper. Kreator bisa cari clipper sesuai gaya konten, cek profilnya, lalu langsung pesan lewat desktop maupun HP.",
          techStack: ["Next.js", "Tailwind CSS", "Supabase"],
          highlights: [
            "Membangun marketplace responsif untuk mempertemukan content creator dan video clipper dengan Next.js, Tailwind CSS, dan Supabase.",
            "Membuat fitur cari & filter kategori layanan, halaman profil, dan alur pemesanan yang nyaman di desktop maupun mobile.",
          ],
          github: null,
          demo: "https://cariclipper.biz.id",
          demoLabel: "cariclipper.biz.id",
        },
        {
          id: "wms-system",
          title: "Warehouse Management System",
          subtitle: "Web Stok Gudang (Tugas Akhir)",
          category: "Sistem Gudang",
          year: "2026",
          tone: "cream",
          description:
            "Web pengelola stok gudang untuk Tugas Akhir S1. Membantu tim gudang catat barang masuk, barang keluar, pantau sisa stok, dan cek laporan tanpa spreadsheet manual.",
          techStack: ["Laravel", "React.js", "MySQL", "Tailwind CSS", "REST API"],
          highlights: [
            "Tugas Akhir S1 Teknik Informatika: web pengelola inventaris pergudangan (WMS).",
            "Catat mutasi barang masuk dan keluar secara real-time dengan riwayat transaksi yang jelas.",
            "Dashboard stok dan laporan gudang untuk mengurangi selisih barang.",
          ],
          github: "https://github.com/Ardhiffamada1/WMS",
          demo: "https://wms-zeta-mauve.vercel.app/",
          demoLabel: "wms-zeta-mauve.vercel.app",
        },
      ],
    },
    experience: {
      title: "Pengalaman",
      subtitle: "Pengalaman kerja full-time, magang, dan proyek independen.",
      items: [
        {
          period: "Jan 2025 – Sekarang",
          role: "Full-Stack Developer",
          company: "Logicraft",
          type: "Independen / Freelance",
          location: "Semarang",
          link: "https://logicraft-id.com",
          linkLabel: "logicraft-id.com",
          stack: ["Next.js", "React.js", "TypeScript", "Laravel", "PostgreSQL", "Supabase", "Docker", "Vercel"],
          points: [
            "Mengembangkan aplikasi web kustom secara independen sesuai kebutuhan operasional klien, termasuk sistem inventaris gudang dan platform layanan digital.",
            "Membangun frontend dan backend API secara end-to-end dengan Next.js, React.js, TypeScript, dan Laravel beserta autentikasi yang terstruktur.",
            "Merancang skema database relasional pada PostgreSQL, MySQL, dan Supabase, serta menangani deployment dan pemeliharaan di Docker, Vercel, dan cPanel.",
          ],
        },
        {
          period: "Jan 2024 – Jan 2025",
          role: "Full-Stack / Frontend Developer",
          company: "PT Indonesia Development Corner",
          type: "Full-Time On-Site",
          location: "Semarang",
          link: "https://maugame.com",
          linkLabel: "maugame.com",
          stack: ["Next.js", "Tailwind CSS", "Laravel", "PHP", "MySQL", "Docker", "AWS", "CI/CD"],
          points: [
            "Mengembangkan fitur baru dan memelihara aplikasi produksi termasuk Maugame (maugame.com) serta sistem klien memakai Next.js, Tailwind CSS, Laravel REST API, Native PHP, dan MySQL.",
            "Menangani troubleshooting kendala produksi, perbaikan bug frontend maupun backend, serta optimasi performa di desktop dan mobile.",
            "Menjaga konsistensi environment development, testing, dan production dengan Docker, AWS, dan CI/CD bersama desainer UI/UX dan tim lintas fungsi dalam sprint Agile/Scrum.",
          ],
        },
        {
          period: "Mar 2023 – Jul 2023",
          role: "Frontend Developer Intern",
          company: "Udinus Center of Excellence",
          type: "Magang On-Site",
          location: "Semarang",
          stack: ["React.js", "Ant Design", "Figma", "Notion", "Scrum"],
          points: [
            "Membangun komponen antarmuka responsif untuk platform e-commerce UMKM Jawa Tengah menggunakan React.js dan Ant Design.",
            "Mengubah desain Figma menjadi halaman web yang konsisten dan reusable bersama tim pengembang.",
            "Mengelola pelacakan tugas sprint dan koordinasi lintas tim melalui Notion dalam alur kerja Scrum.",
          ],
        },
      ],
    },
    skills: {
      title: "Keahlian",
      subtitle: "Stack yang saya gunakan sehari-hari.",
      groups: [
        {
          id: "frontend",
          title: "Frontend",
          tone: "mint",
          items: [
            "TypeScript",
            "JavaScript",
            "Next.js",
            "React.js",
            "Tailwind CSS",
          ],
        },
        {
          id: "backend",
          title: "Backend",
          tone: "apricot",
          items: [
            "Node.js",
            "NestJS",
            "Laravel",
            "PHP",
            "Prisma ORM",
            "REST API",
            "WebSocket",
            "JWT",
          ],
        },
        {
          id: "database",
          title: "Database",
          tone: "mist",
          items: ["PostgreSQL", "MySQL", "Supabase"],
        },
        {
          id: "devops",
          title: "DevOps & Tools",
          tone: "cream",
          items: ["Docker", "AWS", "CI/CD", "Git"],
        },
      ],
      softSkillsTitle: "Soft Skills",
      softSkills: [
        "Komunikasi",
        "Kolaborasi Tim",
        "Problem Solving",
        "Manajemen Waktu",
        "Adaptabilitas",
      ],
    },
    education: {
      title: "Pendidikan & Sertifikasi",
      eduLabel: "Pendidikan",
      eduDegree: "S1 Teknik Informatika (S.Kom.)",
      eduInstitution: "Universitas Dian Nuswantoro (UDINUS)",
      eduMeta: "Semarang · Lulus 2026",
      thesisLabel: "Tugas Akhir",
      thesisTitle:
        "Perancangan dan Pengembangan Web-Based Warehouse Management System (WMS) untuk Optimalisasi Inventaris Pergudangan.",
      certLabel: "Sertifikasi",
      certTitle: "Beasiswa Pengembangan Web Frontend & JavaScript",
      certIssuer: "Dicoding Academy · 2022",
      certDesc:
        "JavaScript Modern (ES6+), DOM Manipulation, Web Component Architecture, dan Clean Code.",
      langLabel: "Bahasa",
      languages: [
        {
          name: "Bahasa Indonesia",
          level: "Aktif / Utama",
        },
        {
          name: "Bahasa Inggris",
          level: "Dokumentasi Teknis & Komunikasi Kerja",
        },
      ],
    },
    hiring: {
      title: "Cara kerja dalam tim",
      subtitle:
        "Terbiasa kerja bareng tim engineering maupun pegang proyek mandiri.",
      workflow: [
        {
          id: "agile",
          title: "Kolaborasi Tim",
          desc: "Terbiasa sprint Agile/Scrum bareng UI/UX dan tim lain lewat Figma & Notion.",
        },
        {
          id: "e2e",
          title: "Kerja End-to-End",
          desc: "Biasa pegang frontend, backend API, sampai database secara utuh.",
        },
        {
          id: "prod",
          title: "Fokus Stabilitas",
          desc: "Tanggap bereskan bug produksi dan jaga deployment tetap konsisten.",
        },
        {
          id: "clean",
          title: "Kode Rapi",
          desc: "Menulis kode terstruktur supaya mudah dilanjutkan rekan satu tim.",
        },
      ],
      snapshotTitle: "Ringkasan profil",
      snapshotSubtitle:
        "Gambaran singkat peran saat ini, stack utama, dan status kerja.",
      snapshotCta: "Mari Berdiskusi",
      snapshotItems: [
        {
          label: "Peran & Fokus",
          value: "Full-Stack / Software Engineer",
          sub: "Aplikasi web & sistem bisnis",
        },
        {
          label: "Stack Andalan",
          value: "Next.js, TypeScript, NestJS",
          sub: "Laravel · PostgreSQL · Docker",
        },
        {
          label: "Domisili",
          value: "Semarang, Indonesia",
          sub: "Waktu Indonesia Barat (WIB)",
        },
        {
          label: "Status Saat Ini",
          value: "Aktif Bekerja",
          sub: "Terbuka untuk networking & diskusi teknologi",
        },
      ],
    },
    engineeringNotes: {
      title: "Catatan teknis",
      subtitle:
        "Beberapa kendala nyata di lapangan yang pernah saya bereskan langsung di kode.",
      labels: {
        problem: "Kendala",
        solution: "Cara bereskan",
        impact: "Hasil",
      },
      cta: "Lihat use case",
      items: [
        {
          id: "realtime-kds",
          projectId: "jualinaja-pos",
          projectName: "JualinAja POS",
          icon: "radio",
          tone: "mint",
          title: "Sinkronisasi Kasir & Dapur Real-Time",
          problem:
            "Order dari kasir dan QR meja sering telat muncul di dapur jika masih mengandalkan refresh manual.",
          solution:
            "Menghubungkan kasir, layar dapur (KDS), dan layar pelanggan lewat WebSocket NestJS per cabang.",
          impact:
            "Pesanan langsung masuk ke layar dapur dalam hitungan detik dan mengurangi salah buat saat jam ramai.",
        },
        {
          id: "ts-monorepo",
          projectId: "nusava",
          projectName: "Nusava",
          icon: "branch",
          tone: "cream",
          title: "Monorepo TypeScript Frontend & Backend",
          problem:
            "Perubahan field API sering memicu bug di tampilan saat fitur katalog dan transaksi bertambah.",
          solution:
            "Menyatukan frontend Next.js dan backend Node.js dalam satu TypeScript monorepo dengan tipe bersama.",
          impact:
            "Perbedaan tipe data langsung terdeteksi saat menulis kode sebelum sempat naik ke produksi.",
        },
        {
          id: "wms-stock-audit",
          projectId: "wms-system",
          projectName: "WMS Gudang",
          icon: "package",
          tone: "mist",
          title: "Catat Stok Masuk & Keluar Tanpa Selisih",
          problem:
            "Rekap barang gudang lewat spreadsheet manual sering menimbulkan selisih antara stok fisik dan laporan.",
          solution:
            "Setiap transaksi masuk dan keluar dicatat langsung lewat API Laravel & MySQL dengan log mutasi otomatis.",
          impact:
            "Sisa stok terbaca real-time per SKU dan proses cek laporan gudang jauh lebih cepat.",
        },
      ],
    },
    contact: {
      title: "Kontak",
      description:
        "Saat ini sedang fokus bekerja, namun tetap terbuka untuk networking, diskusi teknologi, maupun kolaborasi proyek tertentu. Silakan hubungi lewat email atau LinkedIn.",
      btnEmail: "Kirim Email",
      btnLinkedin: "Pesan di LinkedIn",
      quickMsgTitle: "Kirim Pesan",
      quickMsgName: "Nama atau perusahaan",
      quickMsgSubject: "Subjek pesan",
      quickMsgBody: "Tulis pesan singkat...",
      quickMsgSend: "Kirim lewat Email",
      email: "ardhiffaperdana@gmail.com",
      githubUrl: "https://github.com/Ardhiffamada1",
      linkedinUrl: "https://linkedin.com/in/ardhiffa-mada-perdana",
      websiteUrl: "https://logicraft-id.com",
      websiteLabel: "logicraft-id.com",
    },
    commandPalette: {
      placeholder: "Cari bagian halaman atau aksi...",
      noResults: "Tidak ditemukan.",
      secNavigation: "Halaman",
      secActions: "Aksi",
      secLinks: "Tautan",
      toggleTheme: "Ganti Tema Terang / Gelap",
      switchLang: "Ganti Bahasa (ID / EN)",
      copyEmail: "Salin Email",
      copiedEmail: "Email disalin",
    },
  },

  EN: {
    nav: {
      about: "About",
      projects: "Projects",
      experience: "Experience",
      skills: "Skills",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      name: "Ardhiffa Mada Perdana",
      location: "Semarang, Indonesia",
      headlineLine1: "Full-Stack",
      headlineLine2: "web engineer",
      tagline:
        "Building web applications, business systems, and digital platforms from frontend to deployment.",
      barItem1Label: "Experience",
      barItem1Value: "2+ Years",
      barItem1Sub: "Full-Time & Independent",
      barItem2Label: "Location",
      barItem2Value: "Semarang, ID",
      barItem2Sub: "Currently Working · Full-Stack",
      barCta: "View Projects",
      barCtaSub: "4 Selected Works",
    },
    about: {
      title: "What I work on",
      subtitle:
        "I am Ardhiffa Mada Perdana, a Full-Stack Developer based in Semarang focused on operational web applications — from cloud POS and marketplaces to warehouse systems.",
      showcase: [
        {
          id: "product",
          title: "Frontend & Web Interfaces",
          description:
            "Building fast, responsive web applications across desktop and mobile with clean component structure.",
          tone: "mint",
          points: [
            "Next.js, React.js, TypeScript & Tailwind CSS",
            "Translating Figma into reusable components",
            "Cross-device responsiveness & speed tuning",
          ],
        },
        {
          id: "systems",
          title: "Backend, Database & Cloud",
          description:
            "Designing structured APIs, relational databases, real-time sync, and stable production deployments.",
          tone: "cream",
          points: [
            "NestJS, Node.js, Laravel, REST API & WebSocket",
            "Relational schemas in PostgreSQL, MySQL & Supabase",
            "Production delivery with Docker, AWS & Vercel",
          ],
        },
      ],
    },
    projects: {
      title: "Projects",
      subtitle: "Web apps I have built and shipped.",
      repoBtn: "GitHub",
      liveBtn: "Visit Site",
      detailsBtn: "View Use Case",
      closeModal: "Close",
      highlightsLabel: "What I built",
      stackLabel: "Stack",
      items: [
        {
          id: "jualinaja-pos",
          title: "JualinAja POS",
          subtitle: "Multi-Branch Cloud POS",
          category: "Cloud POS",
          year: "2025 – 2026",
          tone: "mint",
          description:
            "Cloud POS for multi-branch retail and F&B. Cashier orders, kitchen screens (KDS), customer displays (CFD), and QR orders stay in sync live — with Bluetooth receipt printing, automatic stock tracking, and an AI assistant.",
          techStack: [
            "Next.js",
            "React.js",
            "TypeScript",
            "Tailwind CSS",
            "NestJS",
            "Prisma ORM",
            "Supabase",
            "WebSocket",
            "JWT",
            "NVIDIA NIM AI",
            "Bluetooth ESC/POS",
          ],
          highlights: [
            "Built a multi-branch cloud POS for retail and F&B with Next.js, TypeScript, NestJS, Prisma ORM, and Supabase.",
            "Connected cashier terminals, kitchen display (KDS), customer display (CFD), QR self-order, and Bluetooth printing in real time via WebSocket.",
            "Added automatic stock and cost tracking (BOM & Moving WAC), branch profit reports, and an NVIDIA NIM AI assistant.",
          ],
          github: null,
          demo: "https://jualinajapos.web.id",
          demoLabel: "jualinajapos.web.id",
        },
        {
          id: "nusava",
          title: "Nusava",
          subtitle: "Indonesian Regional Souvenir Marketplace",
          category: "E-Commerce",
          year: "2025",
          tone: "apricot",
          description:
            "Marketplace for Indonesian regional food and local crafts. Frontend and backend live in one TypeScript monorepo so data stays consistent everywhere.",
          techStack: [
            "TypeScript",
            "Full-Stack Monorepo",
            "Next.js",
            "Node.js",
            "PostgreSQL",
            "Tailwind CSS",
          ],
          highlights: [
            "Built a ready-to-use marketplace connecting buyers directly with regional food and craft producers.",
            "Kept frontend and backend inside one TypeScript monorepo so modules stay cleanly typed.",
          ],
          github: null,
          demo: "https://nusava-jet.vercel.app/",
          demoLabel: "nusava-jet.vercel.app",
        },
        {
          id: "cariclipper",
          title: "CariClipper",
          subtitle: "Creator & Video Clipper Marketplace",
          category: "Marketplace",
          year: "2025",
          tone: "mist",
          description:
            "Platform connecting content creators with video clippers. Creators can browse clippers by video style, check profiles, and book directly on desktop or mobile.",
          techStack: ["Next.js", "Tailwind CSS", "Supabase"],
          highlights: [
            "Built a responsive marketplace matching content creators with video clippers using Next.js, Tailwind CSS, and Supabase.",
            "Added service category filters, clipper profiles, and an easy booking flow across desktop and mobile.",
          ],
          github: null,
          demo: "https://cariclipper.biz.id",
          demoLabel: "cariclipper.biz.id",
        },
        {
          id: "wms-system",
          title: "Warehouse Management System",
          subtitle: "Warehouse Stock App (Final Thesis)",
          category: "Warehouse System",
          year: "2026",
          tone: "cream",
          description:
            "Web warehouse stock app built for my undergraduate thesis. Helps warehouse teams track stock-in, stock-out, live balances, and reports without manual spreadsheets.",
          techStack: ["Laravel", "React.js", "MySQL", "Tailwind CSS", "REST API"],
          highlights: [
            "Undergraduate Thesis: web-based warehouse inventory management app (WMS).",
            "Live stock-in and stock-out logging with clear movement history.",
            "Stock dashboard and warehouse reports to cut down inventory discrepancies.",
          ],
          github: "https://github.com/Ardhiffamada1/WMS",
          demo: "https://wms-zeta-mauve.vercel.app/",
          demoLabel: "wms-zeta-mauve.vercel.app",
        },
      ],
    },
    experience: {
      title: "Experience",
      subtitle: "Full-time roles, internships, and independent client work.",
      items: [
        {
          period: "Jan 2025 – Present",
          role: "Full-Stack Developer",
          company: "Logicraft",
          type: "Independent / Freelance",
          location: "Semarang",
          link: "https://logicraft-id.com",
          linkLabel: "logicraft-id.com",
          stack: ["Next.js", "React.js", "TypeScript", "Laravel", "PostgreSQL", "Supabase", "Docker", "Vercel"],
          points: [
            "Independently built custom web applications for client operations, including warehouse inventory systems and digital service platforms.",
            "Built end-to-end frontend interfaces and backend APIs using Next.js, React.js, TypeScript, and Laravel with structured authentication.",
            "Designed relational schemas in PostgreSQL, MySQL, and Supabase, and handled production deployments across Docker, Vercel, and cPanel.",
          ],
        },
        {
          period: "Jan 2024 – Jan 2025",
          role: "Full-Stack / Frontend Developer",
          company: "PT Indonesia Development Corner",
          type: "Full-Time On-Site",
          location: "Semarang",
          link: "https://maugame.com",
          linkLabel: "maugame.com",
          stack: ["Next.js", "Tailwind CSS", "Laravel", "PHP", "MySQL", "Docker", "AWS", "CI/CD"],
          points: [
            "Built new features and maintained production web apps including Maugame (maugame.com) and client systems with Next.js, Tailwind CSS, Laravel REST API, Native PHP, and MySQL.",
            "Handled production troubleshooting, frontend and backend bug fixes, and performance optimization across desktop and mobile.",
            "Kept development, testing, and production environments consistent with Docker, AWS, and CI/CD alongside UI/UX designers and cross-functional teams in Agile/Scrum sprints.",
          ],
        },
        {
          period: "Mar 2023 – Jul 2023",
          role: "Frontend Developer Intern",
          company: "Udinus Center of Excellence",
          type: "On-Site Internship",
          location: "Semarang",
          stack: ["React.js", "Ant Design", "Figma", "Notion", "Scrum"],
          points: [
            "Built responsive UI components for a Central Java MSME e-commerce platform with React.js and Ant Design.",
            "Translated Figma designs into consistent, reusable web pages collaboratively with the engineering team.",
            "Tracked sprint tasks and cross-team coordination via Notion in a Scrum workflow.",
          ],
        },
      ],
    },
    skills: {
      title: "Skills",
      subtitle: "Stack I use day to day.",
      groups: [
        {
          id: "frontend",
          title: "Frontend",
          tone: "mint",
          items: [
            "TypeScript",
            "JavaScript",
            "Next.js",
            "React.js",
            "Tailwind CSS",
          ],
        },
        {
          id: "backend",
          title: "Backend",
          tone: "apricot",
          items: [
            "Node.js",
            "NestJS",
            "Laravel",
            "PHP",
            "Prisma ORM",
            "REST API",
            "WebSocket",
            "JWT",
          ],
        },
        {
          id: "database",
          title: "Database",
          tone: "mist",
          items: ["PostgreSQL", "MySQL", "Supabase"],
        },
        {
          id: "devops",
          title: "DevOps & Tools",
          tone: "cream",
          items: ["Docker", "AWS", "CI/CD", "Git"],
        },
      ],
      softSkillsTitle: "Soft Skills",
      softSkills: [
        "Communication",
        "Team Collaboration",
        "Problem Solving",
        "Time Management",
        "Adaptability",
      ],
    },
    education: {
      title: "Education & Certification",
      eduLabel: "Education",
      eduDegree: "B.C.S. in Informatics (S.Kom.)",
      eduInstitution: "Universitas Dian Nuswantoro (UDINUS)",
      eduMeta: "Semarang · Class of 2026",
      thesisLabel: "Final Thesis",
      thesisTitle:
        "Design and Development of a Web-Based Warehouse Management System (WMS) for Warehouse Inventory Optimization.",
      certLabel: "Certification",
      certTitle: "Frontend Web & JavaScript Development Scholarship",
      certIssuer: "Dicoding Academy · 2022",
      certDesc:
        "Modern JavaScript (ES6+), DOM Manipulation, Web Component Architecture, and Clean Code.",
      langLabel: "Languages",
      languages: [
        {
          name: "Indonesian",
          level: "Native",
        },
        {
          name: "English",
          level: "Technical Documentation & Work Communication",
        },
      ],
    },
    hiring: {
      title: "How I work in a team",
      subtitle:
        "Comfortable collaborating in engineering teams or delivering solo.",
      workflow: [
        {
          id: "agile",
          title: "Team Collaboration",
          desc: "Used to Agile/Scrum sprints with UI/UX and product teams via Figma & Notion.",
        },
        {
          id: "e2e",
          title: "End-to-End Delivery",
          desc: "Comfortable owning frontend, backend APIs, and database work together.",
        },
        {
          id: "prod",
          title: "Production Ready",
          desc: "Responsive with live bug fixes and keeping deployments reliable.",
        },
        {
          id: "clean",
          title: "Clean Code",
          desc: "Writing readable, structured code that teammates can easily pick up.",
        },
      ],
      snapshotTitle: "Profile snapshot",
      snapshotSubtitle:
        "A quick overview of my current role focus, core stack, and status.",
      snapshotCta: "Let's Connect",
      snapshotItems: [
        {
          label: "Role & Focus",
          value: "Full-Stack / Software Engineer",
          sub: "Web apps & business systems",
        },
        {
          label: "Core Stack",
          value: "Next.js, TypeScript, NestJS",
          sub: "Laravel · PostgreSQL · Docker",
        },
        {
          label: "Based In",
          value: "Semarang, Indonesia",
          sub: "Western Indonesian Time (WIB)",
        },
        {
          label: "Current Status",
          value: "Currently Employed",
          sub: "Open to networking & tech discussions",
        },
      ],
    },
    engineeringNotes: {
      title: "Engineering notes",
      subtitle:
        "A few real problems I ran into while building production apps — and how I solved them.",
      labels: {
        problem: "Challenge",
        solution: "Solution",
        impact: "Outcome",
      },
      cta: "View use case",
      items: [
        {
          id: "realtime-kds",
          projectId: "jualinaja-pos",
          projectName: "JualinAja POS",
          icon: "radio",
          tone: "mint",
          title: "Real-Time Cashier & Kitchen Sync",
          problem:
            "Cashier and QR orders lagged behind on kitchen screens whenever staff relied on manual reloads.",
          solution:
            "Connected cashier terminals, kitchen displays (KDS), and customer screens via branch-scoped NestJS WebSockets.",
          impact:
            "Orders land in the kitchen immediately, cutting missed tickets during peak hours.",
        },
        {
          id: "ts-monorepo",
          projectId: "nusava",
          projectName: "Nusava",
          icon: "branch",
          tone: "cream",
          title: "Shared TypeScript Monorepo",
          problem:
            "API payload changes kept causing quiet UI breakages as catalog and checkout modules grew.",
          solution:
            "Unified the Next.js frontend and Node.js backend inside one TypeScript monorepo with shared types.",
          impact:
            "Schema mismatches get caught while coding instead of slipping into production.",
        },
        {
          id: "wms-stock-audit",
          projectId: "wms-system",
          projectName: "Warehouse WMS",
          icon: "package",
          tone: "mist",
          title: "Accurate Stock-In & Stock-Out Ledger",
          problem:
            "Manual spreadsheet logs frequently led to mismatches between physical warehouse counts and reports.",
          solution:
            "Recorded every inbound and outbound movement via Laravel & MySQL transactions with automatic audit logs.",
          impact:
            "Live stock balances stay reliable per SKU and monthly warehouse audits take minutes instead of hours.",
        },
      ],
    },
    contact: {
      title: "Contact",
      description:
        "Currently focused on my role, while staying open to networking, tech discussions, and select collaborations. Reach out via email or LinkedIn.",
      btnEmail: "Send Email",
      btnLinkedin: "Message on LinkedIn",
      quickMsgTitle: "Send a Message",
      quickMsgName: "Your name or company",
      quickMsgSubject: "Subject",
      quickMsgBody: "Write a short message...",
      quickMsgSend: "Send via Email",
      email: "ardhiffaperdana@gmail.com",
      githubUrl: "https://github.com/Ardhiffamada1",
      linkedinUrl: "https://linkedin.com/in/ardhiffa-mada-perdana",
      websiteUrl: "https://logicraft-id.com",
      websiteLabel: "logicraft-id.com",
    },
    commandPalette: {
      placeholder: "Jump to a section or action...",
      noResults: "No results.",
      secNavigation: "Sections",
      secActions: "Actions",
      secLinks: "Links",
      toggleTheme: "Toggle Light / Dark Theme",
      switchLang: "Switch Language (ID / EN)",
      copyEmail: "Copy Email",
      copiedEmail: "Email copied",
    },
  },
};
