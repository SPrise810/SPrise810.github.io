(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  // 页面标题与基础信息
  document.title = cfg.pageTitle || `${cfg.profile.name} · 个人主页`;
  const domainLabel = document.getElementById("domain-label");
  if (domainLabel) domainLabel.textContent = cfg.domain;

  const footerLeft = document.getElementById("footer-left");
  const footerRight = document.getElementById("footer-right");
  if (footerLeft) {
    footerLeft.textContent = `© ${new Date().getFullYear()} ${cfg.profile.name} · ${cfg.domain}`;
  }
  if (footerRight && cfg.footerRight) {
    footerRight.textContent = cfg.footerRight;
  }

  // Toast 轻提示
  let toastTimer = null;
  const toastEl = document.getElementById("toast");
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const input = document.createElement("textarea");
        input.value = text;
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      showToast(successMsg);
    } catch {
      showToast(`请手动复制：${text}`);
    }
  }

  // 顶部域名复制
  const copyDomainBtn = document.getElementById("copy-domain-btn");
  if (copyDomainBtn) {
    copyDomainBtn.addEventListener("click", () => {
      copyText(cfg.siteUrl, `已复制网址 ${cfg.siteUrl}`);
    });
  }

  // 主题切换（默认自动跟随系统）
  const THEME_ORDER = ["system", "light", "dark"];
  const THEME_META = {
    system: { icon: "◐", label: "自动", tip: "已切换为跟随系统主题" },
    light: { icon: "☀", label: "浅色", tip: "已切换为浅色模式" },
    dark: { icon: "☾", label: "深色", tip: "已切换为深色模式" }
  };

  const themeBtn = document.getElementById("theme-toggle-btn");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");

  function renderThemeButton(mode) {
    const meta = THEME_META[mode] || THEME_META.system;
    if (themeIcon) themeIcon.textContent = meta.icon;
    if (themeLabel) themeLabel.textContent = meta.label;
  }

  const currentTheme = document.documentElement.getAttribute("data-theme") || "system";
  renderThemeButton(currentTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const now = document.documentElement.getAttribute("data-theme") || "system";
      const next = THEME_ORDER[(THEME_ORDER.indexOf(now) + 1) % THEME_ORDER.length];
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("site-theme", next);
      } catch {}
      renderThemeButton(next);
      showToast(THEME_META[next].tip);
    });
  }

  // 实时上海时间
  const clockEl = document.getElementById("shanghai-clock");
  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    const formatted = new Intl.DateTimeFormat("zh-CN", {
      timeZone: "Asia/Shanghai",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(now);
    clockEl.textContent = formatted;
  }
  updateClock();
  setInterval(updateClock, 15000);

  // 渲染个人简介
  const avatarBox = document.getElementById("avatar-box");
  if (avatarBox) {
    if (cfg.profile.avatarImage) {
      avatarBox.innerHTML = `<img src="${cfg.profile.avatarImage}" alt="${cfg.profile.name}" />`;
    } else {
      avatarBox.textContent = cfg.profile.monogram || "PP";
    }
  }

  const nameEl = document.getElementById("profile-name");
  const statusEl = document.getElementById("profile-status");
  const subtitleEl = document.getElementById("profile-subtitle");
  const bioEl = document.getElementById("profile-bio");
  if (nameEl) nameEl.textContent = cfg.profile.name;
  if (statusEl) statusEl.textContent = cfg.profile.status;
  if (subtitleEl) subtitleEl.textContent = cfg.profile.subtitle;
  if (bioEl) bioEl.textContent = cfg.profile.bio;

  const actionsEl = document.getElementById("hero-actions");
  if (actionsEl && Array.isArray(cfg.profile.actions)) {
    actionsEl.innerHTML = "";
    cfg.profile.actions.forEach((act) => {
      if (act.action === "copy-email") {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `hero-btn ${act.variant || "outline"}`;
        btn.innerHTML = `<span>${act.label}</span><span class="btn-arrow" aria-hidden="true">${act.arrow || "✉"}</span>`;
        btn.addEventListener("click", () => {
          copyText(cfg.email, `已复制邮箱：${cfg.email}`);
        });
        actionsEl.appendChild(btn);
      } else {
        const a = document.createElement("a");
        a.className = `hero-btn ${act.variant || "primary"}`;
        a.href = act.href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = `<span>${act.label}</span><span class="btn-arrow" aria-hidden="true">${act.arrow || "→"}</span>`;
        actionsEl.appendChild(a);
      }
    });
  }

  const highlightsEl = document.getElementById("hero-highlights");
  if (highlightsEl && Array.isArray(cfg.profile.highlights)) {
    highlightsEl.innerHTML = cfg.profile.highlights
      .map(
        (item) => `
          <div class="highlight-item">
            <div class="hl-label">${item.label}</div>
            <div class="hl-value">${item.value}</div>
          </div>
        `
      )
      .join("");
  }

  // 渲染社交与联系方式
  const socialListEl = document.getElementById("social-list");
  if (socialListEl && Array.isArray(cfg.socials)) {
    socialListEl.innerHTML = "";
    cfg.socials.forEach((item) => {
      const isEmail = item.type === "copy-email";
      const el = document.createElement(isEmail ? "button" : "a");
      el.className = "social-item";
      if (isEmail) {
        el.type = "button";
        el.addEventListener("click", () => {
          copyText(cfg.email, `已复制邮箱：${cfg.email}`);
        });
      } else {
        el.href = item.href;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      }

      el.innerHTML = `
        <div class="social-left">
          <div class="social-icon" style="background: ${item.color}">${item.badge}</div>
          <div class="social-info">
            <div class="social-name">${item.name}</div>
            <div class="social-desc">${item.desc}</div>
          </div>
        </div>
        <span class="social-arrow" aria-hidden="true">${isEmail ? "⧉" : "↗"}</span>
      `;
      socialListEl.appendChild(el);
    });
  }

  // 渲染标签与兴趣
  const skillsEl = document.getElementById("skills-list");
  if (skillsEl && Array.isArray(cfg.skills)) {
    skillsEl.innerHTML = cfg.skills
      .map(
        (s) => `
          <span class="chip">
            <span class="chip-dot" style="background: ${s.dot}" aria-hidden="true"></span>
            <span>${s.label}</span>
          </span>
        `
      )
      .join("");
  }

  const hobbiesEl = document.getElementById("hobbies-list");
  if (hobbiesEl && Array.isArray(cfg.hobbies)) {
    hobbiesEl.innerHTML = cfg.hobbies
      .map((h) => `<span class="chip">${h}</span>`)
      .join("");
  }

  // 渲染常用网站收藏
  const bookmarksEl = document.getElementById("bookmarks-grid");
  if (bookmarksEl && Array.isArray(cfg.bookmarks)) {
    bookmarksEl.innerHTML = cfg.bookmarks
      .map(
        (b) => `
          <a class="bookmark-item" href="${b.href}" target="_blank" rel="noopener noreferrer">
            <div class="bookmark-top">
              <span class="bookmark-title">${b.title}</span>
              <span class="bookmark-tag">${b.tag}</span>
            </div>
            <span class="bookmark-desc">${b.desc}</span>
          </a>
        `
      )
      .join("");
  }

  // 渲染作品与学习记录 + 分类筛选
  const filterTabsEl = document.getElementById("filter-tabs");
  const showcaseGridEl = document.getElementById("showcase-grid");
  let activeCategory = "全部";

  function renderShowcase() {
    if (!showcaseGridEl || !Array.isArray(cfg.showcase)) return;
    const items =
      activeCategory === "全部"
        ? cfg.showcase
        : cfg.showcase.filter((item) => item.category === activeCategory);

    showcaseGridEl.innerHTML = items
      .map(
        (item) => `
          <a class="showcase-item" href="${item.href}" target="_blank" rel="noopener noreferrer">
            <div>
              <div class="showcase-meta">
                <span class="showcase-cat ${item.category === "学习记录" ? "note" : ""}">${item.category}</span>
                <span class="showcase-date tabular-nums">${item.date}</span>
              </div>
              <h3 class="showcase-title">
                <span>${item.title}</span>
                <span aria-hidden="true">↗</span>
              </h3>
              <p class="showcase-summary">${item.summary}</p>
            </div>
            <div class="showcase-tags">
              ${(item.tags || []).map((t) => `<span class="mini-tag">${t}</span>`).join("")}
            </div>
          </a>
        `
      )
      .join("");
  }

  if (filterTabsEl && Array.isArray(cfg.showcaseCategories)) {
    filterTabsEl.innerHTML = "";
    cfg.showcaseCategories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-tab${cat === activeCategory ? " active" : ""}`;
      btn.role = "tab";
      btn.setAttribute("aria-selected", String(cat === activeCategory));
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        activeCategory = cat;
        filterTabsEl.querySelectorAll(".filter-tab").forEach((b) => {
          const isActive = b.textContent === activeCategory;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });
        renderShowcase();
      });
      filterTabsEl.appendChild(btn);
    });
  }

  renderShowcase();

  // 上半部分鼠标跟随粒子特效（自动适配浅色/深色模式，下半部分保持纯净）
  (function initHeroParticles() {
    const canvas = document.getElementById("hero-particles");
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    const mouse = { x: -9999, y: -9999, targetX: -9999, targetY: -9999, active: false };

    function isDarkMode() {
      const t = document.documentElement.getAttribute("data-theme") || "system";
      if (t === "dark") return true;
      if (t === "light") return false;
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    }

    function getPalette() {
      if (isDarkMode()) {
        return {
          dots: ["rgba(96, 165, 250, 0.72)", "rgba(52, 211, 153, 0.68)", "rgba(148, 163, 184, 0.45)"],
          lineRGB: "96, 165, 250",
          mouseLineRGB: "52, 211, 153",
          glow: "rgba(96, 165, 250, 0.22)"
        };
      }
      return {
        dots: ["rgba(37, 99, 235, 0.52)", "rgba(16, 185, 129, 0.48)", "rgba(100, 116, 139, 0.32)"],
        lineRGB: "37, 99, 235",
        mouseLineRGB: "13, 148, 136",
        glow: "rgba(37, 99, 235, 0.14)"
      };
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || 520;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(28, Math.min(68, Math.floor((width * height) / 11500)));
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.45,
        r: 1.5 + Math.random() * 2.1,
        colorIdx: i % 3
      }));
    }

    window.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      const relY = e.clientY - rect.top;
      if (relY >= 0 && relY <= height) {
        mouse.targetX = e.clientX - rect.left;
        mouse.targetY = relY;
        if (!mouse.active) {
          mouse.x = mouse.targetX;
          mouse.y = mouse.targetY;
        }
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    });

    window.addEventListener("mouseleave", () => {
      mouse.active = false;
    });

    window.addEventListener("resize", resize);
    resize();

    function animate() {
      ctx.clearRect(0, 0, width, height);
      const palette = getPalette();

      if (mouse.active) {
        mouse.x += (mouse.targetX - mouse.x) * 0.16;
        mouse.y += (mouse.targetY - mouse.y) * 0.16;

        // 柔和的鼠标跟随光晕
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 120);
        grad.addColorStop(0, palette.glow);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 120, 0, Math.PI * 2);
        ctx.fill();
      }

      const linkDist = 118;
      const mouseDist = 165;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // 鼠标吸引与柔和跟随
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 14 && dist < mouseDist) {
            const pull = (1 - dist / mouseDist) * 0.035;
            p.vx += (dx / dist) * pull;
            p.vy += (dy / dist) * pull;
          }
        }

        // 速度阻尼，保持顺滑漂浮
        p.vx *= 0.985;
        p.vy *= 0.985;
        const speed = Math.hypot(p.vx, p.vy);
        if (speed < 0.18) {
          p.vx += (Math.random() - 0.5) * 0.06;
          p.vy += (Math.random() - 0.5) * 0.06;
        } else if (speed > 2.2) {
          p.vx = (p.vx / speed) * 2.2;
          p.vy = (p.vy / speed) * 2.2;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        // 粒子间连线
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < linkDist) {
            const alpha = (1 - d / linkDist) * 0.22;
            ctx.strokeStyle = `rgba(${palette.lineRGB}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        // 粒子与鼠标连线
        if (mouse.active) {
          const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (dm < mouseDist) {
            const alpha = (1 - dm / mouseDist) * 0.42;
            ctx.strokeStyle = `rgba(${palette.mouseLineRGB}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        // 绘制粒子点
        ctx.fillStyle = palette.dots[p.colorIdx];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  })();
})();
