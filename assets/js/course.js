/* Two Neurologies: notes, "sounds like" answers, notebooks, and My map.
   Everything is stored in this browser only (keys start with tn-). */
{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const el = (tag, text, cls) => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
  const list = (items) => { const u = el("ul"); items.forEach((t) => u.append(el("li", t))); return u; };
  const SAVED = "Saved in this browser.", NOSAVE = "This browser isn’t allowing saved answers. Copy anything you want to keep.";
  const confirmClick = (b, ask, fn) => {
    const label = b.textContent; let armed = false;
    b.addEventListener("click", () => { if (!armed) { armed = true; b.textContent = ask; return; } armed = false; b.textContent = label; fn(); });
    b.addEventListener("blur", () => { armed = false; b.textContent = label; });
  };
  const debounce = (fn) => { let t; return () => { clearTimeout(t); t = setTimeout(fn, 400); }; };

  /* notes that save as you type (Pause and notice) */
  $$("[data-autosave]").forEach((t) => {
    const k = t.dataset.autosave, f = t.dataset.field, st = $("[data-autosave-status]");
    t.value = get(k, {})[f] || "";
    const save = debounce(() => { const n = get(k, {}); n[f] = t.value; st.textContent = set(k, n) ? SAVED : NOSAVE; });
    t.addEventListener("input", save);
  });

  /* copy a "Talk about it" question */
  $$("[data-copy]").forEach((b) => {
    b.hidden = false;
    const box = b.closest("section"), st = $("[data-copy-status]", box);
    b.addEventListener("click", async () => {
      const t = $("[data-copy-src]", box).textContent.trim() + "\n\n(From Two Neurologies, a course for autistic and allistic partners.)";
      try { await navigator.clipboard.writeText(t); st.textContent = "Copied. Paste it into a text or a note."; } catch (e) { st.textContent = "Copying isn’t available here. You can select the question instead."; }
    });
  });

  /* print button (safety plan) */
  $$("[data-print]").forEach((b) => { b.hidden = false; b.addEventListener("click", () => window.print()); });

  /* notebooks inside lessons (see LOGS in build.py) */
  const logLine = (x) => Object.keys(x).sort().map((f) => x[f]).filter(Boolean).join(". ");
  $$("[data-log]").forEach((box) => {
    const k = box.dataset.log, key = "tn-log-" + k, form = $("form", box), ul = $("[data-log-list]", box), st = $("[data-log-status]", box);
    const paint = () => {
      ul.innerHTML = "";
      const all = get(key, []); $("[data-log-saved]", box).hidden = !all.length;
      all.forEach((x, i) => {
        const li = el("li"), b = el("button", "Remove", "linkish"); b.type = "button"; b.setAttribute("aria-label", "Remove " + x.a);
        b.addEventListener("click", () => { const l = get(key, []); l.splice(i, 1); set(key, l); paint(); st.textContent = "Removed."; $("input", form).focus(); });
        li.append(el("span", logLine(x, k)), b); ul.append(li);
      });
    };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const x = {}; $$("input", form).forEach((i) => { x[i.dataset.f] = i.value.trim(); });
      const first = $("input", form);
      if (!x.a) { st.textContent = "Fill in the first box, then add it."; first.focus(); return; }
      const l = get(key, []); l.push(x);
      if (!set(key, l)) { st.textContent = NOSAVE; return; }
      form.reset(); paint(); st.textContent = "Added. It’s also on My map."; first.focus();
    });
    paint();
  });

  /* What sounds like you? */
  $$("[data-sounds]").forEach((root) => {
    const key = "tn-sounds-" + root.dataset.sounds, out = $("[data-sounds-out]", root), st = $("[data-sounds-status]", root);
    const empty = out.innerHTML;
    let a = get(key, {});
    const paint = () => {
      const by = {};
      $$("input:checked", root).forEach((r) => { if (r.dataset.head) (by[r.dataset.head] = by[r.dataset.head] || []).push(r.dataset.text); });
      out.innerHTML = Object.keys(by).length ? "" : empty;
      Object.keys(by).forEach((h) => out.append(el("h3", h), list(by[h])));
    };
    $$("input", root).forEach((r) => {
      if (a[r.name] && a[r.name].v === r.value) r.checked = true;
      r.addEventListener("change", () => { a[r.name] = { v: r.value, t: r.dataset.text, h: r.dataset.head }; st.textContent = set(key, a) ? "" : NOSAVE; paint(); });
    });
    confirmClick($("[data-sounds-clear]", root), "Click again to clear", () => { a = {}; set(key, a); $$("input", root).forEach((r) => (r.checked = false)); paint(); st.textContent = "Answers cleared."; });
    paint();
  });

  /* My map */
  const mm = $("[data-mymap]");
  if (mm) {
    const out = $("[data-mymap-out]", mm), tools = $("[data-mymap-tools]", mm), st = $("[data-mymap-status]", mm), empty = out.innerHTML;
    const sections = () => {
      const s = [], map = get("tn-map", {});
      (window.TN_LOGS || []).forEach(([k, h, href]) => {
        const e = get("tn-log-" + k, []); if (e.length) s.push({ h, href, items: e.map((x) => logLine(x, k)) });
      });
      Object.keys(window.BA_MODS || {}).forEach((m) => {
        const by = {};
        Object.values(get("tn-sounds-" + m, {})).forEach((x) => { const h = x.h; if (h) (by[h] = by[h] || []).push(x.t); });
        Object.keys(by).forEach((h) => s.push({ h: `Module ${+m}: ${h}`, href: `modules/${m}/practice.html`, items: by[h] }));
      });
      return s;
    };
    const paint = () => {
      const s = sections(); tools.hidden = !s.length; out.innerHTML = s.length ? "" : empty;
      s.forEach((x) => {
        const c = el("section", "", "card map-card"), h = el("h2"), a = el("a", x.h); a.href = x.href; h.append(a); c.append(h);
        if (x.items.length) c.append(list(x.items));
        if (x.note) c.append(el("h3", "In my own words"), el("p", x.note));
        out.append(c);
      });
    };
    $("[data-mymap-copy]", mm).addEventListener("click", async () => {
      const t = "My map (from Two Neurologies)\n\n" + sections().map((x) => x.h + "\n" + x.items.map((i) => "- " + i).join("\n") + (x.note ? "\nIn my own words: " + x.note : "")).join("\n\n");
      try { await navigator.clipboard.writeText(t); st.textContent = "Copied. Paste it wherever you like."; } catch (e) { st.textContent = "Copying isn’t available here. You can select the text on this page instead."; }
    });
    confirmClick($("[data-mymap-clear]", mm), "Click again to clear", () => {
      try { Object.keys(localStorage).filter((k) => k.startsWith("tn-sounds-") || (k.startsWith("tn-log-"))).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignore */ }
      paint(); out.tabIndex = -1; out.focus();
    });
    paint();
  }
}
