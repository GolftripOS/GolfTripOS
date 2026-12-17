/* GolfTripOS app loader (Dec 14, 2026): The Lanche name preview. Open the app with
   ?preview=lanche to see "The Lanche" in place of "GolfTripOS" everywhere in the app
   (this browser keeps it), and ?preview=off to go back. The home screen header reads
   just "The Lanche" (no "My Trips"), with the crew photo as its cover and
   "Book. Play. Travel. Repeat." as its headline at the top of the photo (no
   "BUDDIES TRIPS" label), a dark outline on the "What every trip gets" tiles, and
   a "Type of trip" picker on Plan a trip with templates matched to the destination and type,
   titled "Your trip starts here", and the L badge as the
   home-screen and tab icon. Everyone else sees GolfTripOS.
   The Dec 14 cream-and-gold color preview is retired: its setting is cleared here.
   Runs /app-loader.b9a749c485.js (all earlier edits) with the Camelback course cards
   added; if that can't be done it runs /app-loader.a6d70253c8.js as is. Carry into the source. */
(function(){
  var name = false;
  try{
    localStorage.removeItem("lanche_theme");
    var p = new URLSearchParams(location.search).get("preview");
    if(p === "lanche") localStorage.setItem("lanche_name", "1");
    if(p === "off") localStorage.removeItem("lanche_name");
    name = localStorage.getItem("lanche_name") === "1";
  }catch(e){}
  // Plan a trip: trip type + destination-matched templates (preview only, all-or-nothing).
  function __lancheCreatePatch(){
    // ----- Plan a trip: trip type + templates that follow the destination (Dec 2026) -----
    // "Type of trip" sits under the destination. The template list below only
    // shows templates for the destination typed in, and only ones that fit the
    // trip type: golf shows the destination's golf templates, bachelor party its
    // party trips, and types with no templates yet say so. The list refreshes as
    // you type, without redrawing the form.
    var TRIP_TYPES = [["golf", "Golf trip"], ["ski", "Ski trip"], ["reunion", "Reunion"], ["bachelor", "Bachelor party"], ["bachelorette", "Bachelorette"], ["other", "Other"]];
    function tripTypeLabel(k){ var r = TRIP_TYPES.filter(function(x){ return x[0] === k; })[0]; return r ? r[1] : "Golf trip"; }
    function createTypeHtml(d){
      var ty = d.type || "golf";
      return '<div class="col"><label class="flabel" for="f-type">Type of trip</label>' +
        '<select class="field" id="f-type" onchange="__gt.refreshCreateTemplates()">' +
        TRIP_TYPES.map(function(x){ return '<option value="' + x[0] + '"' + (x[0] === ty ? ' selected' : '') + '>' + x[1] + '</option>'; }).join("") +
        '</select></div>';
    }
    function createTemplatesFor(d){
      var mk = resolveMarketKey(d.destination || "");
      if(!mk) return [];
      var list = templatesForMarket(mk), ty = d.type || "golf";
      if(ty === "golf") return list;
      if(ty === "bachelor") return list.filter(function(t){ return /bachelor|party/i.test(t.name + " " + (t.vibe || "")); });
      return [];
    }
    function createTplHtml(d){
      var ty = d.type || "golf", typeName = tripTypeLabel(ty).toLowerCase();
      var opt = ' <span style="text-transform:none;letter-spacing:0;font-weight:500;color:var(--text-tertiary);">(optional)</span>';
      var note = function(html){ return '<div style="font:500 12.5px/1.5 Inter;color:var(--text-secondary);">' + html + '</div>'; };
      var dest = String(d.destination || "").trim();
      var mk = dest ? resolveMarketKey(dest) : null;
      if(!mk){
        var keys = Object.keys(MARKET_PROFILES).filter(function(k){ return templatesForMarket(k).length; });
        return '<label class="flabel">Trip templates' + opt + '</label>' +
          note(dest ? 'We don’t have templates for ' + esc(dest) + ' yet. You can still create the trip and build your own plan, or pick one of these:'
                    : 'Type your destination above to see trip templates for it. We have them for:') +
          '<div class="row" style="gap:6px;flex-wrap:wrap;">' + keys.map(function(k){
            return '<button type="button" class="tag" style="border:1px solid var(--border-default);background:var(--bg-surface);cursor:pointer;padding:6px 10px;font:600 12px Inter;" onclick="__gt.pickCreateDest(\'' + k + '\')">' + esc(MARKET_PROFILES[k].name) + '</button>';
          }).join("") + '</div>';
      }
      var place = MARKET_PROFILES[mk].name;
      var list = createTemplatesFor(d);
      if(!list.length){
        return '<label class="flabel">Trip templates' + opt + '</label>' +
          note('No ' + esc(typeName) + ' templates for ' + esc(place) + ' yet. Create the trip and build your own plan.');
      }
      return '<label class="flabel">Start from a ' + esc(place) + ' ' + esc(typeName) + ' template' + opt + '</label>' +
        '<div style="font:500 12px/1.45 Inter;color:var(--text-secondary);">Fills your itinerary with tee times, dinners and where to stay. You can change anything after.</div>' +
        list.map(function(t){
          return templateCard(t, {selected: state.createTemplate === t.id, onclick: "__gt.selectCreateTemplate('" + t.id + "')"});
        }).join("");
    }
    function refreshCreateTemplates(){
      captureCreateDraft();
      var d = state.createDraft || {};
      var cur = state.createTemplate && tripTemplateById(state.createTemplate);
      if(cur && createTemplatesFor(d).indexOf(cur) === -1) state.createTemplate = "";
      var el = document.getElementById("create-tpls");
      if(el) el.innerHTML = createTplHtml(d);
      var go = document.querySelector('button[onclick="__gt.doCreateTrip()"]');
      if(go && !state.creating) go.textContent = state.createTemplate ? "Create Trip from Template" : "Create Trip";
    }
    function pickCreateDest(k){
      var mp = MARKET_PROFILES[k]; if(!mp) return;
      var el = document.getElementById("f-dest");
      if(el) el.value = mp.dest || normalizeDestination(mp.name);
      refreshCreateTemplates();
    }
  }
  var CREATE_PAIRS = [["function renderCreate(){", "@@PATCH@@function renderCreate(){"], ["id=\"f-dest\" placeholder=\"Region or course\" value=\"' + esc(d.destination) + '\"></div>' +", "id=\"f-dest\" oninput=\"__gt.refreshCreateTemplates()\" placeholder=\"Region or course\" value=\"' + esc(d.destination) + '\"></div>' + createTypeHtml(d) +"], ["        '<div class=\"col\" style=\"gap:8px;\">' +\n          (function(){ var mk = resolveMarketKey(d.destination); return '<label class=\"flabel\">Start from a ' + (mk && templatesForMarket(mk).length ? esc(MARKET_PROFILES[mk].name) + ' ' : '') + 'trip template'; })() + ' <span style=\"text-transform:none;letter-spacing:0;font-weight:500;color:var(--text-tertiary);\">(optional)</span></label>' +\n          '<div style=\"font:500 12px/1.45 Inter;color:var(--text-secondary);\">Fills your itinerary with tee times, dinners and where to stay. You can change anything after.</div>' +\n          templateListHtml(d.destination, function(t){\n            return templateCard(t, {selected: state.createTemplate === t.id, onclick: \"__gt.selectCreateTemplate('\" + t.id + \"')\"});\n          }) +\n        '</div>' +\n", "        '<div class=\"col\" style=\"gap:8px;\" id=\"create-tpls\">' + createTplHtml(d) + '</div>' +\n"], ["var sizeEl = document.getElementById(\"f-size\");", "var sizeEl = document.getElementById(\"f-size\"); var typeEl = document.getElementById(\"f-type\");"], ["size: (sizeEl && sizeEl.value) || \"\"", "size: (sizeEl && sizeEl.value) || \"\", type: (typeEl && typeEl.value) || (state.createDraft && state.createDraft.type) || \"golf\""], ["groupSize: size,", "groupSize: size, tripType: d.type || \"golf\","], ["unlockPremium: unlockPremium,", "unlockPremium: unlockPremium, refreshCreateTemplates: refreshCreateTemplates, pickCreateDest: pickCreateDest,"]];
  function createPatch(code){
    var s = __lancheCreatePatch.toString();
    var body = s.slice(s.indexOf("{") + 1, s.lastIndexOf("}"));
    for(var i = 0; i < CREATE_PAIRS.length; i++){ if(code.split(CREATE_PAIRS[i][0]).length !== 2) return code; }
    for(var j = 0; j < CREATE_PAIRS.length; j++){
      var nw = CREATE_PAIRS[j][1].split("@@PATCH@@").join(body + "\n  ");
      code = code.split(CREATE_PAIRS[j][0]).join(nw);
    }
    return code;
  }
  window.__lancheName = function(code){
    code = createPatch(code);
    code = code.split('\'<div class="hero homehero">\' + heroPhoto("home") +').join('\'<div class="hero homehero"><img class="scene photo" src="https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/brand/crew-cover.jpg" alt="" style="object-position:50% 0%"><div class="scene-fade"></div>\' +');
    code = code.split('<div class="brand-h">Golf trip with the boys? We’ll handle the planning.</div>').join('<div class="brand-h" style="margin-bottom:auto">Book. Play. Travel. Repeat.</div>');
    code = code.split('\'<div class="hero-eyebrow">BUDDIES TRIPS</div>\' +').join('');
    code = code.split('header("CREATE TRIP", "Trip Basics", {showBack:true, backFn:"goHome"})').join('header("", "Your trip starts here", {showBack:true, backFn:"goHome"}).replace(\'<div class="eyebrow"></div>\', "")');
    code = code.split('header("GOLFTRIPOS", "My Trips")').join('header("", "The Lanche").replace(\'<div class="eyebrow"></div>\', "")');
    return code.split("the GolfTripOS").join("The Lanche").split("The GolfTripOS").join("The Lanche")
      .split("GolfTripOS").join("The Lanche").split("GOLFTRIPOS").join("THE LANCHE");
  };
  if(name){
    try{
      document.title = "The Lanche — Book · Play · Travel · Repeat";
      var t = document.querySelector('meta[name="apple-mobile-web-app-title"]'); if(t) t.setAttribute("content", "The Lanche");
      var st = document.createElement("style");
      st.textContent = ".tilegrid.homefeat .tile{border:1.5px solid var(--text-primary,#1A1A1A);}";
      document.head.appendChild(st);
      var ati = document.querySelector('link[rel="apple-touch-icon"]'); if(ati) ati.setAttribute("href", "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/brand/lanche-icon-180.png");
      var fav = document.querySelector('link[rel="icon"]'); if(fav) fav.setAttribute("href", "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/brand/lanche-icon-32.png");
    }catch(e){}
  }
  var BASE = "/app-loader.b9a749c485.js";
  var AT = "AZ-Biltmore-Golf-Club-Estates-Course-Scorecard-Jan-2024-Small.pdf\\\"},\\n";
  var ADD = "    \\\"Camelback Golf Club – Ambiente Course\\\": {pars:[4,3,5,4,4,4,5,3,4,4,3,4,4,5,3,5,4,4], strokeIndex:[5,11,17,13,15,1,7,9,3,18,12,2,14,6,8,16,4,10], par:72},\\n    \\\"Camelback Golf Club – Padre Course\\\": {pars:[4,4,3,4,5,4,4,3,5,4,3,4,5,4,4,4,3,5], strokeIndex:[7,13,17,9,1,3,15,11,5,2,18,16,10,14,6,12,8,4], par:72},\\n";
  var HOOK = "function runCode(code){";
  function plain(){ var s = document.createElement("script"); s.src = "/app-loader.a6d70253c8.js"; document.body.appendChild(s); }
  try{
    fetch(BASE).then(function(r){ if(!r.ok) throw new Error("fetch " + r.status); return r.text(); }).then(function(t){
      var parts = t.split(AT);
      if(parts.length !== 2) throw new Error("camelback anchor not found");
      t = parts.join(AT + ADD);
      if(name){
        if(t.split(HOOK).length !== 2) throw new Error("name hook not found");
        t = t.replace(HOOK, HOOK + " code = window.__lancheName(code);");
      }
      var s = document.createElement("script"); s.text = t + "\n//# sourceURL=app-loader.lanche.js"; document.body.appendChild(s);
    }).catch(function(e){ try{ console.warn("GolfTripOS lanche preview off:", e && e.message); }catch(x){} plain(); });
  }catch(e){ plain(); }
})();
