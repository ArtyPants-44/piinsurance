/**
 * Occupation finder.
 *
 * Works on the server-rendered options in Finder.astro: it filters, ranks,
 * highlights and regroups those nodes, and never builds markup itself, so
 * the no-JS list and the enhanced one are the same links.
 *
 * Matching, per word typed (every word must match something):
 *   100  label starts with it          "arch"     -> Architects
 *    80  a word in the label starts     "survey"   -> Quantity surveyors
 *    70  a search term equals it        "qs"       -> Quantity surveyors
 *    60  a search term starts with it   "physi"    -> Allied health
 *    40  label contains it              "tect"     -> Architects
 *    30  a search term contains it
 *    20  the category name starts with  "finance"  -> all three finance
 * Words of one or two letters only count at the start of a word, so "it"
 * finds IT consultants without dragging in "Recruitment".
 * A query that is the start of the whole label gets +50, so "real est"
 * puts Real estate agents above Buyers agents.
 * Ties go to the nine most-asked, then to the page's own order.
 */

const norm = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const words = (s) => (s ? s.split(" ") : []);
const escapeHtml = (s) =>
  s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function scoreWord(item, w) {
  const short = w.length <= 2;
  if (item.labelN.startsWith(w)) return 100;
  if (item.labelWords.some((x) => x.startsWith(w))) return 80;
  if (item.terms.some((t) => t === w)) return 70;
  if (item.terms.some((t) => t.startsWith(w) || words(t).some((x) => x.startsWith(w)))) return 60;
  if (short) return 0;
  if (item.labelN.includes(w)) return 40;
  if (item.terms.some((t) => t.includes(w))) return 30;
  if (item.catWords.some((x) => x.startsWith(w))) return 20;
  return 0;
}

/* Wrap each typed word's first match in the label with <mark>. Word starts
   first; inside a word only for longer words, matching the scoring. */
function highlight(label, qWords) {
  const ranges = [];
  for (const w of qWords) {
    const src = escapeRe(w);
    let m = new RegExp(`\\b${src}`, "i").exec(label);
    if (!m && w.length > 2) m = new RegExp(src, "i").exec(label);
    if (m) ranges.push([m.index, m.index + m[0].length]);
  }
  if (!ranges.length) return null;
  ranges.sort((a, b) => a[0] - b[0]);
  const merged = [ranges[0]];
  for (const r of ranges.slice(1)) {
    const last = merged[merged.length - 1];
    if (r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
    else merged.push(r);
  }
  let out = "", at = 0;
  for (const [a, b] of merged) {
    out += escapeHtml(label.slice(at, a)) + "<mark>" + escapeHtml(label.slice(a, b)) + "</mark>";
    at = b;
  }
  return out + escapeHtml(label.slice(at));
}

export function initFinder() {
  const root = document.querySelector("[data-finder]");
  if (!root) return;

  const input = root.querySelector("[data-finder-input]");
  const listbox = root.querySelector("[data-finder-results]");
  const empty = root.querySelector("[data-finder-empty]");
  const echo = root.querySelector("[data-finder-echo]");
  const foot = root.querySelector("[data-finder-foot]");
  const browseBtn = root.querySelector("[data-finder-browse]");
  const pageLink = root.querySelector("[data-finder-page]");
  const clearBtn = root.querySelector("[data-finder-clear]");
  const allLink = root.querySelector("[data-finder-all]");
  const live = root.querySelector("[data-finder-live]");
  const panel = root.querySelector("[data-finder-panel]");
  const field = root.querySelector(".finder__field");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const narrowTouch = window.matchMedia("(max-width: 720px) and (pointer: coarse)");

  const groupEls = [...listbox.querySelectorAll("[data-group]")];
  const groups = new Map(groupEls.map((g) => [g.dataset.group, g]));
  const popularGroup = groups.get("popular");
  const categoryOrder = groupEls.map((g) => g.dataset.group).filter((id) => id !== "popular");

  const items = [...listbox.querySelectorAll("[data-finder-option]")].map((el, order) => {
    const label = el.dataset.label;
    const labelN = norm(label);
    const catN = norm(el.dataset.categoryLabel);
    return {
      el,
      order,
      label,
      labelN,
      labelWords: words(labelN),
      cat: el.dataset.category,
      catWords: words(catN),
      terms: el.dataset.terms.split("|").map(norm).filter(Boolean),
      popular: el.dataset.popular !== undefined ? Number(el.dataset.popular) : -1,
      labelEl: el.querySelector("[data-option-label]"),
    };
  });
  const total = items.length;

  let mode = "popular"; // popular | search | browse
  let visible = [];
  let active = -1;
  let open = false;
  let liveTimer = null;

  const announce = (msg) => {
    clearTimeout(liveTimer);
    liveTimer = setTimeout(() => { live.textContent = msg; }, 350);
  };

  /* Put each group's items in the given order; everything not shown is
     hidden and parked back in its own category. */
  function place(layout) {
    // layout: [{ group, items: [...] }]  in display order
    const shown = new Set();
    for (const g of groupEls) g.hidden = true;
    for (const { group, list } of layout) {
      const gEl = groups.get(group);
      gEl.hidden = list.length === 0;
      listbox.appendChild(gEl); // group order
      for (const it of list) {
        it.el.hidden = false;
        gEl.appendChild(it.el);
        shown.add(it);
      }
      const count = gEl.querySelector("[data-group-count]");
      if (count) count.textContent = String(list.length);
    }
    for (const it of items) {
      if (!shown.has(it)) {
        it.el.hidden = true;
        groups.get(it.cat).appendChild(it.el);
      }
    }
    visible = layout.flatMap((l) => l.list);
  }

  function render() {
    const raw = input.value;
    const q = norm(raw);
    if (q) mode = "search";
    else if (mode === "search") mode = "popular";

    root.classList.toggle("has-query", raw.length > 0);
    for (const it of items) it.labelEl.textContent = it.label;

    if (mode === "popular") {
      const list = items.filter((i) => i.popular >= 0).sort((a, b) => a.popular - b.popular);
      place([{ group: "popular", list }]);
      empty.hidden = true;
      foot.hidden = false;
      browseBtn.hidden = false;
      pageLink.hidden = true;
      active = -1;
      announce(`Showing the ${list.length} most-asked occupations. Type to search all ${total}.`);
    } else if (mode === "browse") {
      place(categoryOrder.map((id) => ({ group: id, list: items.filter((i) => i.cat === id) })));
      empty.hidden = true;
      foot.hidden = false;
      browseBtn.hidden = true;
      pageLink.hidden = false;
      active = -1;
      announce(`Showing all ${total} occupations by category.`);
    } else {
      const qWords = words(q);
      const scored = [];
      for (const it of items) {
        let sum = 0, ok = true;
        for (const w of qWords) {
          const s = scoreWord(it, w);
          if (!s) { ok = false; break; }
          sum += s;
        }
        if (!ok) continue;
        if (it.labelN.startsWith(q)) sum += 50;
        scored.push({ it, sum });
      }
      scored.sort((a, b) =>
        b.sum - a.sum ||
        (b.it.popular >= 0) - (a.it.popular >= 0) ||
        a.it.order - b.it.order
      );

      // Best-matching category first, the rest in page order
      const best = new Map();
      for (const { it, sum } of scored) if (!best.has(it.cat)) best.set(it.cat, sum);
      const cats = [...best.keys()].sort(
        (a, b) => best.get(b) - best.get(a) || categoryOrder.indexOf(a) - categoryOrder.indexOf(b)
      );
      place(cats.map((id) => ({ group: id, list: scored.filter((s) => s.it.cat === id).map((s) => s.it) })));

      for (const it of visible) {
        const html = highlight(it.label, qWords);
        if (html) it.labelEl.innerHTML = html;
      }

      const n = visible.length;
      empty.hidden = n > 0;
      echo.textContent = raw.trim();
      foot.hidden = n === 0;
      browseBtn.hidden = false;
      pageLink.hidden = true;
      // First result is pre-selected so Enter goes straight to the best match
      active = n ? 0 : -1;
      announce(n ? `${n} occupation${n === 1 ? "" : "s"} match. Use the arrow keys to choose.` : "No occupations match.");
    }

    listbox.scrollTop = 0;
    paintActive(false);
  }

  function paintActive(scroll = true) {
    items.forEach((it) => {
      it.el.classList.remove("is-active");
      it.el.setAttribute("aria-selected", "false");
    });
    const it = visible[active];
    if (it && open) {
      it.el.classList.add("is-active");
      it.el.setAttribute("aria-selected", "true");
      input.setAttribute("aria-activedescendant", it.el.id);
      if (scroll) scrollList(it.el);
    } else {
      input.removeAttribute("aria-activedescendant");
    }
  }

  /* Keep the active option in view by scrolling the list only.
     scrollIntoView would also scroll the window and jump the page. */
  function scrollList(el) {
    const r = el.getBoundingClientRect();
    const box = listbox.getBoundingClientRect();
    const label = el.parentElement.querySelector(".finder__group-label");
    const top = box.top + (label ? label.offsetHeight : 0);
    if (r.top < top) listbox.scrollTop -= top - r.top + 4;
    else if (r.bottom > box.bottom) listbox.scrollTop += r.bottom - box.bottom + 8;
  }

  /* Size the panel to the room under the field so it never runs past the
     fold. Focus and typing ask for a modest panel and move the page by
     at most the shortfall; "See all" is an explicit ask to browse, so it
     makes room for the full height. On phones liftField has already
     moved the page, so the panel just takes what's left. */
  const MIN_PANEL = 300, MAX_PANEL = 470;
  function fitPanel() {
    const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    const below = vh - field.getBoundingClientRect().bottom - 10 - 16;
    const want = mode === "browse" ? MAX_PANEL : MIN_PANEL;
    const short = want - below;
    if (short > 0 && !narrowTouch.matches) {
      window.scrollBy({ top: short, behavior: reduceMotion ? "auto" : "smooth" });
      panel.style.maxHeight = want + "px";
    } else {
      panel.style.maxHeight = Math.max(Math.min(MIN_PANEL, below), Math.min(MAX_PANEL, below)) + "px";
    }
  }

  function setOpen(next) {
    if (open === next) return;
    open = next;
    root.classList.toggle("is-open", open);
    input.setAttribute("aria-expanded", String(open));
    if (!open) {
      if (mode === "browse") mode = "popular";
      active = input.value.trim() ? active : -1;
      input.removeAttribute("aria-activedescendant");
    }
  }

  function show(nextMode) {
    if (nextMode) mode = nextMode;
    const wasOpen = open;
    setOpen(true);
    render();
    if (!wasOpen || nextMode) fitPanel();
  }

  /* On a phone the keyboard covers half the screen, so lift the field to
     the top of the viewport and let the results use the rest. */
  function liftField() {
    if (!narrowTouch.matches) return;
    const top = input.getBoundingClientRect().top;
    if (top > 120) {
      window.scrollTo({ top: window.scrollY + top - 96, behavior: reduceMotion ? "auto" : "smooth" });
    }
    setTimeout(fitPanel, 450);
  }

  // ---- Events ----
  input.addEventListener("focus", () => { show(); setTimeout(liftField, 250); });
  input.addEventListener("click", () => { if (!open) show(); });
  input.addEventListener("input", () => show());

  input.addEventListener("keydown", (e) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) { show(); return; }
        if (visible.length) { active = (active + 1) % visible.length; paintActive(); }
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) { show(); return; }
        if (visible.length) { active = active <= 0 ? visible.length - 1 : active - 1; paintActive(); }
        break;
      case "Enter": {
        const it = open ? visible[active] : null;
        if (it) { e.preventDefault(); window.location.href = it.el.href; }
        break;
      }
      case "Escape":
        if (open) { e.preventDefault(); setOpen(false); }
        else if (input.value) { e.preventDefault(); input.value = ""; render(); }
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  });

  listbox.addEventListener("pointermove", (e) => {
    const el = e.target.closest("[data-finder-option]");
    if (!el) return;
    const i = visible.findIndex((it) => it.el === el);
    if (i !== -1 && i !== active) { active = i; paintActive(false); }
  });

  // Keep focus in the field when choosing with the mouse inside the panel
  root.querySelector("[data-finder-panel]").addEventListener("mousedown", (e) => {
    if (!e.target.closest("a")) e.preventDefault();
  });

  clearBtn.addEventListener("click", () => {
    input.value = "";
    mode = "popular";
    input.focus();
    show();
  });

  browseBtn.addEventListener("click", () => {
    input.value = "";
    show("browse");
    if (!narrowTouch.matches) input.focus();
  });

  // "See all occupations" opens the full list in place; without JS it is
  // a normal link to the occupations page.
  allLink.addEventListener("click", (e) => {
    e.preventDefault();
    input.value = "";
    show("browse");
    if (!narrowTouch.matches) input.focus({ preventScroll: true });
    else liftField();
  });

  document.addEventListener("pointerdown", (e) => {
    if (open && !root.contains(e.target)) setOpen(false);
  });
  root.addEventListener("focusout", (e) => {
    if (open && e.relatedTarget && !root.contains(e.relatedTarget)) setOpen(false);
  });

  const refit = () => { if (open) fitPanel(); };
  window.addEventListener("resize", refit);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", refit);

  render();
}
