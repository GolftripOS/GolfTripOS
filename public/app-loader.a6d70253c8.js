/* GolfTripOS app loader (Dec 14, 2026): runs /app-loader.b9a749c485.js (all edits
   through Dec 13) with Camelback Ambiente + Padre pars and handicap holes added to
   its course cards. If that can't be done it runs /app-loader.b9a749c485.js as is.
   Carry these into the source. */
(function(){
  var BASE = "/app-loader.b9a749c485.js";
  var AT = "AZ-Biltmore-Golf-Club-Estates-Course-Scorecard-Jan-2024-Small.pdf\\\"},\\n";
  var ADD = "    \\\"Camelback Golf Club – Ambiente Course\\\": {pars:[4,3,5,4,4,4,5,3,4,4,3,4,4,5,3,5,4,4], strokeIndex:[5,11,17,13,15,1,7,9,3,18,12,2,14,6,8,16,4,10], par:72},\\n    \\\"Camelback Golf Club – Padre Course\\\": {pars:[4,4,3,4,5,4,4,3,5,4,3,4,5,4,4,4,3,5], strokeIndex:[7,13,17,9,1,3,15,11,5,2,18,16,10,14,6,12,8,4], par:72},\\n";
  function plain(){ var s = document.createElement("script"); s.src = BASE; document.body.appendChild(s); }
  try{
    fetch(BASE).then(function(r){ if(!r.ok) throw new Error("fetch " + r.status); return r.text(); }).then(function(t){
      var parts = t.split(AT);
      if(parts.length !== 2) throw new Error("camelback anchor not found");
      var s = document.createElement("script"); s.text = parts.join(AT + ADD) + "\n//# sourceURL=app-loader.camelback.js"; document.body.appendChild(s);
    }).catch(function(e){ try{ console.warn("GolfTripOS camelback cards off:", e && e.message); }catch(x){} plain(); });
  }catch(e){ plain(); }
})();
