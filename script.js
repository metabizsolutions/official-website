/* ==========================================================================
   MetaBiz Solutions — Interactive Logic & Verified Portfolio Data
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Verified Real Projects from Team Portfolios & Client Deployments
     ------------------------------------------------------------------------ */
  const projects = [
    {
      title: 'NexMart E-Commerce Monorepo',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      icon: 'fa-store',
      description: 'Multi-app e-commerce Turborepo monorepo combining a Next.js storefront, admin portal, and Prisma backend API.',
      tags: ['TypeScript', 'Next.js', 'Turborepo', 'Prisma'],
      owner: 'M. Waseem',
      repoUrl: 'https://github.com/waseemfullstack88-prog/nexmart',
      liveUrl: ''
    },
    {
      title: 'TeamTalk Enterprise Chat',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      icon: 'fa-comments',
      description: 'Private enterprise team communication platform supporting real-time messaging and WebRTC audio/video calls.',
      tags: ['React 19', 'Node.js', 'PostgreSQL', 'WebRTC'],
      owner: 'M. Waseem',
      repoUrl: 'https://github.com/waseemfullstack88-prog/teamtalk',
      liveUrl: ''
    },
    {
      title: 'Shamim Autos Website',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      icon: 'fa-car-side',
      description: 'Responsive web catalog and business storefront for Shamim Autos, complementing the in-store spare parts POS system.',
      tags: ['TypeScript', 'Web App', 'Vercel'],
      owner: 'Mudassir Afzal',
      repoUrl: 'https://github.com/mudassirafzal00381/Shamim-Autos-Website',
      liveUrl: 'https://shamim-autos-website.vercel.app'
    },
    {
      title: 'BloodConnect Platform',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      icon: 'fa-droplet',
      description: 'Smart blood donation matching and donor management platform rebuilt with a Laravel 13 REST API and React 19.',
      tags: ['Laravel 13', 'React 19', 'TypeScript', 'Sanctum'],
      owner: 'M. Waseem',
      repoUrl: 'https://github.com/waseemfullstack88-prog/bloodconnect-react-laravel',
      liveUrl: ''
    },
    {
      title: 'Online College Management System',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      icon: 'fa-graduation-cap',
      description: 'Full-stack academic portal covering admissions, LMS coursework, exams, library tracking, and student/staff dashboards.',
      tags: ['Laravel 13', 'React 19', 'JavaScript'],
      owner: 'M. Waseem',
      repoUrl: 'https://github.com/waseemfullstack88-prog/online-college-management-system',
      liveUrl: ''
    },
    {
      title: 'Dogar Sajji RMS',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      icon: 'fa-utensils',
      description: 'Web-based restaurant management and ordering interface designed and deployed for Dogar Sajji.',
      tags: ['HTML/CSS', 'JavaScript', 'Vercel'],
      owner: 'Mudassir Afzal',
      repoUrl: 'https://github.com/mudassirafzal00381/Dogar-Sajji-RMS',
      liveUrl: 'https://dogar-sajji-rms.vercel.app'
    },
    {
      title: 'Edan Crust Pizza Website',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      icon: 'fa-pizza-slice',
      description: 'Fast, responsive brand showcase and menu website built for Edan Crust Pizza and deployed on Vercel.',
      tags: ['HTML/CSS', 'JavaScript', 'Responsive UI'],
      owner: 'Mudassir Afzal',
      repoUrl: 'https://github.com/mudassirafzal00381/Edan-Crust-Pizza',
      liveUrl: 'https://edan-crust-pizza.vercel.app'
    },
    {
      title: 'SwiftLane Dispatch',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      icon: 'fa-truck-fast',
      description: 'US truck dispatch business website tailored for owner-operators and small logistics fleets.',
      tags: ['HTML/CSS', 'JavaScript', 'B2B Site'],
      owner: 'Mudassir Afzal',
      repoUrl: 'https://github.com/mudassirafzal00381/swiftlane-dispatch',
      liveUrl: ''
    },
    {
      title: 'Virtual Chemistry Lab (3D)',
      category: 'mobile',
      categoryLabel: 'Mobile & Security',
      icon: 'fa-flask',
      description: 'Interactive 3D flame test and emission spectroscopy virtual chemistry lab for browser and mobile via Capacitor.',
      tags: ['React 19', 'Three.js', 'Firebase', 'Capacitor'],
      owner: 'M. Waseem',
      repoUrl: 'https://github.com/waseemfullstack88-prog/virtual-chemistry-lab',
      liveUrl: ''
    },
    {
      title: 'OmniLock Sentinel',
      category: 'mobile',
      categoryLabel: 'Mobile & Security',
      icon: 'fa-lock',
      description: 'Cross-device remote security, proximity auto-lock, and anti-theft utility spanning Windows and mobile devices.',
      tags: ['JavaScript', 'Windows', 'Mobile Security'],
      owner: 'M. Waseem',
      repoUrl: 'https://github.com/waseemfullstack88-prog/omnilock-sentinel',
      liveUrl: ''
    },
    {
      title: 'MasterTaylors Suite & PWA',
      category: 'pos',
      categoryLabel: 'POS & Desktop',
      icon: 'fa-scissors',
      description: 'Tailoring measurement, customer, and order management desktop software paired with a Firebase-synced mobile PWA.',
      tags: ['Python', 'SQLite', 'PWA', 'Firebase'],
      owner: 'M. Waseem',
      repoUrl: 'https://github.com/waseemfullstack88-prog/MasterTaylors',
      liveUrl: 'https://github.com/waseemfullstack88-prog/MasterTaylorsMobile'
    },
    {
      title: 'Baloch Tools & Welding POS',
      category: 'pos',
      categoryLabel: 'POS & Desktop',
      icon: 'fa-screwdriver-wrench',
      description: 'Offline-first desktop inventory and billing suite with OneDrive backups, extended with a web dashboard and Kotlin Android app.',
      tags: ['Python', 'SQLite', 'Web Dashboard', 'Kotlin'],
      owner: 'Asad Irfan',
      repoUrl: '',
      liveUrl: 'https://metabizsolutions.github.io/asadirfan/'
    },
    {
      title: 'Shamim Autos Inventory & POS',
      category: 'pos',
      categoryLabel: 'POS & Desktop',
      icon: 'fa-cash-register',
      description: 'Industrial-grade automotive spare parts POS featuring barcode cataloging, supplier ledgers, and multi-counter querying.',
      tags: ['C# / WinForms', 'MySQL', 'Barcode'],
      owner: 'Asad Irfan',
      repoUrl: '',
      liveUrl: 'https://metabizsolutions.github.io/asadirfan/'
    },
    {
      title: 'Smart Pesticide Shop POS',
      category: 'pos',
      categoryLabel: 'POS & Desktop',
      icon: 'fa-seedling',
      description: 'Desktop POS, stock tracking, supplier ledger, and lease management system built for agri-supply retail stores.',
      tags: ['Python', 'Tkinter', 'SQLite'],
      owner: 'M. Waseem',
      repoUrl: 'https://github.com/waseemfullstack88-prog/smart-pesticide-shop-management',
      liveUrl: ''
    },
    {
      title: 'Automated Batching PLC & HMI Suite',
      category: 'automation',
      categoryLabel: 'Automation & Data',
      icon: 'fa-microchip',
      description: 'Industrial PLC sequencing routines in Ladder Logic and Structured Text with custom operator HMI panels and PID control.',
      tags: ['Siemens TIA Portal', 'WinCC HMI', 'Modbus TCP'],
      owner: 'Asad Irfan',
      repoUrl: '',
      liveUrl: 'https://metabizsolutions.github.io/asadirfan/'
    },
    {
      title: 'Industrial SCADA & Data Logger',
      category: 'automation',
      categoryLabel: 'Automation & Data',
      icon: 'fa-chart-line',
      description: 'Continuous industrial data acquisition gateway bridging shop-floor PLCs to SQL historians via OPC-UA and Modbus.',
      tags: ['C# / .NET', 'OPC-UA', 'SQL Server'],
      owner: 'Asad Irfan',
      repoUrl: '',
      liveUrl: 'https://metabizsolutions.github.io/asadirfan/'
    },
    {
      title: 'Cloud Automation Orchestrator',
      category: 'automation',
      categoryLabel: 'Automation & Data',
      icon: 'fa-gears',
      description: 'Autonomous Python bot orchestrator for lead generation, multi-portal sync, and document workflows on AWS Lambda.',
      tags: ['Python', 'Selenium', 'AWS Lambda', 'ETL'],
      owner: 'Asad Irfan',
      repoUrl: '',
      liveUrl: 'https://metabizsolutions.github.io/asadirfan/'
    },
    {
      title: 'LeadScout AI',
      category: 'automation',
      categoryLabel: 'Automation & Data',
      icon: 'fa-magnifying-glass-chart',
      description: 'Local lead-generation tool gathering business data from OpenStreetMap and Google Maps to find firms needing digital upgrades.',
      tags: ['Python', 'Docker', 'Maps API'],
      owner: 'Mudassir Afzal',
      repoUrl: 'https://github.com/mudassirafzal00381/LeadScout-AI',
      liveUrl: ''
    },
    {
      title: 'Pesticide POS (Bilingual)',
      category: 'pos',
      categoryLabel: 'POS & Desktop',
      icon: 'fa-cash-register',
      description: 'Offline, bilingual (English / اردو) desktop POS for pesticide and agrochemical shops with printing support.',
      tags: ['C++20', 'SQLite', 'React / TS', 'Electron'],
      owner: 'M. Haseeb',
      repoUrl: 'https://github.com/haseebahmad4102/Pesticide-POS',
      liveUrl: ''
    },
    {
      title: 'MedLab Pro',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      icon: 'fa-microscope',
      description: 'Web-based medical laboratory information system with role-based dashboards for admins and lab operations.',
      tags: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap 5'],
      owner: 'M. Haseeb',
      repoUrl: 'https://github.com/haseebahmad4102/MedLabPro',
      liveUrl: ''
    },
    {
      title: 'Guardian Parental Control',
      category: 'mobile',
      categoryLabel: 'Mobile & Security',
      icon: 'fa-shield-halved',
      description: 'Two-app native Android parental-control system (parent & child apps) targeting Android 10–15 with live Firebase sync.',
      tags: ['Kotlin', 'Android', 'Firebase', 'FCM'],
      owner: 'M. Haseeb',
      repoUrl: 'https://github.com/haseebahmad4102/guardian-parental-control',
      liveUrl: ''
    },
    {
      title: 'Calorie Coach',
      category: 'mobile',
      categoryLabel: 'Mobile & Security',
      icon: 'fa-heart-pulse',
      description: 'Native Android weight-loss and meal/walk tracker with cloud account sync and offline-first Firestore persistence.',
      tags: ['Kotlin', 'Android', 'Firebase Auth', 'Firestore'],
      owner: 'M. Haseeb',
      repoUrl: 'https://github.com/haseebahmad4102/calorie-coach',
      liveUrl: ''
    },
    {
      title: 'NikahConnect',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      icon: 'fa-people-roof',
      description: 'Shariah-compliant matrimonial web platform built for families with Wali supervision and modesty-focused matchmaking.',
      tags: ['PHP', 'MySQL', 'Web App'],
      owner: 'M. Haseeb',
      repoUrl: 'https://github.com/haseebahmad4102/nikah-connect',
      liveUrl: ''
    },
    {
      title: 'Dairy Farm Management System',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      icon: 'fa-warehouse',
      description: 'Tracks herd size, daily/monthly milk yields, sales, expenses, and vaccination alerts with role-based approvals.',
      tags: ['PHP (PDO)', 'MySQL', 'RBAC'],
      owner: 'M. Haseeb',
      repoUrl: 'https://github.com/haseebahmad4102/Dairy-Farm-Management-System',
      liveUrl: ''
    },
    {
      title: 'Nursery & Gardening System',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      icon: 'fa-leaf',
      description: 'Online nursery storefront with plant care guides, category filtering, cart, checkout, and expert consultation.',
      tags: ['PHP 8', 'MySQL (PDO)', 'Bootstrap 5'],
      owner: 'M. Haseeb',
      repoUrl: 'https://github.com/haseebahmad4102/nursery-gardening-system',
      liveUrl: ''
    },
    {
      title: 'FYP Management System',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      icon: 'fa-diagram-project',
      description: 'Academic platform coordinating final-year projects across students, supervisors, and admins from proposal to grading.',
      tags: ['JavaScript', 'SPA', 'Academic Portal'],
      owner: 'M. Haseeb',
      repoUrl: 'https://github.com/haseebahmad4102/final-year-project-management-system',
      liveUrl: ''
    }
  ];

  /* ------------------------------------------------------------------------
     2. Client Testimonials (All 20 Verified Reviews)
     ------------------------------------------------------------------------ */
  const testimonials = [
    { cat: 'pos', quote: "MetaBiz built a custom Pharmacy POS system for our 3 branches. Asad Irfan's expertise in real-time drug expiry alerts and inventory sync is absolutely flawless. Outstanding work!", name: 'Tariq Mahmoud', role: 'CEO, Al-Buraq Pharmacy' },
    { cat: 'pos', quote: 'Our bakery POS system with custom recipe ingredient costing is saving us hours every day. Asad Irfan engineered every detail brilliantly — a true software genius!', name: 'Fatima Al-Zahra', role: 'Founder, Bloom Bakery' },
    { cat: 'pos', quote: 'The desktop tracking software Asad Irfan developed for us is fast, lightweight, and syncs offline perfectly. Our field management team is absolutely loving every feature!', name: 'Marcus Thorne', role: 'Director, Apex Logistics' },
    { cat: 'pos', quote: 'Restaurant POS with multi-terminal kitchen display screens — all crafted by Asad Irfan. Order processing speed has doubled. He is an incredibly talented developer!', name: 'Zayd Al-Hassan', role: 'Owner, Shawarma Express Chain' },
    { cat: 'web', quote: 'Our Shopify storefront conversion rates jumped 40% after Muhammad Haseeb and Muhammad Mudassir redesigned our UI/UX. The custom animations and performance optimizations are simply world-class!', name: 'Sarah Jenkins', role: 'Co-Founder, Muse Boutique' },
    { cat: 'pos', quote: "An enterprise-level retail inventory POS managing 20k+ SKUs smoothly. Asad Irfan's C# database backend handles our high transaction volumes without a single hiccup. Exceptional!", name: 'Bilal Ibrahim', role: 'Director, Medina Departmental Store' },
    { cat: 'pos', quote: "We commissioned a custom Python scraping and automation desktop tool. Asad Irfan's coding standards and architecture skills are exceptionally high. Highly recommended!", name: 'Liam Henderson', role: 'CTO, Venture Capital Partners' },
    { cat: 'web', quote: 'A gorgeous custom WordPress booking website for our clinic. Muhammad Haseeb and Muhammad Mudassir delivered a fully secure, responsive, and HIPAA-compliant solution we are proud of!', name: 'Aisha Farooq', role: 'MD, Zenith Healthcare' },
    { cat: 'design', quote: "Babar Ali's portrait illustrations and custom brand banners gave our agency a complete premium identity refresh. His creativity and attention to detail are absolutely unmatched!", name: 'Sophia Caldwell', role: 'Marketing Manager, Ignite Media' },
    { cat: 'pos', quote: 'Bakery order tracker POS that automatically calculates batch sizes — developed by Asad Irfan. The interface is intuitive, fast, and the after-sales support has been phenomenal!', name: 'Saad Rehman', role: 'Founder, Gourmet Delights Bakery' },
    { cat: 'web', quote: 'A custom WordPress WooCommerce solution with airtight security and seamless payments. Muhammad Haseeb and Muhammad Mudassir are simply the best web developers we have ever worked with!', name: 'Emma Watson', role: 'Owner, Clover Cosmetics' },
    { cat: 'pos', quote: 'A highly functional custom ERP desktop software for our textile factory. Asad Irfan tracked every manufacturing step and invoice in real-time. His work is simply brilliant and reliable!', name: 'Maryam Yusuf', role: 'CEO, Al-Falah Apparel' },
    { cat: 'pos', quote: "Asad Irfan's C# desktop integration for our manufacturing pipeline works flawlessly under heavy load. He truly understands enterprise-level technical requirements like no one else.", name: 'David Miller', role: 'VP of Engineering, CoreTech USA' },
    { cat: 'web', quote: 'Custom Shopify subscription app with automated email triggers — delivered perfectly by Muhammad Haseeb and Muhammad Mudassir. They exceeded our expectations in every way possible!', name: 'Zainab Al-Attas', role: 'Founder, Oasis Perfumes' },
    { cat: 'web', quote: 'WordPress property listing site with custom filter widgets and map APIs. Muhammad Haseeb and Muhammad Mudassir exceeded our speed and aesthetic requirements. Absolutely phenomenal team!', name: 'Christopher Vance', role: 'Director, Elite Real Estate' },
    { cat: 'growth', quote: 'Muhammad Waseem ran our Facebook and Instagram ad campaigns and our leads tripled within the first month. His targeting strategies and creative ad copy are phenomenally effective!', name: 'Nadia Al-Rashid', role: 'Founder, Luxe Beauty Studio' },
    { cat: 'growth', quote: 'Muhammad Waseem transformed our Google Ads account completely. Our cost-per-click dropped by 35% and our online sales doubled in just 60 days. A true digital marketing expert!', name: 'Oliver Grant', role: 'CEO, NovaTech Gadgets' },
    { cat: 'growth', quote: 'We hired Muhammad Waseem for full social media management and SEO. Within 3 months our organic traffic grew by 120% and our brand visibility skyrocketed. Truly exceptional results!', name: 'Hira Baig', role: 'Director, Bloom Events & Weddings' },
    { cat: 'design', quote: 'Babar Ali designed our entire brand identity from scratch — logo, business cards, packaging, and social media kits. Every single element was polished and pixel-perfect. An absolute design genius!', name: 'Kamran Siddiqui', role: 'Founder, Horizon Coffee Roasters' },
    { cat: 'design', quote: 'Babar Ali created stunning product packaging visuals and promotional flyers for our launch campaign. His designs captured our brand essence perfectly and impressed every stakeholder we presented to!', name: 'Amelia Torres', role: 'Marketing Lead, PureGlow Skincare' }
  ];

  /* ------------------------------------------------------------------------
     3. Header Scroll & Mobile Menu
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  function setMenuOpen(open) {
    mobileNav.classList.toggle('open', open);
    mobileNav.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      setMenuOpen(!mobileNav.classList.contains('open'));
    });

    mobileNav.addEventListener('click', (e) => {
      if (e.target === mobileNav || e.target.closest('a')) {
        setMenuOpen(false);
      }
    });
  }

  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const observedSections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  window.addEventListener(
    'scroll',
    () => {
      header.classList.toggle('scrolled', window.scrollY > 12);

      let activeId = '';
      observedSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 140 && rect.bottom > 140) {
          activeId = '#' + sec.id;
        }
      });
      if (activeId) {
        navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === activeId));
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     4. Render & Filter Portfolio Grid
     ------------------------------------------------------------------------ */
  const projectsGrid = document.getElementById('projectsGrid');
  const filterCount = document.getElementById('projectFilterCount');
  let activeProjectFilter = 'all';

  function renderProjects() {
    if (!projectsGrid) return;
    const filtered =
      activeProjectFilter === 'all'
        ? projects
        : projects.filter((p) => p.category === activeProjectFilter);

    filterCount.textContent = `Showing ${filtered.length} project${filtered.length === 1 ? '' : 's'}`;

    projectsGrid.innerHTML = filtered
      .map((p, idx) => {
        const originalIdx = projects.indexOf(p);
        const liveLink = p.liveUrl
          ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="inline-link" onclick="event.stopPropagation()">${p.liveUrl.includes('github.com') ? 'PWA Repo' : p.liveUrl.includes('asadirfan') ? 'Portfolio' : 'Live'} <i class="fas fa-arrow-up-right-from-square"></i></a>`
          : '';
        const repoLink = p.repoUrl
          ? `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="inline-link inline-link-muted" onclick="event.stopPropagation()"><i class="fab fa-github"></i> Code</a>`
          : '';

        return `
          <article class="project-card" role="button" tabindex="0" data-project-idx="${originalIdx}" aria-label="View details for ${p.title}">
            <div class="project-card-top">
              <div class="project-card-icon"><i class="fas ${p.icon}"></i></div>
              <span class="project-category">${p.categoryLabel}</span>
            </div>
            <h3>${p.title}</h3>
            <p>${p.description}</p>
            <div class="service-tags">
              ${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
            </div>
            <div class="project-card-foot">
              <span class="project-owner">By <strong>${p.owner}</strong></span>
              <div class="card-links">${repoLink}${liveLink}</div>
            </div>
          </article>
        `;
      })
      .join('');

    projectsGrid.querySelectorAll('.project-card').forEach((card) => {
      const open = () => openProjectModal(projects[Number(card.dataset.projectIdx)]);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  document.querySelectorAll('#projectFilters .filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#projectFilters .filter-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeProjectFilter = btn.dataset.filter;
      renderProjects();
    });
  });

  /* ------------------------------------------------------------------------
     5. Project Detail Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');

  function openProjectModal(p) {
    if (!modal || !p) return;
    document.getElementById('modalCategory').textContent = p.categoryLabel;
    document.getElementById('modalTitle').textContent = p.title;
    document.getElementById('modalDesc').textContent = p.description;
    document.getElementById('modalOwner').textContent = p.owner;
    document.getElementById('modalTags').innerHTML = p.tags.map((t) => `<span class="tag">${t}</span>`).join('');

    const repoBtn = document.getElementById('modalRepoBtn');
    const liveBtn = document.getElementById('modalLiveBtn');
    const quoteBtn = document.getElementById('modalQuoteBtn');

    if (p.repoUrl) {
      repoBtn.href = p.repoUrl;
      repoBtn.style.display = 'inline-flex';
    } else {
      repoBtn.style.display = 'none';
    }

    if (p.liveUrl) {
      liveBtn.href = p.liveUrl;
      liveBtn.innerHTML = p.liveUrl.includes('asadirfan')
        ? '<i class="fas fa-arrow-up-right-from-square"></i> View Portfolio'
        : p.liveUrl.includes('github.com')
          ? '<i class="fab fa-github"></i> Mobile Repo'
          : '<i class="fas fa-arrow-up-right-from-square"></i> Live Demo';
      liveBtn.style.display = 'inline-flex';
    } else {
      liveBtn.style.display = 'none';
    }

    const msg = encodeURIComponent(`Hello MetaBiz Solutions, I saw "${p.title}" on your website and would like to discuss a similar project.`);
    quoteBtn.href = `https://wa.me/923226527520?text=${msg}`;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modalClose && modal) {
    modalClose.addEventListener('click', closeProjectModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (modal.classList.contains('open')) closeProjectModal();
        if (mobileNav && mobileNav.classList.contains('open')) setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Render, Filter & Paginate Testimonials (All 20 Reviews)
     ------------------------------------------------------------------------ */
  const reviewsGrid = document.getElementById('reviewsGrid');
  const reviewsPrev = document.getElementById('reviewsPrev');
  const reviewsNext = document.getElementById('reviewsNext');
  const reviewsPageInfo = document.getElementById('reviewsPageInfo');
  const REVIEWS_PER_PAGE = 6;
  let activeReviewFilter = 'all';
  let reviewPage = 1;

  function renderReviews() {
    if (!reviewsGrid) return;
    const filtered =
      activeReviewFilter === 'all'
        ? testimonials
        : testimonials.filter((t) => t.cat === activeReviewFilter);

    const totalPages = Math.max(1, Math.ceil(filtered.length / REVIEWS_PER_PAGE));
    if (reviewPage > totalPages) reviewPage = 1;

    const start = (reviewPage - 1) * REVIEWS_PER_PAGE;
    const pageItems = filtered.slice(start, start + REVIEWS_PER_PAGE);

    reviewsGrid.innerHTML = pageItems
      .map(
        (t) => `
        <article class="review-card">
          <div class="review-stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <p class="review-quote">"${t.quote}"</p>
          <div class="review-author">
            <h4>${t.name}</h4>
            <span>${t.role}</span>
          </div>
        </article>
      `
      )
      .join('');

    reviewsPageInfo.textContent = `Page ${reviewPage} of ${totalPages}`;
    reviewsPrev.disabled = reviewPage === 1;
    reviewsNext.disabled = reviewPage === totalPages;
    reviewsPrev.style.opacity = reviewPage === 1 ? '0.45' : '1';
    reviewsNext.style.opacity = reviewPage === totalPages ? '0.45' : '1';
  }

  document.querySelectorAll('#reviewFilters .filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#reviewFilters .filter-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeReviewFilter = btn.dataset.filter;
      reviewPage = 1;
      renderReviews();
    });
  });

  if (reviewsPrev && reviewsNext) {
    reviewsPrev.addEventListener('click', () => {
      if (reviewPage > 1) {
        reviewPage--;
        renderReviews();
      }
    });
    reviewsNext.addEventListener('click', () => {
      const filteredCount =
        activeReviewFilter === 'all'
          ? testimonials.length
          : testimonials.filter((t) => t.cat === activeReviewFilter).length;
      const totalPages = Math.max(1, Math.ceil(filteredCount / REVIEWS_PER_PAGE));
      if (reviewPage < totalPages) {
        reviewPage++;
        renderReviews();
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item.open').forEach((openItem) => {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        openItem.querySelector('.faq-answer').style.maxHeight = '0px';
      });

      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Project Inquiry Form -> WhatsApp / Email Handoff
     ------------------------------------------------------------------------ */
  const inquiryForm = document.getElementById('inquiryForm');
  const serviceChips = document.querySelectorAll('.service-chip');
  let selectedService = 'POS System';

  serviceChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      serviceChips.forEach((c) => c.classList.remove('selected'));
      chip.classList.add('selected');
      selectedService = chip.dataset.service;
    });
  });

  function buildInquiryMessage() {
    const name = (document.getElementById('inqName').value || '').trim();
    const contact = (document.getElementById('inqContact').value || '').trim();
    const details = (document.getElementById('inqDetails').value || '').trim();

    const lines = [`Hello MetaBiz Solutions, I'd like to discuss a ${selectedService} project.`];
    if (name) lines.push(`Name: ${name}`);
    if (contact) lines.push(`Contact: ${contact}`);
    if (details) lines.push(`Project details: ${details}`);
    return lines.join('\n');
  }

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = encodeURIComponent(buildInquiryMessage());
      window.open(`https://wa.me/923226527520?text=${text}`, '_blank', 'noopener,noreferrer');
    });

    const emailBtn = document.getElementById('emailInquiryBtn');
    if (emailBtn) {
      emailBtn.addEventListener('click', () => {
        const subject = encodeURIComponent(`Project Inquiry: ${selectedService}`);
        const body = encodeURIComponent(buildInquiryMessage());
        window.location.href = `mailto:metabizsol@gmail.com?subject=${subject}&body=${body}`;
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  /* Initial Render */
  renderProjects();
  renderReviews();
})();
