/* GolfTripOS app loader (Dec 29, 2026).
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
   5. Invites: new members show "Invited" until they answer; sending someone's personal link
      (copy, share, text or email) marks them "Invite sent".
   6. Papago Golf Club scorecard (par, handicap holes, Blue-tee yardage) built in.
   7. Pick your tees on the scorecard for Biltmore Links, Camelback Ambiente and Papago.
   8. Each itinerary day shows its date next to its name.
   9. Each itinerary day opens with a tile (date, course, round): blue for golf days, yellow for the rest,
      with the group's photo on golf days.
  10. The Leaderboard's red number counts only finished rounds, not single holes.
  11. Beta fixes: photo viewer closes on iPhone, plus handicaps (\u00b1 button), swag wording,
      and a frost or weather delay on each round's itinerary tile.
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

    // ----- 5. Invites (Dec 18, 2026) -----
    // New members start as "Invited" (gray), not "Going"; their badge changes when they answer.
    // Copying, sharing, texting or emailing someone's personal link marks them "Invite sent".
    try{
      var P = [["rsvp-badge", "if(rsvp === \"pending\") return '<div class=\"badge\" style=\"color:var(--text-secondary);background:var(--bg-surface-2);\">Pending</div>';", "if(rsvp === \"invited\") return '<div class=\"badge\" style=\"color:var(--text-secondary);background:var(--bg-surface-2);\">Invited</div>';\n    if(rsvp === \"pending\") return '<div class=\"badge\" style=\"color:var(--text-secondary);background:var(--bg-surface-2);\">Pending</div>';"], ["add-member", "var r = readMemberForm(trip, {uid: genId(\"guest\"), role: \"member\", rsvp: \"going\", joinedAt: nowIso()});", "var r = readMemberForm(trip, {uid: genId(\"guest\"), role: \"member\", rsvp: \"invited\", joinedAt: nowIso()});"], ["email-invite", "role: \"member\", rsvp: \"pending\", invitedBy: state.profile.name, joinedAt: nowIso()};", "role: \"member\", rsvp: \"invited\", invitedBy: state.profile.name, joinedAt: nowIso()};"], ["email-sent", "state.inviteForm = {tripId: trip.id, result: \"Invite sent to \" + name", "markLinkSent(target.uid);\n      state.inviteForm = {tripId: trip.id, result: \"Invite sent to \" + name"], ["join-skip", "if(already && already.authUid && already.rsvp && already.rsvp !== \"pending\"){", "if(already && already.authUid && already.rsvp && already.rsvp !== \"pending\" && already.rsvp !== \"invited\"){"], ["join-prefill", "me.rsvp !== \"going\" && me.rsvp !== \"pending\") f.rsvp = me.rsvp;", "me.rsvp !== \"going\" && me.rsvp !== \"pending\" && me.rsvp !== \"invited\") f.rsvp = me.rsvp;"], ["stats", "var pending = members.filter(function(m){ return m.rsvp === \"pending\"; }).length;", "var pending = members.filter(function(m){ return m.rsvp === \"pending\" || m.rsvp === \"invited\"; }).length;"], ["mark-fn", "function copyPlayerLink(){", "function markLinkSent(uid){ try{ var trip = state.currentTrip, db = getDb(); if(!trip || !db || !uid) return; var hit = false; var ms = (trip.members || []).map(function(x){ if(x.uid === uid && !x.linkSentAt){ hit = true; return Object.assign({}, x, {linkSentAt: nowIso()}); } return x; }); if(!hit) return; trip.members = ms; db.doc(\"trips/\" + trip.id).update({members: ms}).catch(function(){}); render(); }catch(e){} }\n  window.__gtMarkSent = markLinkSent;\n  function copyPlayerLink(){"], ["copy", "var done = function(){ if(state.playerLink){ state.playerLink.copied = true;", "var done = function(){ markLinkSent(pl.uid); if(state.playerLink){ state.playerLink.copied = true;"], ["share", "try { navigator.share({title: trip.name || \"GolfTripOS\", text: playerLinkMessage(trip,", "markLinkSent(pl.uid); try { navigator.share({title: trip.name || \"GolfTripOS\", text: playerLinkMessage(trip,"], ["text", "'<a class=\"btn btn-primary\" style=\"flex:1;text-decoration:none;\" href=\"sms:'", "'<a class=\"btn btn-primary\" style=\"flex:1;text-decoration:none;\" onclick=\"window.__gtMarkSent&&window.__gtMarkSent(\\'' + esc(m.uid) + '\\')\" href=\"sms:'"], ["mail", "(m.email ? '<a class=\"btn btn-secondary\" style=\"flex:1;text-decoration:none;\" href=\"mailto:'", "(m.email ? '<a class=\"btn btn-secondary\" style=\"flex:1;text-decoration:none;\" onclick=\"window.__gtMarkSent&&window.__gtMarkSent(\\'' + esc(m.uid) + '\\')\" href=\"mailto:'"], ["button", "(memberJoined(m) ? ' Their link' : ' Send ' + esc(firstName(m.name)) + ' their link')", "(memberJoined(m) ? ' Their link' : (m.linkSentAt ? ' \\u2713 Invite sent \\u00b7 Send again' : ' Send ' + esc(firstName(m.name)) + ' their link'))"]], ok = [], miss = [];
      for(var pi = 0; pi < P.length; pi++){
        if(code.split(P[pi][1]).length === 2){ code = code.split(P[pi][1]).join(P[pi][2]); ok.push(P[pi][0]); }
        else miss.push(P[pi][0]);
      }
      window.__gtInviteFix = {ok: ok, miss: miss};
      if(miss.length) console.warn("GolfTripOS invite fix: anchors not found:", miss.join(", "));
    }catch(e){ window.__gtInviteFix = {error: String(e)}; }
    // ----- 6. Papago Golf Club scorecard (Dec 19, 2026) -----
    // Par and men's handicap holes from the course scorecard (GolfPass; par and handicap
    // match GolfAdvisor and 18Birdies), yardage from the Blue tees (6,882).
    try{
      var PA = "  var HOLE_DATA = {\n", PB = PA + "    \"Papago Golf Club\": {pars:[5,4,4,3,4,4,4,3,5,5,3,4,4,4,5,4,3,4], strokeIndex:[15,17,3,13,11,1,7,9,5,18,12,16,10,8,14,4,6,2], yards:[530,350,438,208,371,460,411,206,523,505,168,304,376,393,545,420,232,442], par:72, source:\"https://www.golfpass.com/courses/15705-papago-golf-club/scorecard-and-layout\"},\n";
      if(code.split(PA).length === 2 && code.indexOf("\"Papago Golf Club\": {pars") === -1){ code = code.split(PA).join(PB); window.__gtPapago = true; }
      else { window.__gtPapago = false; console.warn("GolfTripOS Papago card: anchor not found"); }
    }catch(e){ window.__gtPapago = false; }
    // ----- 7. Pick your tees: Scottsdale courses (Dec 19, 2026) -----
    // Biltmore Links, Camelback Ambiente and Papago carry every tee set. Each player's tees are
    // saved per round at trip.playerTees[dayId][uid]; yardages follow them. Par and handicap
    // holes are the same from every tee. Other courses are unchanged. All six edits or none.
    try{
      var TEES = {
        "Papago Golf Club": [
          {name: "Black", yards: [544,386,467,233,383,495,454,253,551,525,187,322,402,442,585,442,243,466]},
          {name: "Blue", yards: [530,350,438,208,371,460,411,206,523,505,168,304,376,393,545,420,232,442], def: true},
          {name: "White", yards: [525,311,424,195,328,433,378,195,490,491,148,293,365,360,508,398,214,409]},
          {name: "Green", yards: [525,311,314,161,328,320,314,154,478,421,123,293,347,360,483,338,140,387]},
          {name: "Gold", yards: [427,266,314,156,275,315,308,154,421,421,123,256,335,318,431,338,140,340]}
        ],
        "Camelback Golf Club – Ambiente Course": [
          {name: "Black", yards: [393,185,556,375,328,448,604,241,438,361,194,454,393,580,245,523,445,462]},
          {name: "Verde", yards: [373,160,504,352,300,413,569,210,395,336,174,419,345,541,204,488,410,437], def: true},
          {name: "Camel", yards: [363,147,488,327,278,379,539,182,362,292,155,385,329,506,190,457,380,364]},
          {name: "Teal", yards: [354,124,447,275,245,343,500,156,322,273,137,352,288,471,159,418,342,332]},
          {name: "Red", yards: [335,99,415,239,215,303,420,124,285,244,122,315,253,447,138,381,311,332]}
        ],
        "Arizona Biltmore – Links Course": [
          {name: "Black", yards: [351,532,151,365,130,402,334,129,529,549,176,336,434,340,183,387,451,521], def: true},
          {name: "White", yards: [333,500,132,351,125,360,319,117,488,502,159,282,384,311,162,353,367,481]},
          {name: "Copper", yards: [300,469,116,341,105,310,319,112,450,485,152,270,322,267,157,315,350,415]},
          {name: "Green", yards: [220,454,77,341,92,292,296,106,429,428,117,257,313,264,116,281,258,406]}
        ]
      };
      var H = String(gtTeeHelpers); H = H.slice(H.indexOf("{") + 1, H.lastIndexOf("}"));
      var SUB = "if(rawHcp !== null) sub = 'HCP ' + fmtHcp(rawHcp) + (playOffLow(trip) ? ' \u00b7 gets ' + hcp : '') + ' \u00b7 ' + sub;";
      var YDS = "(info.yards ? ' \u00b7 ' + info.yards[h] + ' yds' : '')";
      var CARD = "'<div class=\"card\" style=\"padding:4px 12px;\">' + rows + '</div>' +";
      var PANEL = "function renderScorecardPanel(trip, dayId, uid, holeInfo, courseName){";
      var INFO = "    return HOLE_DATA[name] || null;\n  }\n  function isSiPerm";
      var TP = [
        ["tee-helpers", "  function holeInfoFor(trip, dayId){", "  var GT_TEES = " + JSON.stringify(TEES) + ";" + H + "  function holeInfoFor(trip, dayId){"],
        ["tee-info", INFO, "    return withTee(trip, dayId, HOLE_DATA[name] || null, myUid());\n  }\n  function isSiPerm"],
        ["tee-panel-card", PANEL, PANEL + " holeInfo = withTee(trip, dayId, holeInfo, uid);"],
        ["tee-meta", YDS, "(info.yards ? ' \u00b7 ' + info.yards[h] + ' yds' + (info.teeName ? ' (' + info.teeName + ')' : '') : '')"],
        ["tee-row", SUB, SUB + "\n      var gtT = teeFor(trip, dayId, uid, courseNameForDay(trip, dayId)); if(gtT) sub = gtT.name + ' tees \u00b7 ' + gtT.yards[h] + ' yds \u00b7 ' + sub;"],
        ["tee-picker", CARD, "teePanelHtml(trip, dayId, group) + " + CARD]
      ], tok = [], tmiss = [], tcode = code;
      for(var ti = 0; ti < TP.length; ti++){
        if(tcode.split(TP[ti][1]).length === 2){ tcode = tcode.split(TP[ti][1]).join(TP[ti][2]); tok.push(TP[ti][0]); }
        else tmiss.push(TP[ti][0]);
      }
      if(!tmiss.length) code = tcode;
      window.__gtTees = {ok: tok, miss: tmiss, applied: !tmiss.length};
      if(tmiss.length) console.warn("GolfTripOS tees: not applied, anchors not found:", tmiss.join(", "));
    }catch(e){ window.__gtTees = {error: String(e)}; }
    // ----- 8. Dates on itinerary days (Dec 21, 2026) -----
    // Each day card shows its date ("Tue, Dec 29") beside the day's name: the day's own date if
    // it has one, else the trip's start date plus the day's place in the list. Both edits or none.
    try{
      var DH = String(gtDayDateHelper); DH = DH.slice(DH.indexOf("{") + 1, DH.lastIndexOf("}"));
      var MAPBTN = "'<button class=\"item-icon-btn\" style=\"color:' + (mapOpen ?";
      var DP = [
        ["day-date-fn", "  function renderDayCard(d, trip){", DH + "  function renderDayCard(d, trip){"],
        ["day-date-show", MAPBTN, "gtDayDateHtml(trip, d) + " + MAPBTN]
      ], dok = [], dmiss = [], dcode = code;
      for(var di = 0; di < DP.length; di++){
        if(dcode.split(DP[di][1]).length === 2){ dcode = dcode.split(DP[di][1]).join(DP[di][2]); dok.push(DP[di][0]); }
        else dmiss.push(DP[di][0]);
      }
      if(!dmiss.length) code = dcode;
      window.__gtDayDates = {ok: dok, miss: dmiss, applied: !dmiss.length};
      if(dmiss.length) console.warn("GolfTripOS day dates: not applied, anchors not found:", dmiss.join(", "));
    }catch(e){ window.__gtDayDates = {error: String(e)}; }
    // ----- 9. Itinerary day tiles (Dec 21, 2026) -----
    // Each day card opens with a tile, blue on golf days and yellow otherwise: day name and weekday, the date in large type, the
    // day's course, and a "Round N" or "No golf" tag. A round shows the newest photo the group
    // posted for that day. The two tile edits apply together or not at all; the other two are extras.
    try{
      var TH = String(gtTileHelper); TH = TH.slice(TH.indexOf("{") + 1, TH.lastIndexOf("}"));
      var CARDOPEN = "    return '<div class=\"card dayblock\">' +\n      '<div class=\"between\">' +";
      var MAPB = "'<button class=\"item-icon-btn\" style=\"color:' + (mapOpen ?";
      var PHOTOTAB = "if(tab === \"photos\" && state.currentTrip && state.currentTrip.id) subscribePhotos";
      var need = [
        ["tile-fn", "  function renderDayCard(d, trip){", TH + "  function renderDayCard(d, trip){"],
        ["tile-head", CARDOPEN, "    return '<div class=\"card dayblock\">' + gtTileHead(trip, d) +\n      '<div class=\"between\">' +"]
      ];
      var extra = [
        ["tile-nodate", "gtDayDateHtml(trip, d) + " + MAPB, MAPB],
        ["tile-photos", PHOTOTAB, "if((tab === \"photos\" || tab === \"itinerary\") && state.currentTrip && state.currentTrip.id) subscribePhotos"]
      ];
      var kok = [], kmiss = [], kcode = code;
      for(var ki = 0; ki < need.length; ki++){
        if(kcode.split(need[ki][1]).length === 2){ kcode = kcode.split(need[ki][1]).join(need[ki][2]); kok.push(need[ki][0]); }
        else kmiss.push(need[ki][0]);
      }
      if(!kmiss.length){
        for(var kj = 0; kj < extra.length; kj++){
          if(kcode.split(extra[kj][1]).length === 2){ kcode = kcode.split(extra[kj][1]).join(extra[kj][2]); kok.push(extra[kj][0]); }
          else kmiss.push(extra[kj][0]);
        }
        code = kcode;
      }
      window.__gtTiles = {ok: kok, miss: kmiss, applied: kok.indexOf("tile-head") !== -1};
      if(kmiss.length) console.warn("GolfTripOS day tiles: anchors not found:", kmiss.join(", "));
    }catch(e){ window.__gtTiles = {error: String(e)}; }
    // ----- 10. Leaderboard badge only for finished rounds (Dec 21, 2026) -----
    // The red number on Leaderboard used to count a player as soon as one hole was entered (and
    // even when a score was cleared). Now it counts only rounds someone else finished since you
    // last looked: all 18 holes in, or a round total typed on the Leaderboard. Both edits or none.
    try{
      var RH = String(gtRoundHelper); RH = RH.slice(RH.indexOf("{") + 1, RH.lastIndexOf("}"));
      var UNREAD = "        if(typeof at === \"string\" && at > seen && by !== me) n++;";
      var RP = [
        ["round-fn", "  function badgeDot(n){", RH + "  function badgeDot(n){"],
        ["round-count", UNREAD, "        if(typeof at === \"string\" && at > seen && by !== me && gtRoundDone(trip, d, u)) n++;"]
      ], rok = [], rmiss = [], rcode = code;
      for(var ri = 0; ri < RP.length; ri++){
        if(rcode.split(RP[ri][1]).length === 2){ rcode = rcode.split(RP[ri][1]).join(RP[ri][2]); rok.push(RP[ri][0]); }
        else rmiss.push(RP[ri][0]);
      }
      if(!rmiss.length) code = rcode;
      window.__gtRoundBadge = {ok: rok, miss: rmiss, applied: !rmiss.length};
      if(rmiss.length) console.warn("GolfTripOS round badge: not applied, anchors not found:", rmiss.join(", "));
    }catch(e){ window.__gtRoundBadge = {error: String(e)}; }
    // ----- 11. Beta feedback fixes (Dec 29, 2026) -----
    // Photos: the close button clears the iPhone notch, tapping the dark area closes, and a
    // "Back to photos" button sits at the bottom. Handicaps: a \u00b1 button beside each handicap
    // box adds or removes the + of a plus handicap (the iPhone number pad has no + key).
    // Swag: says it is one request for the whole group. Each edit applies on its own.
    try{
      var BP = [["photo-top", "'<div class=\"pv-top\">", "'<div class=\"pv-top\" style=\"padding-top:calc(12px + env(safe-area-inset-top, 0px));\">"], ["photo-tap", "'<div class=\"pv-stage\">'", "'<div class=\"pv-stage\" onclick=\"if(event.target===this){__gt.closePhoto()}\">'"], ["photo-back", "'<div class=\"pv-hint\">Press and hold the photo to save it to your phone.</div>'", "'<button type=\"button\" class=\"btn btn-secondary btn-sm\" style=\"align-self:center;min-width:150px;min-height:44px;\" onclick=\"__gt.closePhoto()\">Back to photos</button>' + '<div class=\"pv-hint\">Press and hold the photo to save it to your phone.</div>'"], ["plus-card", "'onchange=\"__gt.saveHandicap(\\'' + uid + '\\',this.value)\" onkeydown=\"if(event.key===\\'Enter\\'){this.blur()}\">';", "'onchange=\"__gt.saveHandicap(\\'' + uid + '\\',this.value)\" onkeydown=\"if(event.key===\\'Enter\\'){this.blur()}\">' + '<button type=\"button\" class=\"gt-plus\" aria-label=\"Plus handicap: add or remove +\" onclick=\"window.__gtTogglePlus(this.previousElementSibling)\" style=\"width:34px;flex:0 0 34px;min-height:36px;border-radius:10px;border:1px solid var(--border-subtle,#d6dae0);background:var(--bg-surface-2,#F1F3F6);color:var(--text-primary,#17181A);font:700 15px Inter;\">\u00b1</button>';"], ["plus-join", "<input class=\"field\" id=\"join-hcp\" inputmode=\"decimal\" placeholder=\"e.g. 12.4\" value=\"' + esc(f.hcp) + '\"></div>", "<div class=\"row\" style=\"gap:6px;\"><input class=\"field\" style=\"flex:1;min-width:0;\" id=\"join-hcp\" inputmode=\"decimal\" placeholder=\"e.g. 12.4\" value=\"' + esc(f.hcp) + '\"><button type=\"button\" class=\"gt-plus\" aria-label=\"Plus handicap: add or remove +\" onclick=\"window.__gtTogglePlus(this.previousElementSibling)\" style=\"width:34px;flex:0 0 34px;min-height:36px;border-radius:10px;border:1px solid var(--border-subtle,#d6dae0);background:var(--bg-surface-2,#F1F3F6);color:var(--text-primary,#17181A);font:700 15px Inter;\">\u00b1</button></div></div>"], ["plus-member", "' readonly disabled title=\"Only ' + esc(firstName(m.name)) + ' can change their handicap\"' : '')) + '</div></div>' +", "' readonly disabled title=\"Only ' + esc(firstName(m.name)) + ' can change their handicap\"' : '')) + ((m && !canEditHcp(trip, m.uid)) ? '' : '<button type=\"button\" onclick=\"window.__gtTogglePlus(document.getElementById(\\'mf-hcp\\'))\" style=\"align-self:flex-start;border:none;background:transparent;color:var(--accent,#2E5E7E);font:700 12px Inter;padding:6px 0;min-height:32px;\">\u00b1 Plus handicap</button>') + '</div></div>' +"], ["plus-round", "id=\"rd-ph-' + i + '\" inputmode=\"decimal\" placeholder=\"HCP\" value=\"' + esc(p.hcp) + '\">' +", "id=\"rd-ph-' + i + '\" inputmode=\"decimal\" placeholder=\"HCP\" value=\"' + esc(p.hcp) + '\">' + '<button type=\"button\" class=\"gt-plus\" aria-label=\"Plus handicap: add or remove +\" onclick=\"window.__gtTogglePlus(this.previousElementSibling)\" style=\"width:34px;flex:0 0 34px;min-height:36px;border-radius:10px;border:1px solid var(--border-subtle,#d6dae0);background:var(--bg-surface-2,#F1F3F6);color:var(--text-primary,#17181A);font:700 15px Inter;\">\u00b1</button>' +"], ["swag-copy", "Collect everyone\u2019s sizes here, then send the order to ' + esc(SWAG_PROVIDER.name) + ' for premium brands like Peter Millar, FootJoy and Callaway. '", "One request for the whole group: everyone adds their own sizes here, then one person (usually the organizer) sends it to ' + esc(SWAG_PROVIDER.name) + ' for premium brands like Peter Millar, FootJoy and Callaway. If they set up an order page, its link goes here and each person orders and pays for their own. '"]], bok = [], bmiss = [];
      for(var bi = 0; bi < BP.length; bi++){
        if(code.split(BP[bi][1]).length === 2){ code = code.split(BP[bi][1]).join(BP[bi][2]); bok.push(BP[bi][0]); }
        else bmiss.push(BP[bi][0]);
      }
      window.__gtBeta = {ok: bok, miss: bmiss};
      if(bmiss.length) console.warn("GolfTripOS beta fixes: anchors not found:", bmiss.join(", "));
    }catch(e){ window.__gtBeta = {error: String(e)}; }
    return code;
  };
  // Plus-handicap switch for any handicap box (section 11).
  window.__gtTogglePlus = function(el){
    try{
      if(!el || el.disabled || el.readOnly) return;
      var v = String(el.value || "").trim();
      el.value = v.charAt(0) === "+" ? v.slice(1) : "+" + v;
      el.dispatchEvent(new Event("input", {bubbles: true}));
      if(/\d/.test(el.value) && el.classList.contains("hcp-input")) el.dispatchEvent(new Event("change", {bubbles: true}));
      else el.focus();
    }catch(e){}
  };
  // Section 10's code for the app (stored as source, never run here).
  function gtRoundHelper(){
  function gtRoundDone(trip, d, u){
    try{
      var hs = playHoles(trip, d, u), c = 0;
      for(var i = 0; i < 18; i++) if(typeof hs[i] === "number") c++;
      if(c === 18) return true;
      return typeof (((trip.scores || {})[d] || {})[u]) === "number";
    }catch(e){ return false; }
  }
  }
  // Section 9's code for the app (stored as source, never run here).
  function gtTileHelper(){
  function gtTileHead(trip, d){
    try{
      var itin = (trip && trip.itinerary) || [], i = itin.indexOf(d);
      if(i < 0) return "";
      var golfName = function(x){ try{ return x.noGolf ? "" : (courseNameForDay(trip, x.id) || ""); }catch(e){ return ""; } };
      var course = golfName(d), round = 0;
      if(course) for(var k = 0; k <= i; k++) if(golfName(itin[k])) round++;
      var c = course ? ["#2E5E7E", "#FFFFFF"] : ["#F2C14E", "#17181A"];
      var iso = d.date || (trip.startDate ? addDaysIso(trip.startDate, i) : "");
      var dt = iso ? new Date(iso + "T00:00:00") : null;
      if(dt && isNaN(dt.getTime())) dt = null;
      var big = dt ? dt.toLocaleDateString(undefined, {month: "short", day: "numeric"}) : (d.label || ("Day " + (i + 1)));
      var small = (d.label || ("Day " + (i + 1))) + (dt ? " \u00b7 " + dt.toLocaleDateString(undefined, {weekday: "long"}) : "");
      var tag = course ? "Round " + round : "No golf";
      var ph = null;
      if(course){
        var ps = state.photos || [];
        for(var p = 0; p < ps.length; p++) if(ps[p] && ps[p].dayId === d.id && ps[p].thumb){ ph = ps[p]; break; }
      }
      var pill = "<span style=\"padding:5px 10px;border-radius:999px;background:" + (c[1] === "#FFFFFF" ? "rgba(0,0,0,.24)" : "#17181A") + ";color:#FFFFFF;font:700 10.5px Inter;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;\">" + esc(tag) + "</span>";
      var photo = ph ? "<div style=\"position:relative;height:140px;\"><img src=\"" + esc(ph.thumb) + "\" alt=\"" + esc(ph.caption || ("Photo by " + (ph.name || "the group"))) + "\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:cover;\">" +
        "<span style=\"position:absolute;left:10px;bottom:8px;padding:3px 8px;border-radius:6px;background:rgba(23,24,26,.62);color:#FFFFFF;font:600 10.5px Inter;\">Photo by " + esc(firstName(ph.name || "")) + "</span></div>" : "";
      return "<div style=\"margin:-14px -14px 4px;border-radius:12px 12px 0 0;overflow:hidden;background:" + c[0] + ";color:" + c[1] + ";\">" + photo +
        "<div style=\"padding:14px 16px 16px;display:flex;flex-direction:column;gap:6px;\">" +
          "<div style=\"display:flex;justify-content:space-between;align-items:flex-start;gap:10px;\">" +
            "<div style=\"display:flex;flex-direction:column;gap:2px;min-width:0;\">" +
              "<div style=\"font:700 11.5px Inter;letter-spacing:.1em;text-transform:uppercase;opacity:.88;\">" + esc(small) + "</div>" +
              "<div style=\"font:800 32px/1.05 'Bricolage Grotesque',Inter,sans-serif;\">" + esc(big) + "</div>" +
            "</div>" + pill +
          "</div>" +
          (course ? "<div style=\"font:700 17px/1.25 'Bricolage Grotesque',Inter,sans-serif;\">" + esc(course) + "</div>" + gtDelayHtml(d) : "") +
        "</div></div>";
    }catch(e){ return ""; }
  }
  // Frost or weather delay (Dec 29, 2026): push every tee time on a round day back, or undo it.
  // The itinerary save logs the change and tells the group, like any itinerary edit.
  function gtFmtMin(m){
    m = ((m % 1440) + 1440) % 1440;
    var h = Math.floor(m / 60), mm = m % 60;
    return ((h % 12) || 12) + ":" + (mm < 10 ? "0" : "") + mm + " " + (h >= 12 ? "PM" : "AM");
  }
  function gtDelayDay(dayId, mins){
    try{
      var trip = state.currentTrip; mins = parseInt(mins, 10) || 0;
      if(!trip || !mins) return;
      var it = currentItinerary().map(function(d){
        if(d.id !== dayId) return d;
        var items = (d.items || []).map(function(x){
          var m = parseTimeToMinutes(x.time);
          return m === null ? x : Object.assign({}, x, {time: gtFmtMin(m + mins)});
        });
        var nd = Object.assign({}, d, {items: items}), tot = (d.delayMin || 0) + mins;
        if(tot){ nd.delayMin = tot; nd.delayBy = (state.profile && state.profile.name) || ""; nd.delayAt = nowIso(); }
        else { delete nd.delayMin; delete nd.delayBy; delete nd.delayAt; }
        return nd;
      });
      saveItinerary(it);
      trip.itinerary = it;
      var gs = (trip.dayGroups || {})[dayId] || {}, ch = {}, any = false;
      Object.keys(gs).forEach(function(g){
        var x = gs[g]; if(!x) return;
        var m = parseTimeToMinutes(x.teeTime);
        if(m !== null){ ch[g] = {teeTime: gtFmtMin(m + mins)}; any = true; }
      });
      if(any && canEditGroups(trip, dayId)) writeGroups(dayId, ch);
      state.gtDelayOpen = null; render();
    }catch(e){}
  }
  window.__gtDelay = gtDelayDay;
  window.__gtDelayToggle = function(id){ state.gtDelayOpen = state.gtDelayOpen === id ? null : id; render(); };
  function gtDelayHtml(d){
    try{
      var open = state.gtDelayOpen === d.id, dm = d.delayMin || 0;
      var chip = function(label, mins){ return "<button type=\"button\" onclick=\"window.__gtDelay('" + esc(d.id) + "'," + mins + ")\" style=\"min-height:40px;padding:6px 12px;border-radius:10px;border:none;background:rgba(255,255,255,.94);color:#17181A;font:700 13px Inter;\">" + label + "</button>"; };
      return (dm ? "<span style=\"align-self:flex-start;padding:4px 9px;border-radius:999px;background:rgba(255,255,255,.94);color:#17181A;font:700 11.5px Inter;\">Tee times delayed " + (dm > 0 ? "+" : "") + dm + " min</span>" : "") +
        "<button type=\"button\" onclick=\"window.__gtDelayToggle('" + esc(d.id) + "')\" style=\"align-self:flex-start;border:none;background:transparent;color:inherit;font:700 12.5px Inter;text-decoration:underline;padding:8px 0 2px;min-height:32px;\">" + (open ? "Close" : "Frost or weather delay?") + "</button>" +
        (open ? "<div style=\"display:flex;gap:6px;flex-wrap:wrap;\">" + [15, 30, 45, 60, 90].map(function(m){ return chip("+" + m + " min", m); }).join("") + (dm ? chip("Undo delay", -dm) : "") + "</div>" +
          "<div style=\"font:500 11.5px/1.4 Inter;opacity:.9;\">Moves every tee time for this day and lets the group know.</div>" : "");
    }catch(e){ return ""; }
  }
  }
  // Section 8's code for the app (stored as source, never run here).
  function gtDayDateHelper(){
  function gtDayDateHtml(trip, d){
    try{
      if(!trip || !d) return "";
      var i = (trip.itinerary || []).indexOf(d);
      var iso = d.date || (trip.startDate && i >= 0 ? addDaysIso(trip.startDate, i) : "");
      if(!iso) return "";
      var dt = new Date(iso + "T00:00:00");
      if(isNaN(dt.getTime())) return "";
      return "<div style=\"font:700 11px Inter;letter-spacing:.04em;color:var(--text-secondary);white-space:nowrap;padding:0 6px;\">" + esc(dt.toLocaleDateString(undefined, {weekday: "short", month: "short", day: "numeric"})) + "</div>";
    }catch(e){ return ""; }
  }
  }
  // Section 7's code for the app (stored as source, never run here).
  function gtTeeHelpers(){
  function teeList(name){ return GT_TEES[name] || null; }
  function teeFor(trip, dayId, uid, name){ var ts = teeList(name); if(!ts) return null; var pick = (((trip && trip.playerTees) || {})[dayId] || {})[uid]; return ts.filter(function(x){ return x.name === pick; })[0] || ts.filter(function(x){ return x.def; })[0] || ts[0]; }
  function withTee(trip, dayId, base, uid){ if(!base) return base; var t = teeFor(trip, dayId, uid, courseNameForDay(trip, dayId)); if(!t) return base; return Object.assign({}, base, {yards: t.yards, teeName: t.name}); }
  function setPlayerTee(uid, tee){ try{ var trip = state.currentTrip, db = getDb(), dayId = (state.play || {}).dayId; if(!trip || !db || !dayId || !uid) return; trip.playerTees = Object.assign({}, trip.playerTees || {}); trip.playerTees[dayId] = Object.assign({}, trip.playerTees[dayId] || {}); trip.playerTees[dayId][uid] = tee; var patch = {playerTees: {}}; patch.playerTees[dayId] = {}; patch.playerTees[dayId][uid] = tee; db.doc("trips/" + trip.id).update(patch).catch(function(){}); render(); }catch(e){} }
  window.__gtSetTee = setPlayerTee;
  window.__gtTeeToggle = function(){ state.teeOpen = !state.teeOpen; render(); };
  function teePanelHtml(trip, dayId, group){
    var name = courseNameForDay(trip, dayId), ts = teeList(name); if(!ts) return "";
    var dot = " \u00b7 ";
    var summ = group.map(function(u){ var m = memberByUid(trip, u); return m ? esc(firstName(m.name)) + " " + esc(teeFor(trip, dayId, u, name).name) : ""; }).filter(Boolean).join(dot);
    var head = "<button type=\"button\" class=\"cc-link\" style=\"width:100%;text-align:left;font-weight:700;\" onclick=\"window.__gtTeeToggle()\">Tees: " + summ + dot + (state.teeOpen ? "Done" : "Change") + "</button>";
    var rows = !state.teeOpen ? "" : group.map(function(u){
      var m = memberByUid(trip, u); if(!m) return "";
      var cur = teeFor(trip, dayId, u, name).name, can = canScore(trip, dayId, u);
      return "<div style=\"margin-top:8px;\"><div style=\"font:700 12px Inter;margin-bottom:4px;\">" + esc(m.name) + "</div><div class=\"row\" style=\"gap:6px;flex-wrap:wrap;\">" + ts.map(function(t){
        var tot = t.yards.reduce(function(a, b){ return a + b; }, 0).toLocaleString();
        var label = esc(t.name) + dot + tot;
        if(can) return "<button type=\"button\" class=\"join-chip" + (t.name === cur ? " on" : "") + "\" data-u=\"" + esc(u) + "\" data-t=\"" + esc(t.name) + "\" onclick=\"window.__gtSetTee(this.dataset.u, this.dataset.t)\">" + label + "</button>";
        return t.name === cur ? "<span class=\"join-chip on\">" + label + "</span>" : "";
      }).join("") + "</div></div>";
    }).join("");
    return "<div class=\"card\" style=\"padding:8px 12px;\">" + head + rows + "</div>";
  }
  }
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
