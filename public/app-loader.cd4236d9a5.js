/* GolfTripOS app loader (Dec 16, 2026): itinerary items that say "No golf" (or "non-golf" /
   "without golf") are no longer mistaken for a golf course, so that day counts as a no-golf
   day, like an empty one. Applied for everyone. Runs /app-loader.72db0fbf81.js (all earlier
   edits and The Lanche preview) with this fix added; if that can't be done it runs it as is. */
(function(){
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
      t = t.split(A).join("t = t.replace(HOOK, HOOK + \" code = window.__lancheName(code);\");").split(B).join("if(true){\n        if(t.split(HOOK).length !== 2)");
      t = t.split("t = t.replace(HOOK, HOOK + \" code = window.__lancheName(code);\");").join("t = t.replace(HOOK, HOOK + \" code = window.__gtFix(code);\" + (name ? \" code = window.__lancheName(code);\" : \"\"));");
      var s = document.createElement("script"); s.text = t + "\n//# sourceURL=app-loader.nogolf.js"; document.body.appendChild(s);
    }).catch(function(e){ try{ console.warn("GolfTripOS no-golf fix off:", e && e.message); }catch(x){} plain(); });
  }catch(e){ plain(); }
})();
