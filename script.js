(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const toastEl = document.getElementById("toast");

  // Theme initialization
  const savedTheme = localStorage.getItem("portfolio-theme");
  // The selected portfolio design starts in light mode with a purple accent.
  // Visitors can still switch to dark mode using the theme button.
  root.setAttribute("data-theme", savedTheme || "light");

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });

  // Mobile menu
  menuToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  // Copy buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  // Skill & Project filter helpers
  function setupFilter(barSelector, itemSelector) {
    const bar = document.querySelector(barSelector);
    if (!bar) return;
    const buttons = bar.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll(itemSelector);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        items.forEach((item) => {
          const cats = (item.getAttribute("data-category") || "").split(/\s+/);
          item.hidden = !(filter === "all" || cats.includes(filter));
        });
      });
    });
  }

  setupFilter("#skillsFilter", ".skill-group");
  setupFilter("#projectsFilter", ".project-card");

  // Project details modal data (strictly verified from facts.md)
  const projectDetails = {
    altovibe: {
      category: "Full-Stack Web App",
      title: "AltoVibe – Car Pooling Management System",
      summary:
        "A centralized full-stack web application connecting drivers and passengers travelling along similar routes. Enables account management, ride publishing with intermediate stopping points, ride search, seat booking, and booking history.",
      highlights: [
        "Built RESTful backend routes in Express.js (/api/register, /api/login, /api/session, /api/rides, /api/bookings) connected to MySQL via mysql2.",
        "Implemented normalized 3-table relational schema (users, rides, bookings) with foreign keys and status enums (pending, confirmed, cancelled).",
        "Added dynamic intermediate stopping-point validation enforcing journey order and ascending fares along routes.",
        "Enabled ride search matching source, destination, travel date, and intermediate stops between drivers and passengers.",
        "Secured accounts with bcrypt password hashing, express-session login state, and protected account routes.",
        "Developed modular frontend pages (index, login, register, post-ride, booking, my-bookings)."
      ],
      stack: [
        "HTML5", "CSS3", "JavaScript", "Node.js", "Express.js",
        "MySQL", "mysql2", "bcrypt", "express-session", "dotenv", "npm"
      ],
      note: "Planned future scope noted in report: route maps, online payments, notifications, driver ratings, and real-time tracking."
    },
    presentai: {
      category: "Full-Stack AI Web App",
      title: "AI Presentation Coach (PresentAI)",
      summary:
        "An AI-powered student presentation practice web platform allowing students to record English presentations directly in the browser, play back or download audio, upload recordings, and generate written transcripts via the OpenAI API.",
      highlights: [
        "Captured microphone audio directly in the browser using the MediaRecorder API (WebM format) with built-in playback and download.",
        "Handled multipart audio file uploads via FormData and Multer (capped at 25 MB) into Express.js backend storage.",
        "Integrated OpenAI Audio Transcription API (gpt-transcribe) to convert uploaded recordings into written English transcripts persisted in MySQL.",
        "Secured student registration and login using bcryptjs password hashing and JWT (jsonwebtoken) with 1-day token expiry.",
        "Designed a normalized 3-table MySQL schema (users, presentations, analysis_reports) with foreign keys and ON DELETE CASCADE integrity."
      ],
      stack: [
        "HTML5", "CSS3", "JavaScript", "Node.js", "Express.js", "MySQL",
        "OpenAI gpt-transcribe API", "Multer", "MediaRecorder API", "Fetch API", "JWT", "bcryptjs"
      ],
      note: "Scope transparency: Auth, recording, playback/download, upload, OpenAI transcription, and MySQL persistence/schema are implemented. Automated backend grammar, pace, and filler-word scoring algorithms are documented as future development."
    },
    retailbi: {
      category: "Data Science & BI",
      title: "Global Retail Enterprise Analytics & BI Dashboard",
      summary:
        "Developed during the 2-week Data Science internship at Top Tech Developers (01–15 Jul 2026; Cert No: TTDIN/2796). Transformed flat multi-national retail transactions into an executive Power BI decision dashboard.",
      highlights: [
        "Profiled and audited 51,290 Kaggle Global Superstore transactions across 147 countries, 4 fiscal years, 3 segments, and 17 sub-categories.",
        "Engineered a reproducible Power Query (M) ETL pipeline to trim strings, cast types, impute 80.5% null postal codes as \"Not Recorded\", prune Row ID, and derive Shipping_Duration and SLA Delivery_Status flags.",
        "Designed a Kimball-compliant Star Schema decomposing CSV data into Fact_Orders plus 4 dimensions (Dim_Customer, Dim_Product, Dim_Geography with surrogate Geo_ID, Dim_Date) with 1-to-many single-direction relationships.",
        "Authored 30+ DAX measures in _KeyMeasures covering core KPIs, Time Intelligence (YoY, YTD, 3-month rolling average), RFM customer segmentation, discount-induced profit loss (>20% tier), On-Time Delivery Rate %, and Pareto top 20% customer sales share.",
        "Delivered an interactive Power BI Desktop dashboard with monthly trends, regional sales, product performance, profit analysis, and cross-filtering slicers under Agile sprint reviews."
      ],
      stack: [
        "Microsoft Power BI Desktop", "Power Query (M)", "DAX", "Kimball Star Schema",
        "VertiPaq", "ETL Pipelines", "RFM Analysis", "Microsoft Excel"
      ],
      note: "Internship Report submitted November 2026 at B.S. Abdur Rahman Crescent Institute of Science and Technology (Supervisor: Ms. A. Sulthana Rashya Begam)."
    },
    robot: {
      category: "Hardware / IoT Mini Project",
      title: "Floor Cleaning Robot (CSD 3141 Mini Project)",
      summary:
        "A low-cost, low-voltage electromechanical floor cleaning demonstration prototype built by a 4-member team (Dec 2026) for the IoT Architecture and Protocols course.",
      highlights: [
        "Assembled a 4-wheel DC gear motor chassis combined with a mini water pump, clear tubing drip-dispensing mechanism, and a motor-driven rotating cotton mop pad.",
        "Wired drive motors, water pump, and mop motor in parallel across a rechargeable battery holder controlled via a single master slide switch (~Rs. 1,075 estimated BOM).",
        "Authored system architecture diagrams, connection summary, safety & reliability guidelines, and a structured 11-case test plan covering power control, drift, speed, water flow, cleaning, leakage, battery life, and load balance."
      ],
      stack: [
        "4-Wheel DC Gear Motors", "Mini Water Pump", "Clear Tubing",
        "Rotating Cotton Mop", "Battery Holder", "Master Slide Switch", "Parallel Circuit"
      ],
      note: "Scope transparency: The current prototype is direct-wired electromechanical hardware with no microcontroller, sensors, firmware, or wireless link. ESP32, ultrasonic/IR sensors, MQTT/HTTPS, and mobile app control are documented purely as future scope."
    }
  };

  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalCat = document.getElementById("modalCat");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalStack = document.getElementById("modalStack");
  const modalNote = document.getElementById("modalNote");

  function openModal(key) {
    const data = projectDetails[key];
    if (!data || !modal) return;
    modalCat.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalHighlights.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join("");
    modalStack.innerHTML = data.stack.map((s) => `<span class="chip">${s}</span>`).join("");
    modalNote.textContent = data.note;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-project-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-project-modal")));
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("open")) closeModal();
  });

  // Mailto contact form
  const form = document.getElementById("contactForm");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("senderMessage").value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(`Hi Bragadeeshwaran,\n\n${message}\n\n— ${name}${email ? ` (${email})` : ""}`);
    window.location.href = `mailto:bragadeesh206@gmail.com?subject=${subject}&body=${body}`;
    showToast("Opening email client...");
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => revealObs.observe(el));

    // Active nav highlight
    const sections = document.querySelectorAll("main section[id]");
    const navAnchors = document.querySelectorAll(".nav-links a");
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navAnchors.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => navObs.observe(s));
  } else {
    reveals.forEach((el) => el.classList.add("in-view"));
  }
})();
