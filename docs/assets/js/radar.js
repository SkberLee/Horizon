(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const icons = {
    search: "M17 17l5 5 M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
    rss: "M4 5a15 15 0 0 1 15 15 M4 11a9 9 0 0 1 9 9 M5 18a1 1 0 1 1 0 2 1 1 0 1 1 0-2",
    sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
    moon: "M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z",
    spark: "M10 3Q10 12 2 13Q10 14 10 22Q11 14 19 13Q11 12 10 3ZM19 2v6m-3-3h6",
    star: "M12 2l3 6.5 7 1-5 5 1 7-6-3.5L6 21.5l1-7-5-5 7-1Z",
    close: "M5 5l14 14M5 19 19 5",
    down: "M6 9l6 6 6-6",
    arrow: "M5 19 19 5M6 5h13v13",
    save: "M6 3h12v18l-6-4-6 4Z",
    sort: "M7 4v16m-4-4 4 4 4-4M17 20V4m-4 4 4-4 4 4",
    time: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2",
    layers: "M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5",
  };
  function icon(key) {
    return (
      '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
      icons[key] +
      '"/></svg>'
    );
  }
  document
    .querySelectorAll("[data-icon]")
    .forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
  function read(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem("sl:" + key)) ?? fallback;
    } catch {
      return fallback;
    }
  }
  function write(key, value) {
    try {
      localStorage.setItem("sl:" + key, JSON.stringify(value));
    } catch {
      alert("浏览器未允许本地存储，修改仅在本页有效。");
    }
  }
  function theme(light) {
    document.documentElement.classList.toggle("light", light);
    $("#theme").innerHTML = icon(light ? "moon" : "sun");
  }
  theme(read("light", false));
  $("#theme").onclick = () => {
    const light = !document.documentElement.classList.contains("light");
    theme(light);
    write("light", light);
  };
  const day = document.body.dataset.day,
    issue = document.body.dataset.issue;
  const saved = new Map(read("saved", []));
  const topics = {
    "ai-news": ["AI 前沿", "#bc9aff"],
    software: ["开源工具", "#55e6d1"],
    "finance-news": ["财经投资", "#ffcb77"],
    "science-news": ["科学发现", "#81bcff"],
  };
  function parse(root, url) {
    const items = [];
    let section = "";
    for (const h of root.querySelectorAll("h2,h3")) {
      if (h.tagName === "H2") {
        section = h.textContent.trim();
        continue;
      }
      const a = h.querySelector("a[href]"),
        id = h.previousElementSibling?.querySelector("[id^=item-]")?.id;
      if (!a || !id || !/^https?:$/.test(a.protocol)) continue;
      const category = id.slice(5, id.lastIndexOf("-"));
      let body = [],
        source = a.hostname.replace(/^www\./, ""),
        discussion = "";
      for (
        let el = h.nextElementSibling;
        el && !el.matches("hr,h2,h3");
        el = el.nextElementSibling
      ) {
        if (el.matches(".source-line")) {
          const link = el.querySelector("a");
          if (link && /^https?:$/.test(link.protocol)) discussion = link.href;
        } else if (!el.matches(".tag-line") && el.textContent.trim())
          body.push(el.textContent.trim());
      }
      const [label, tone] = topics[category] || [section, "#91c9ff"];
      const score = Number(
        h.textContent.match(/([\d.]+)\s*\/10\s*$/)?.[1] || 0,
      );
      items.push({
        id,
        title: a.textContent.trim(),
        href: a.href,
        category,
        label,
        tone,
        score,
        body,
        source,
        discussion,
        url: url + "#" + id,
      });
    }
    return items;
  }
  const original = $("#original"),
    items = parse(original, issue);
  function node(tag, cls, text) {
    const el = document.createElement(tag);
    el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }
  function button(cls, label, click, svg) {
    const el = node("button", cls);
    el.setAttribute("aria-label", label);
    el.title = label;
    if (svg) el.innerHTML = icon(svg);
    el.onclick = click;
    return el;
  }
  function meta(item, featured) {
    const line = node("span", "meta");
    line.append(node("span", "tag", item.label));
    if (featured) line.append(score(item));
    else line.append(node("span", "source", item.source));
    return line;
  }
  function score(item) {
    const mark = node("span", "score");
    mark.innerHTML = icon("star") + item.score.toFixed(1);
    mark.title = "精选评分 / 10";
    return mark;
  }
  const list = $("#stories"),
    filterBar = $("#filters");
  let category = "",
    byScore = false;
  function expand(row, show) {
    row.classList.toggle("open", show);
    row.querySelector(".detail").hidden = !show;
    row
      .querySelectorAll("[aria-expanded]")
      .forEach((el) => el.setAttribute("aria-expanded", show));
  }
  function jump(id) {
    const row = document.getElementById(id);
    if (!row) return;
    if (row.hidden) {
      category = "";
      filter();
    }
    expand(row, true);
    row.scrollIntoView({ block: "start" });
    row.querySelector(".headline").focus({ preventScroll: true });
  }
  function story(item, index) {
    const article = node("article", "");
    article.id = item.id;
    article.style.setProperty("--tone", item.tone);
    const row = node("div", "row"),
      detail = node("div", "detail");
    const toggle = () => expand(article, detail.hidden);
    const headline = button("headline", item.title, toggle);
    headline.append(document.createTextNode(item.title), meta(item, false));
    const save = button(
      "save",
      "收藏",
      () => {
        if (saved.has(item.href)) saved.delete(item.href);
        else
          saved.set(item.href, {
            title: item.title,
            url: item.url,
            day,
            href: item.href,
          });
        write("saved", [...saved]);
        sync();
      },
      "save",
    );
    function sync() {
      save.setAttribute("aria-pressed", saved.has(item.href));
      save.title = saved.has(item.href) ? "取消收藏" : "收藏";
      save.setAttribute("aria-label", save.title);
    }
    sync();
    const arrow = button("expand", "展开或收起摘要", toggle, "down");
    headline.setAttribute("aria-expanded", "false");
    arrow.setAttribute("aria-expanded", "false");
    row.append(
      node("span", "num", String(index + 1).padStart(2, "0")),
      headline,
      score(item),
      save,
      arrow,
    );
    detail.hidden = true;
    item.body.forEach((p) => detail.append(node("p", "", p)));
    const links = node("div", "tools");
    for (const [label, href] of [
      ["阅读原文", item.href],
      ["社区讨论", item.discussion],
    ]) {
      if (!href || (label === "社区讨论" && href === item.href)) continue;
      const link = node("a", "", label);
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.insertAdjacentHTML("beforeend", icon("arrow"));
      links.append(link);
    }
    detail.append(links);
    article.append(row, detail);
    return article;
  }
  function filter() {
    for (const b of filterBar.children)
      b.setAttribute("aria-pressed", category === b.dataset.category);
    const ordered = byScore
      ? [...items].sort((a, b) => b.score - a.score)
      : items;
    ordered.forEach((item, i) => {
      const row = document.getElementById(item.id);
      row.hidden = !!category && item.category !== category;
      row.querySelector(".num").textContent = String(i + 1).padStart(2, "0");
      list.append(row);
    });
    $("#sort").innerHTML = icon("sort") + (byScore ? "恢复默认" : "评分优先");
  }
  function featured(item, index) {
    const card = button("feature", item.title, () => jump(item.id));
    card.style.setProperty("--tone", item.tone);
    card.append(
      meta(item, true),
      node("b", "", item.title),
      node("span", "snippet", item.body[0]),
    );
    const art = node("canvas", "");
    card.append(art);
    $("#features").append(card);
    sculpture(art, index);
  }
  const dates = [...document.querySelectorAll("#dates a")];
  const modal = $("dialog"),
    query = $("#query"),
    results = $("#results");
  let panel = "",
    archive = items.map((item) => ({ ...item, day })),
    started = false,
    pending = 0,
    failed = 0;
  function render() {
    results.replaceChildren();
    if (panel === "archive") {
      dates.forEach((a) => results.append(a.cloneNode(true)));
      return;
    }
    const term = query.value.trim().toLowerCase();
    const matches =
      panel === "saved"
        ? [...saved.values()].reverse()
        : archive.filter((item) =>
            [item.title, item.label, item.source, ...item.body]
              .join(" ")
              .toLowerCase()
              .includes(term),
          );
    for (const item of matches) {
      const link = node("a", "", item.title);
      link.href = item.url;
      link.append(node("small", "", item.day));
      if (item.url.split("#")[0] === issue)
        link.onclick = (e) => {
          e.preventDefault();
          modal.close();
          jump(item.url.split("#")[1]);
        };
      results.append(link);
    }
    if (!matches.length && !pending)
      results.append(
        node(
          "p",
          "",
          panel === "saved" ? "点击文章旁的书签即可收藏。" : "没有匹配的文章。",
        ),
      );
    if (panel === "search" && (pending || failed))
      results.append(
        node(
          "small",
          "",
          pending ? "正在读取往期日报…" : "部分往期日报暂时无法读取。",
        ),
      );
  }
  async function loadPast() {
    const queue = dates.filter((a) => a.pathname !== issue);
    pending = queue.length;
    async function worker() {
      while (queue.length) {
        const a = queue.shift();
        try {
          const res = await fetch(a.href);
          if (!res.ok) throw Error();
          const doc = new DOMParser().parseFromString(
            await res.text(),
            "text/html",
          );
          archive.push(
            ...parse(doc.querySelector("#original"), a.pathname).map((i) => ({
              ...i,
              day: a.textContent.trim(),
            })),
          );
        } catch {
          failed++;
        }
        pending--;
        if (panel === "search" && modal.open) render();
      }
    }
    await Promise.all([worker(), worker(), worker()]);
  }
  function show(mode) {
    panel = mode;
    query.value = "";
    query.hidden = mode !== "search";
    modal.querySelector("h2").textContent = {
      search: "搜索晨读",
      archive: "晨读归档",
      saved: "我的收藏 · 本机",
    }[mode];
    if (mode === "search" && !started) {
      started = true;
      loadPast();
    }
    render();
    modal.showModal();
    if (!query.hidden) query.focus();
  }
  query.oninput = render;
  query.onkeydown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      modal.close();
    }
  };
  modal.querySelector("button").onclick = () => modal.close();
  document
    .querySelectorAll("[data-panel]")
    .forEach((b) => (b.onclick = () => show(b.dataset.panel)));
  document.addEventListener("keydown", (e) => {
    if (modal.open || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === "/") {
      e.preventDefault();
      show("search");
      return;
    }
    const rows = [...list.querySelectorAll("article:not([hidden])")];
    const idx = rows.indexOf(document.activeElement.closest("article"));
    if (e.key === "f" && idx >= 0) rows[idx].querySelector(".save").click();
    if (e.key === "j" || e.key === "k")
      jump(rows[Math.max(0, idx + (e.key === "j" ? 1 : -1))]?.id);
  });
  if (items.length) {
    const total = original
      .querySelector("blockquote")
      ?.textContent.match(/\d+/)?.[0];
    const mins = Math.max(
      1,
      Math.ceil(items.reduce((n, x) => n + x.body.join("").length, 0) / 400),
    );
    original.remove();
    $("#highlights").hidden = $("#digest").hidden = false;
    for (const [key, label] of [
      ["layers", total ? total + " 条采集" : ""],
      ["spark", items.length + " 条精选"],
      ["time", mins + " 分钟阅读"],
    ]) {
      if (label) {
        const stat = node("span", "");
        stat.innerHTML = icon(key) + label;
        $("#stats").append(stat);
      }
    }
    const ranked = [...items].sort((a, b) => b.score - a.score);
    featured(ranked[0], 0);
    const second =
      ranked.find((i) => i.category !== ranked[0].category) || ranked[1];
    if (second) featured(second, 1);
    items.forEach((item, i) => {
      list.append(story(item, i));
      const dot = button("dot", item.title, () => jump(item.id));
      const r = 12 + 32 * Math.sqrt(i / items.length),
        angle = i * 2.4 - 0.65;
      dot.style.left = 50 + r * Math.cos(angle) + "%";
      dot.style.top = 50 + r * Math.sin(angle) + "%";
      $("#radar").append(dot);
    });
    for (const key of ["", ...new Set(items.map((i) => i.category))]) {
      const label = key ? items.find((i) => i.category === key).label : "全部";
      const b = button("", label, () => {
        category = key;
        filter();
      });
      b.textContent = label;
      b.dataset.category = key;
      filterBar.append(b);
    }
    $("#sort").onclick = () => {
      byScore = !byScore;
      filter();
    };
    filter();
    if (location.hash) jump(location.hash.slice(1));
  }
  if (day)
    $("time").textContent =
      day.replaceAll("-", ".") +
      "  " +
      new Date(day + "T12:00:00").toLocaleDateString("zh-CN", {
        weekday: "short",
      });

  // A seeded night sky keeps the same ridgelines when the layout changes.
  function sky() {
    const canvas = $("#aurora"),
      c = canvas.getContext("2d");
    if (!c) return;
    const w = (canvas.width = Math.min(
        3200,
        Math.round(canvas.clientWidth * 2),
      )),
      h = (canvas.height = canvas.clientHeight * 2);
    let seed = 77;
    const rand = () =>
      (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
    const base = c.createLinearGradient(0, 0, 0, h);
    ["#050c21", "#171947", "#354184", "#151d40"].forEach((v, i) =>
      base.addColorStop(i / 3, v),
    );
    c.fillStyle = base;
    c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = "screen";
    for (let x = 0; x < w; x++) {
      const u = x / w,
        noise = 0.75 + 0.16 * Math.sin(u * 390) + rand() * 0.28;
      for (let layer = 0; layer < 2; layer++) {
        const t = layer ? u : 1 - u;
        const edge =
          h *
          (0.39 +
            0.15 * Math.sin(t * 9 + 1.8) +
            0.035 * Math.sin(t * 22) +
            0.025 * Math.cos(43 * t) +
            0.16 * Math.sin(t * 4));
        const rgb = layer ? "32,246,204" : "150,59,255";
        const power =
          (layer
            ? Math.exp(-(((u - 0.85) * 3.6) ** 2))
            : Math.exp(-(((u - 0.46) * 4.2) ** 2))) * noise;
        const top = edge - h * (0.36 + 0.24 * rand() + 0.12 * Math.sin(t * 88));
        const g = c.createLinearGradient(x, top, x, edge + h * 0.24);
        for (const [stop, a] of [
          [0, 0],
          [0.42, 0.13],
          [0.62, 0.32],
          [0.71, 0.47],
          [0.75, 0.24],
          [1, 0],
        ])
          g.addColorStop(stop, "rgba(" + rgb + "," + a * power + ")");
        c.fillStyle = g;
        c.fillRect(x, 0, 1, h);
      }
    }
    for (let i = 0; i < w * 0.43; i++) {
      const x = rand() * w,
        y = rand() * h * 0.85,
        r = rand() ** 4 * 1.8 + 0.4;
      c.fillStyle = "rgba(216,248,255," + (0.22 + rand() * 0.68) + ")";
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.fill();
      if (i % 39 === 0) {
        c.fillRect(x - 6, y, 12, 0.9);
        c.fillRect(x, y - 6, 0.9, 12);
      }
    }
    c.globalCompositeOperation = "source-over";
    for (let i = 0; i < 4; i++) {
      c.fillStyle = ["#1b2450aa", "#151d40cc", "#101932", "#090f20"][i];
      c.beginPath();
      c.moveTo(0, h);
      let rough = 0;
      for (let x = 0; x <= w; x++) {
        const u = x / w;
        rough = rough * 0.987 + (rand() - 0.5) * 3;
        c.lineTo(
          x,
          h *
            (0.72 +
              0.067 * i +
              0.074 * Math.sin(13 * u + 2 * i) +
              0.034 * Math.sin(39 * u + i) +
              0.014 * Math.cos(106 * u + i)) +
            rough,
        );
      }
      c.lineTo(w, h);
      c.fill();
    }
  }
  function sculpture(canvas, index) {
    const c = canvas.getContext("2d");
    if (!c) return;
    canvas.width = canvas.height = 440;
    c.translate(220, 220);
    c.globalCompositeOperation = "lighter";
    const glow = c.createRadialGradient(0, 0, 10, 0, 0, 210);
    glow.addColorStop(0, index ? "#11cbb33b" : "#8038ff45");
    glow.addColorStop(1, "transparent");
    c.fillStyle = glow;
    c.fillRect(-220, -220, 440, 440);
    c.rotate(index ? -0.1 : -0.38);
    for (let i = 0; i < 90; i++) {
      const t = (i / 90) * Math.PI * 2;
      c.strokeStyle = index ? "rgba(48,226,205,.42)" : "rgba(146,99,255,.45)";
      c.lineWidth = 1.25;
      c.beginPath();
      if (index) {
        const y = (i - 45) * 2.38,
          a = 125 + 10 * Math.cos(t * 3);
        c.strokeStyle = i % 30 < 3 ? "#75fff5bb" : "#17aca63b";
        c.moveTo(-a, y);
        c.lineTo(0, y - 66);
        c.lineTo(a, y);
        c.lineTo(0, y + 66);
        c.closePath();
      } else {
        const radius = 100 + 22 * Math.cos(t * 3);
        c.ellipse(
          radius * Math.cos(t),
          radius * 0.76 * Math.sin(t),
          48 + 24 * Math.sin(t * 3),
          67,
          t + 0.48,
          0,
          2 * Math.PI,
        );
      }
      c.stroke();
    }
  }
  sky();
  let resize;
  window.addEventListener("resize", () => {
    clearTimeout(resize);
    resize = setTimeout(sky, 180);
  });
})();
