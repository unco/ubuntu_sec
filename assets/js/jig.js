/* Jig: prototype controls in a right-hand drawer, shared by the three demo pages.
   Settings live in localStorage (usec.jig) and are announced with a "jig:change"
   event so page scripts (status.js) can re-render. */
(function () {
  var KEY = "usec.jig", OPEN = "usec.jigOpen";
  var DEFAULTS = { cand: "amber", channels: false, state: "mixed", time: "gmt" };
  var TIMES = [["gmt", "GMT"], ["relative", "Relative (e.g. 1 hour ago)"], ["mixed", "Mixed (relative, with GMT below)"], ["off", "Off"]];
  var CAND_ICONS = {
    amber: '<circle cx="10" cy="10" r="10" fill="#F99B11"/><circle cx="10" cy="10" r="5.2" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M10 7.2V10l1.9 1.3" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
    blue: '<circle cx="10" cy="10" r="10" fill="#24598F"/><circle cx="10" cy="10" r="5.2" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M10 7.2V10l1.9 1.3" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
    green: '<circle cx="10" cy="10" r="10" fill="#0E8420"/><path d="M5.5 10.3l3 3 6-6.3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  var onStatusPage = !!document.getElementById("rows");

  function load() {
    var s = {};
    try { s = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { s = {}; }
    var q = new URLSearchParams(location.search);
    if (q.has("cand")) s.cand = q.get("cand");
    if (q.has("channels")) s.channels = q.get("channels") === "1";
    if (q.has("state")) s.state = q.get("state");
    if (q.has("time")) s.time = q.get("time");
    var out = {};
    Object.keys(DEFAULTS).forEach(function (k) { out[k] = k in s ? s[k] : DEFAULTS[k]; });
    if (!CAND_ICONS[out.cand]) out.cand = "amber";
    if (["mixed", "vulnerable", "fixed"].indexOf(out.state) < 0) out.state = "mixed";
    if (!TIMES.some(function (t) { return t[0] === out.time; })) out.time = "gmt";
    return out;
  }
  var jig = load();
  window.JIG = jig;

  function save() { try { localStorage.setItem(KEY, JSON.stringify(jig)); } catch (e) { /* private mode */ } }

  function applyCand() {
    document.body.setAttribute("data-cand", jig.cand);
    document.querySelectorAll("symbol#i-cand").forEach(function (s) { s.innerHTML = CAND_ICONS[jig.cand]; });
  }

  function radio(name, val, label, hint) {
    return '<label class="jg-check"><input type="radio" name="jg-' + name + '" data-jig="' + name + '" value="' + val + '"' + (String(jig[name]) === String(val) ? " checked" : "") + '><span>' + label + (hint ? "<small>" + hint + "</small>" : "") + "</span></label>";
  }

  function render() {
    var el = document.getElementById("jig");
    el.innerHTML =
      '<div class="jg-head"><h2 class="jg-title">Jig</h2><button type="button" class="jg-close" data-jig-act="close" aria-label="Close jig">✕</button></div>' +
      '<p class="jg-now">Prototype controls. Settings apply to all three pages and are remembered in this browser.</p>' +
      '<section class="jg-sec"><h3>Candidate fix colour</h3>' +
        radio("cand", "amber", "Amber", "Light amber background and amber clock (current)") +
        radio("cand", "blue", "Information blue", "Light blue background and blue clock") +
        radio("cand", "green", "Green", "Uses the green fixed icon") +
      "</section>" +
      '<section class="jg-sec"><h3>Status table</h3>' +
        (onStatusPage ? "" : '<p class="jg-hint">These apply to the <a href="index.html#status">CVE page</a> status table.</p>') +
        '<label class="jg-check"><input type="checkbox" data-jig="channels"' + (jig.channels ? " checked" : "") + '><span>Show channels<small>Adds a Channel column (Edge, Proposed, Updates, Security) and a channel filter</small></span></label>' +
        '<label class="jg-field"><span>State</span><select data-jig="state">' +
          [["mixed", "Mixed"], ["vulnerable", "Highly vulnerable"], ["fixed", "Highly fixed"]].map(function (o) {
            return '<option value="' + o[0] + '"' + (jig.state === o[0] ? " selected" : "") + ">" + o[1] + "</option>";
          }).join("") +
        "</select></label>" +
        '<p class="jg-hint">Mixed is the current data. Highly vulnerable is early in the window (most releases still waiting). Highly fixed is late (candidates released).</p>' +
        '<label class="jg-field"><span>Time fixed</span><select data-jig="time">' +
          TIMES.map(function (o) {
            return '<option value="' + o[0] + '"' + (jig.time === o[0] ? " selected" : "") + ">" + o[1] + "</option>";
          }).join("") +
        "</select></label>" +
        '<p class="jg-hint">Adds a Time fixed column: when the fix (or candidate fix) was published. Times are illustrative.</p>' +
      "</section>" +
      '<div class="jg-foot"><button type="button" class="jg-reset" data-jig-act="reset">Reset to defaults</button></div>';
  }

  function changed() {
    save(); applyCand();
    document.dispatchEvent(new CustomEvent("jig:change", { detail: jig }));
  }

  function setOpen(open) {
    try { localStorage.setItem(OPEN, open ? "1" : ""); } catch (e) { /* private mode */ }
    document.body.classList.toggle("jig-open", open);
    var el = document.getElementById("jig");
    el.inert = !open;
    document.getElementById("jig-tab").setAttribute("aria-expanded", String(open));
  }

  // Markup
  var tab = document.createElement("button");
  tab.type = "button"; tab.className = "jg-tab"; tab.id = "jig-tab"; tab.textContent = "Jig";
  tab.setAttribute("aria-controls", "jig"); tab.setAttribute("aria-expanded", "false");
  var aside = document.createElement("aside");
  aside.className = "jg-drawer"; aside.id = "jig"; aside.setAttribute("aria-label", "Prototype controls"); aside.inert = true;
  document.body.appendChild(tab); document.body.appendChild(aside);
  render(); applyCand();

  tab.addEventListener("click", function () { setOpen(!document.body.classList.contains("jig-open")); });
  aside.addEventListener("change", function (e) {
    var k = e.target.getAttribute("data-jig"); if (!k) return;
    jig[k] = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    changed();
  });
  aside.addEventListener("click", function (e) {
    var b = e.target.closest("[data-jig-act]"); if (!b) return;
    var a = b.getAttribute("data-jig-act");
    if (a === "close") { setOpen(false); tab.focus(); }
    if (a === "reset") { Object.keys(DEFAULTS).forEach(function (k) { jig[k] = DEFAULTS[k]; }); render(); changed(); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.body.classList.contains("jig-open") && aside.contains(document.activeElement)) { setOpen(false); tab.focus(); }
  });
  setOpen((function () { try { return !!localStorage.getItem(OPEN); } catch (e) { return false; } })());
})();
