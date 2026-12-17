/* GolfTripOS app loader (Dec 16, 2026).
   1. Auto-update: when the app comes back on screen (home-screen apps stay open in the
      background), it checks for a newer version and reloads itself if there is one, unless
      someone is typing. Checks at most once a minute, and never reloads twice for the same
      version.
   2. The Lanche preview is on for the founders (Justin Morrison, Chris Janson) without the
      link; ?preview=off turns it off on that phone, ?preview=lanche turns it back on.
   3. Itinerary items that say "No golf" (or "non-golf" / "without golf") are not read as a
      golf course.
   4. Safe links only (Security 4): a stored link is only shown as a link if it starts with
      https:// or http:// (or tel:, sms:, mailto: and the app's own blob:/image downloads).
      Anything else, such as javascript: or data:, is shown as plain text and can't be tapped.
   Runs /app-loader.72db0fbf81.js (all earlier edits and The Lanche preview) with these added;
   if that can't be done it runs it as is. */
(function(){
  // ----- 4. Safe links only -----
  try{
    var clean = function(s){ var o = ""; for(var i = 0; i < s.length; i++){ var c = s.charCodeAt(i); if(c <= 32 || (c >= 127 && c <= 159) || (c >= 0x200b && c <= 0x200f) || c === 0x2028 || c === 0x2029 || c === 0xfeff) continue; o += s.charAt(i); } return o; };
    var SCHEME = /^([a-z][a-z0-9+.\-]*):/i;
    var OK = { "https": 1, "http": 1, "tel": 1, "sms": 1, "mailto": 1, "blob": 1 };
    var safeUrl = function(u, el){
      if(u === null || u === undefined) return true;
      var s = clean(String(u));
      if(s === "" || /^javascript:void\(0\);?$/i.test(s)) return true;   // the app's own tiles and cards
      var m = SCHEME.exec(s);
      if(!m) return true;                                                  // a link inside the app
      if(OK[m[1].toLowerCase()]) return true;
      if(el && el.hasAttribute && el.hasAttribute("download") && /^data:image\/(png|jpe?g|gif|webp);/i.test(s)) return true;
      return false;
    };
    window.__gtSafeUrl = function(u){ return safeUrl(u) ? u : ""; };
    var neuter = function(a){
      if(!a || !a.getAttribute || !/^(A|AREA)$/i.test(a.tagName || "")) return;
      var h = a.getAttribute("href");
      if(h === null || safeUrl(h, a)) return;
      a.removeAttribute("href"); a.removeAttribute("target"); a.removeAttribute("download");
      a.setAttribute("data-blocked-link", "1"); a.setAttribute("title", "Link removed: it wasn't a safe https:// link");
      a.style.cursor = "default"; a.style.textDecoration = "none";
    };
    var scan = function(root){
      if(!root || root.nodeType !== 1) return;
      if(root.matches && root.matches("a[href],area[href]")) neuter(root);
      if(root.querySelectorAll){ var l = root.querySelectorAll("a[href],area[href]"); for(var i = 0; i < l.length; i++) neuter(l[i]); }
    };
    new MutationObserver(function(muts){
      for(var i = 0; i < muts.length; i++){
        var mu = muts[i];
        if(mu.type === "attributes") neuter(mu.target);
        else for(var j = 0; j < mu.addedNodes.length; j++) scan(mu.addedNodes[j]);
      }
    }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["href"] });
    document.addEventListener("click", function(e){
      var a = e.target && e.target.closest ? e.target.closest("a[href],area[href]") : null;
      if(a && !safeUrl(a.getAttribute("href"), a)){ e.preventDefault(); e.stopImmediatePropagation(); neuter(a); }
    }, true);
    var wopen = window.open;
    window.open = function(u){ if(!safeUrl(u)) return null; return wopen.apply(window, arguments); };
  }catch(e){}
})();
(function(){
  // ----- 1. Auto-update -----
  var ME = "";
  try{ ME = ((document.currentScript && document.currentScript.src) || "").split("/").pop().split("?")[0]; }catch(e){}
  var lastCheck = 0;
  function typing(){
    var a = document.activeElement;
    return !!a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable);
  }
  function checkUpdate(){
    if(!ME || document.visibilityState !== "visible") return;
    var now = Date.now(); if(now - lastCheck < 60000) return; lastCheck = now;
    fetch("/?v=" + now, {cache: "no-store"}).then(function(r){ return r.ok ? r.text() : ""; }).then(function(h){
      var m = /\/(app-loader\.[0-9a-f]{10}\.js)/.exec(h || "");
      if(!m || m[1] === ME || typing()) return;
      try{ if(sessionStorage.getItem("gt_updated_to") === m[1]) return; sessionStorage.setItem("gt_updated_to", m[1]); }catch(e){ return; }
      location.reload();
    }).catch(function(){});
  }
  document.addEventListener("visibilitychange", function(){ if(document.visibilityState === "visible") checkUpdate(); });
  window.addEventListener("pageshow", function(e){ if(e && e.persisted) checkUpdate(); });
  window.addEventListener("focus", checkUpdate);
  // ----- 2. Founders see The Lanche preview -----
  try{
    var FOUNDERS = ["af5b2392-b3e9-4197-a6aa-975516df1687", "d41b46ea-9105-4ebc-ae29-c6e8d9a08124", "d190fe81-eaa8-4f0c-8d0a-867a62f5e492", "dc1031e1-d843-4488-8628-8e6a32112b9e", "u_e40tddm1gw9", "guest_yqc8zpjouqu", "guest_v6operwsgld", "guest_fw5kvq623oe"];
    var q = new URLSearchParams(location.search).get("preview");
    if(q === "off") localStorage.setItem("lanche_optout", "1");
    if(q === "lanche") localStorage.removeItem("lanche_optout");
    var pr = JSON.parse(localStorage.getItem("golftripos_profile") || "null") || {};
    var nm = String(pr.name || "").trim().toLowerCase();
    if(!localStorage.getItem("lanche_optout") && (FOUNDERS.indexOf(pr.uid) !== -1 || nm === "justin morrison" || nm === "chris janson")){
      localStorage.setItem("lanche_name", "1");
    }
  }catch(e){}
  // ----- 3. "No golf" items are not courses -----
  window.__gtFix = function(code){
    var OLD = "return COURSE_WORDS.test(t) && !/\\b(dinner|lunch|breakfast|bar|grill|airbnb|hotel|resort stay|rentals?)\\b/i.test(t);";
    var NEW = "return COURSE_WORDS.test(t) && !/\\b(no|non|without)[\\s-]+golf\\b/i.test(t) && !/\\b(dinner|lunch|breakfast|bar|grill|airbnb|hotel|resort stay|rentals?)\\b/i.test(t);";
    try{
      if(code.split(OLD).length === 2){ code = code.split(OLD).join(NEW); window.__gtNoGolfFix = true; }
      else { window.__gtNoGolfFix = false; console.warn("GolfTripOS no-golf fix: anchor not found"); }
    }catch(e){}
    return code;
  };
  var SRC = "/app-loader.72db0fbf81.js";
  var A = "t = t.replace(HOOK, HOOK + \" code = window.__lancheName(code);\");";
  var B = "if(name){\n        if(t.split(HOOK).length !== 2)";
  function plain(){ var s = document.createElement("script"); s.src = SRC; document.body.appendChild(s); }
  try{
    fetch(SRC).then(function(r){ if(!r.ok) throw new Error("fetch " + r.status); return r.text(); }).then(function(t){
      if(t.split(A).length !== 2 || t.split(B).length !== 2) throw new Error("hook not found");
      t = t.split(B).join("if(true){\n        if(t.split(HOOK).length !== 2)");
      t = t.split(A).join("t = t.replace(HOOK, HOOK + \" code = window.__gtFix(code);\" + (name ? \" code = window.__lancheName(code);\" : \"\"));");
      var s = document.createElement("script"); s.text = t + "\n//# sourceURL=app-loader.dec16.js"; document.body.appendChild(s);
    }).catch(function(e){ try{ console.warn("GolfTripOS dec16 loader off:", e && e.message); }catch(x){} plain(); });
  }catch(e){ plain(); }
})();
