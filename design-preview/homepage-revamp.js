(() => {
  const root = document.documentElement;
  const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fineMq = window.matchMedia("(pointer: fine)");
  let lenis = null;
  let signalApi = null;
  let proofApi = null;
  let marqueeApi = null;

  const calm = () => root.classList.contains("calm");

  function setCalm(on) {
    root.classList.toggle("calm", on);
    syncMotion();
  }

  function syncMotion() {
    const video = document.querySelector(".pond video");
    if (video) {
      if (calm() || reduceMq.matches) video.pause();
      else video.play().catch(() => {});
    }
    signalApi?.refresh();
    proofApi?.refresh();
    marqueeApi?.refresh();
  }

  setCalm(reduceMq.matches);
  reduceMq.addEventListener("change", () => setCalm(reduceMq.matches));

  if (!calm() && fineMq.matches && window.Lenis) {
    lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(time => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = time => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }

  const canvas = document.getElementById("signal");
  const figure = document.querySelector(".signal");
  if (canvas && figure) {
    const ctx = canvas.getContext("2d");
    const pal = ["#1f3fb4", "#3a6ff0", "#8a45ee", "#e7359d", "#ff7a3c"];
    const FOCUS = [0.955, 0.46];
    const N = 40;
    const pointer = { x: 0, y: 0, on: false };
    let w = 0;
    let h = 0;
    let lines = [];
    let dots = [];
    let running = false;
    let visible = true;
    let seed = 20260928;

    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const gauss = () => {
      const u = Math.max(1e-6, rand());
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
    };
    const bezier = (p0, p1, p2, p3, t) => {
      const u = 1 - t;
      return [
        u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
        u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]
      ];
    };

    function resize() {
      const box = figure.getBoundingClientRect();
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = box.width;
      h = box.height;
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, (box.left - rect.left) * dpr, (box.top - rect.top) * dpr);
      build();
    }

    function addLine(fam, p0, p1, p2) {
      const pts = [];
      for (let i = 0; i < N; i += 1) {
        const [x, y] = bezier(p0, p1, p2, FOCUS, i / (N - 1));
        pts.push({ x: x * w, y: y * h });
      }
      const color =
        fam === "band" || fam === "crown" ? pal[4] :
        fam === "upper" ? pal[rand() < 0.55 ? 1 : 0] :
        fam === "lower" ? pal[rand() < 0.55 ? 2 : 3] :
        pal[0];
      lines.push({ fam, pts, color, strong: fam === "frame" || rand() < 0.28 });
    }

    function build() {
      seed = 20260928;
      lines = [];
      dots = [];
      const narrow = w < 520;
      const k = narrow ? 0.55 : 1;
      const frames = [
        [[0.3, 0.05], [0.55, -0.03], [0.92, 0.12]],
        [[0.48, 0.99], [0.76, 0.98], [0.94, 0.78]],
        [[0.36, 0.94], [0.66, 1.0], [0.9, 0.84]]
      ];
      frames.forEach(arc => addLine("frame", arc[0], arc[1], arc[2]));

      for (let n = 0; n < Math.round(118 * k); n += 1) {
        const sx = 0.03 + rand() * 0.3;
        const sy = Math.min(0.4, Math.max(0.1, 0.26 + gauss() * 0.06));
        addLine("upper", [sx, sy], [sx + 0.3 + rand() * 0.12, sy - 0.02 - rand() * 0.06], [0.74 + rand() * 0.07, FOCUS[1] + (sy - FOCUS[1]) * 0.28]);
      }
      for (let n = 0; n < Math.round(132 * k); n += 1) {
        const sx = 0.02 + rand() * 0.32;
        const sy = Math.min(0.9, Math.max(0.55, 0.7 + gauss() * 0.07));
        addLine("lower", [sx, sy], [sx + 0.3 + rand() * 0.12, sy + 0.01 + rand() * 0.04], [0.73 + rand() * 0.08, FOCUS[1] + (sy - FOCUS[1]) * 0.28]);
      }
      for (let n = 0; n < Math.round(42 * k); n += 1) {
        const sx = 0.02 + rand() * 0.3;
        const sy = 0.4 + rand() * 0.15;
        addLine("band", [sx, sy], [sx + 0.3, sy + (rand() - 0.5) * 0.04], [0.7, FOCUS[1] + (sy - FOCUS[1]) * 0.2]);
      }
      for (let n = 0; n < Math.round(24 * k); n += 1) {
        const sx = 0.5 + rand() * 0.32;
        const sy = 0.05 + rand() * 0.2;
        addLine("crown", [sx, sy], [sx + 0.12, sy + 0.1], [0.88 + rand() * 0.04, FOCUS[1] - 0.08 - rand() * 0.06]);
      }

      const drawable = lines.filter(line => line.fam !== "frame");
      const along = Math.round(2400 * k);
      for (let n = 0; n < along; n += 1) {
        const line = drawable[Math.floor(rand() * drawable.length)];
        const s = rand() * 0.93;
        const i = Math.floor(s * (N - 1));
        const spread = (0.004 + 0.045 * Math.pow(1 - s, 1.2)) * h;
        const r = rand();
        let c = pal[1];
        if (line.fam === "band" || line.fam === "crown") c = r < 0.55 ? pal[4] : r < 0.85 ? pal[3] : pal[2];
        else if (s > 0.75 && r < 0.45) c = pal[3];
        else if (line.fam === "upper") c = r < 0.34 ? pal[0] : r < 0.8 ? pal[1] : r < 0.93 ? pal[2] : pal[3];
        else c = r < 0.45 ? pal[2] : r < 0.72 ? pal[3] : r < 0.9 ? pal[1] : pal[4];
        dots.push({
          x: line.pts[i].x + gauss() * 0.01 * w,
          y: line.pts[i].y + gauss() * spread,
          r: (rand() < 0.03 ? 1.7 + rand() * 1.4 : 0.35 + rand() * 0.7) * (narrow ? 0.9 : 1),
          c,
          a: rand() < 0.45 ? 0.35 : rand() < 0.7 ? 0.62 : 0.9
        });
      }
      for (let n = 0; n < Math.round(1100 * k); n += 1) {
        const nx = Math.pow(rand(), 0.85) * 0.97;
        const half = 0.4 * Math.pow(Math.max(0, 1 - nx / FOCUS[0]), 0.55) + 0.025;
        const ny = FOCUS[1] + gauss() * half * 0.75;
        if (ny < 0.01 || ny > 0.99) continue;
        const r = rand();
        dots.push({
          x: nx * w,
          y: ny * h,
          r: 0.28 + rand() * 0.7,
          c: r < 0.42 ? pal[1] : r < 0.62 ? pal[2] : r < 0.84 ? pal[4] : pal[0],
          a: 0.28 + rand() * 0.45
        });
      }
    }

    function livePoint(p, li, i, t) {
      const idle = calm() ? 0 : Math.sin(t * 2.4 + li * 0.17 + i * 0.12) * 5.4;
      let x = p.x;
      let y = p.y + idle;
      if (pointer.on && !calm()) {
        const dx = pointer.x - x;
        const dy = pointer.y - y;
        const d = Math.hypot(dx, dy) || 1;
        const pull = Math.max(0, 1 - d / 180) * 22;
        x += (dx / d) * pull;
        y += (dy / d) * pull;
      }
      return { x, y };
    }

    function draw(now) {
      running = true;
      const t = now / 1000;
      ctx.clearRect(-w * 0.08, -h * 0.22, w * 1.2, h * 1.44);

      const haze = ctx.createRadialGradient(w * 0.46, h * 0.48, 20, w * 0.5, h * 0.5, w * 0.48);
      haze.addColorStop(0, "rgba(238,235,251,0.72)");
      haze.addColorStop(1, "rgba(238,235,251,0)");
      ctx.fillStyle = haze;
      ctx.fillRect(0, 0, w, h);

      const wash = ctx.createRadialGradient(w * FOCUS[0], h * FOCUS[1], 4, w * FOCUS[0], h * FOCUS[1], 90);
      wash.addColorStop(0, "rgba(253,228,238,0.7)");
      wash.addColorStop(1, "rgba(253,228,238,0)");
      ctx.fillStyle = wash;
      ctx.beginPath();
      ctx.arc(w * FOCUS[0], h * FOCUS[1], 90, 0, Math.PI * 2);
      ctx.fill();

      lines.forEach((line, li) => {
        ctx.beginPath();
        line.pts.forEach((p, i) => {
          const live = livePoint(p, li, i, t);
          if (i === 0) ctx.moveTo(live.x, live.y);
          else ctx.lineTo(live.x, live.y);
        });
        ctx.strokeStyle = line.color;
        ctx.globalAlpha = line.fam === "frame" ? 0.22 : line.strong ? 0.72 : 0.4;
        ctx.lineWidth = line.fam === "band" || line.fam === "crown" ? 1.35 : line.strong ? 1.15 : 0.85;
        ctx.stroke();
      });

      dots.forEach((dot, i) => {
        let x = dot.x;
        let y = dot.y + (calm() ? 0 : Math.sin(t * 1.8 + i * 0.05) * 1.6);
        if (pointer.on && !calm()) {
          const dx = pointer.x - x;
          const dy = pointer.y - y;
          const d = Math.hypot(dx, dy) || 1;
          const pull = Math.max(0, 1 - d / 150) * 26;
          x += (dx / d) * pull;
          y += (dy / d) * pull;
        }
        ctx.globalAlpha = dot.a;
        ctx.fillStyle = dot.c;
        ctx.beginPath();
        ctx.arc(x, y, dot.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!calm()) {
        const travellers = pointer.on ? 18 : 9;
        for (let i = 0; i < travellers; i += 1) {
          const line = lines[8 + (i * 7) % Math.max(1, lines.length - 8)];
          const u = (t * (pointer.on ? 0.55 : 0.2) + i / travellers) % 1;
          const idx = Math.min(line.pts.length - 1, Math.floor(u * (line.pts.length - 1)));
          const live = livePoint(line.pts[idx], i, idx, t);
          ctx.globalAlpha = 0.95;
          ctx.fillStyle = pal[4];
          ctx.beginPath();
          ctx.arc(live.x, live.y, pointer.on ? 2.8 : 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const glow = ctx.createRadialGradient(w * FOCUS[0], h * FOCUS[1], 2, w * FOCUS[0], h * FOCUS[1], 34);
      glow.addColorStop(0, "rgba(255,243,228,0.98)");
      glow.addColorStop(0.45, "rgba(255,122,60,0.45)");
      glow.addColorStop(1, "rgba(255,122,60,0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(w * FOCUS[0], h * FOCUS[1], 34, 0, Math.PI * 2);
      ctx.fill();

      if (!calm() && visible && !document.hidden) requestAnimationFrame(draw);
      else running = false;
    }

    function kick() {
      if (!running) requestAnimationFrame(draw);
    }

    figure.addEventListener("pointermove", event => {
      if (!fineMq.matches || calm()) return;
      const rect = figure.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.on = true;
    });
    figure.addEventListener("pointerleave", () => {
      pointer.on = false;
    });
    window.addEventListener("resize", () => {
      resize();
      kick();
    });
    const io = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      if (visible) kick();
    }, { threshold: 0.05 });
    io.observe(figure);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) kick();
    });

    resize();
    requestAnimationFrame(draw);
    signalApi = {
      refresh() {
        resize();
        kick();
      }
    };
  }

  const decide = document.getElementById("activity");
  const decideTrack = document.getElementById("decide-track");
  const decideLines = document.getElementById("decide-lines");
  if (decide && decideTrack && decideLines) {
    const words = [
      "More ads",
      "More emails",
      "More content",
      "More posts",
      "More meetings",
      "More traffic",
      "More channels",
      "More leads",
      "More spend",
      "More tools",
      "More reports"
    ];
    words.forEach(label => {
      const item = document.createElement("li");
      item.textContent = label;
      decideLines.appendChild(item);
    });
    const answer = document.createElement("li");
    answer.className = "decide__answer";
    answer.id = "decide-kept";
    const answerLabel = document.createElement("span");
    answerLabel.textContent = "The objective";
    const answerSub = document.createElement("span");
    answerSub.className = "decide__sub";
    answerSub.textContent = "then the marketing around it";
    answer.append(answerLabel, answerSub);
    decideLines.appendChild(answer);
    const lines = [...decideLines.querySelectorAll("li:not(.decide__answer)")];

    function setDecide(progress) {
      const p = Math.min(1, Math.max(0, progress));
      lines.forEach((line, index) => {
        const start = 0.06 + (index / lines.length) * 0.62;
        const local = Math.min(1, Math.max(0, (p - start) / 0.1));
        line.style.setProperty("--line-o", String(1 - local * 0.38));
        line.style.setProperty("--line-y", `${local * -6}px`);
        line.classList.toggle("is-gone", local > 0.55);
      });
      const kept = Math.min(1, Math.max(0, (p - 0.7) / 0.22));
      decideLines.style.setProperty("--kept-o", String(kept));
      decideLines.style.opacity = "1";
    }

    function onDecideScroll() {
      const still = calm() || reduceMq.matches;
      decide.classList.toggle("is-still", still);
      if (still) {
        setDecide(1);
        return;
      }
      const stick = decide.querySelector(".decide__stick");
      const rect = decideTrack.getBoundingClientRect();
      const span = Math.max(1, decideTrack.offsetHeight - stick.offsetHeight);
      setDecide(-rect.top / span);
    }

    proofApi = { refresh: onDecideScroll };
    window.addEventListener("scroll", onDecideScroll, { passive: true });
    window.addEventListener("resize", onDecideScroll);
    if (lenis) lenis.on("scroll", onDecideScroll);
    onDecideScroll();
  }

  const marquees = [...document.querySelectorAll(".marquee")];
  if (marquees.length) {
    function fillTrack(track) {
      if (!track.dataset.seed) track.dataset.seed = track.innerHTML;
      track.innerHTML = track.dataset.seed;
      while (track.scrollWidth < window.innerWidth * 2 + 320) {
        track.insertAdjacentHTML("beforeend", track.dataset.seed);
      }
      if ((track.children.length / (track.dataset.seed.match(/<span/g) || []).length) % 2 === 1) {
        track.insertAdjacentHTML("beforeend", track.dataset.seed);
      }
    }

    function layoutMarquees() {
      marquees.forEach(row => fillTrack(row.querySelector(".marquee__track")));
      onMarqueeScroll();
    }

    function onMarqueeScroll() {
      const frozen = calm() || reduceMq.matches;
      const y = frozen ? 0 : window.scrollY;
      marquees.forEach((row, index) => {
        const shift = row.querySelector(".marquee__shift");
        const track = row.querySelector(".marquee__track");
        const half = track.scrollWidth / 2;
        if (!shift || !half) return;
        const travel = (y * 0.62) % half;
        const offset = index === 0 ? -travel : travel - half;
        shift.style.setProperty("--scroll", `${offset}px`);
      });
    }

    layoutMarquees();
    window.addEventListener("scroll", onMarqueeScroll, { passive: true });
    if (lenis) lenis.on("scroll", onMarqueeScroll);
    window.addEventListener("resize", layoutMarquees);
    if (document.fonts?.ready) document.fonts.ready.then(layoutMarquees);
    marqueeApi = {
      refresh() {
        onMarqueeScroll();
      }
    };
  }

  const maquetteWrap = document.getElementById("maquette-wrap");
  if (maquetteWrap) {
    maquetteWrap.addEventListener("pointermove", event => {
      if (calm() || !fineMq.matches) return;
      const rect = maquetteWrap.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      maquetteWrap.querySelectorAll(".maquette__layer").forEach(layer => {
        const depth = Number(layer.dataset.depth || 0.4);
        layer.style.setProperty("--mx", `${nx * depth * 18}px`);
        layer.style.setProperty("--my", `${ny * depth * 12}px`);
      });
    });
    maquetteWrap.addEventListener("pointerleave", () => {
      maquetteWrap.querySelectorAll(".maquette__layer").forEach(layer => {
        layer.style.setProperty("--mx", "0px");
        layer.style.setProperty("--my", "0px");
      });
    });
  }

  const pin = document.getElementById("capabilities");
  const pinTrack = pin?.querySelector(".pin__track");
  const buttons = [...document.querySelectorAll(".cap-list button")];
  const progress = document.querySelector(".cap-progress i");
  const maquetteStage = document.getElementById("maquette-wrap");
  const maquetteStep = document.getElementById("maquette-step");
  const maquettePayoff = document.getElementById("maquette-payoff");
  let capIndex = 0;
  let capFinale = false;
  function setCap(index, finale = false) {
    capIndex = index;
    capFinale = finale;
    buttons.forEach((btn, i) => {
      const on = i === index;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    const active = buttons[index];
    if (!active) return;
    const label = active.querySelector("strong")?.textContent || "";
    const number = active.querySelector("span")?.textContent || "";
    if (maquetteStage) maquetteStage.dataset.cap = finale ? "all" : String(index);
    if (maquetteStep) maquetteStep.innerHTML = `<span>${number}</span> ${label}`;
    if (maquettePayoff) maquettePayoff.textContent = active.dataset.cadence || "";
  }
  buttons.forEach((btn, i) => btn.addEventListener("click", () => setCap(i)));
  setCap(0);
  onPinScroll();

  function onPinScroll() {
    if (!pinTrack || window.innerWidth <= 980) return;
    const rect = pinTrack.getBoundingClientRect();
    const span = Math.max(1, pinTrack.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, -rect.top / span));
    if (progress) progress.style.setProperty("--p", `${p * 100}%`);
    if (p >= 0.92) {
      if (!capFinale) setCap(buttons.length - 1, true);
      return;
    }
    const next = Math.min(buttons.length - 1, Math.floor((p / 0.92) * buttons.length));
    if (next !== capIndex || capFinale) setCap(next);
  }
  window.addEventListener("scroll", onPinScroll, { passive: true });
  if (lenis) lenis.on("scroll", onPinScroll);

  document.querySelectorAll(".compass-card").forEach(card => {
    card.addEventListener("click", () => {
      const open = card.classList.contains("is-open");
      document.querySelectorAll(".compass-card").forEach(other => other.classList.remove("is-open"));
      if (!open) card.classList.add("is-open");
    });
  });

  const pond = document.querySelector(".pond");
  const video = pond?.querySelector("video");
  if (pond && video) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !calm()) video.play().catch(() => {});
        else video.pause();
      });
    }, { threshold: 0.35 });
    io.observe(pond);
  }

  const header = document.querySelector(".site-header");
  function syncHeader() {
    header?.classList.toggle("is-scrolled", window.scrollY > 16);
  }
  window.addEventListener("scroll", syncHeader, { passive: true });
  if (lenis) lenis.on("scroll", syncHeader);
  syncHeader();

  const menu = document.getElementById("menu");
  const openMenu = document.getElementById("open-menu");
  const closeMenu = document.getElementById("close-menu");
  function setMenu(open) {
    menu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
    openMenu.setAttribute("aria-expanded", String(open));
  }
  openMenu.addEventListener("click", () => setMenu(true));
  closeMenu.addEventListener("click", () => setMenu(false));
  menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenu(false);
  });

  document.getElementById("dismiss-preview")?.addEventListener("click", () => {
    document.getElementById("preview-bar").hidden = true;
  });
  document.getElementById("preview-form").addEventListener("submit", event => {
    event.preventDefault();
    document.getElementById("form-status").hidden = false;
  });
})();
