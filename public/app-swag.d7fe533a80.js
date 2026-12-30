/* GolfTripOS add-on (Dec 29, 2026), loaded right after the app loader.
   12. Swag is "Coming soon" for the Feb 1 launch: the Swag button stays, marked "Coming soon",
   and opens a short "coming soon" page; the swag reminder card is off. The swag code is kept:
   setting window.__gtSwagOn = true brings it all back. Each edit applies on its own. */
(function(){
  var base = window.__gtFix;
  if(typeof base !== "function") return;
  window.__gtFix = function(code){
    code = base(code);
    try{
      var SP = [["swag-tab", "  function renderSwagTab(trip){", "  function renderSwagTab(trip){ if(!window.__gtSwagOn) return '<div class=\"col\" style=\"gap:14px;\"><div class=\"card col\" style=\"gap:10px;align-items:center;text-align:center;padding:28px 18px;\"><div class=\"tile-ic sun\">' + ICONS.shirt + '</div><div style=\"font:800 20px \\'Bricolage Grotesque\\',Inter,sans-serif;\">Swag is coming soon</div><div style=\"font:500 13.5px/1.5 Inter;color:var(--text-secondary);max-width:300px;\">Matching trip gear for your group is on the way. We\\u2019ll let you know when it\\u2019s ready.</div></div></div>';"], ["swag-tile", "'<div class=\"tile-label\">Swag</div></a>'", "'<div class=\"tile-label\">Swag</div>' + (window.__gtSwagOn ? '' : '<div style=\"font:600 10.5px Inter;color:var(--text-tertiary);margin-top:1px;\">Coming soon</div>') + '</a>'"], ["swag-remind", "    if(!trip || isRound(trip) || !isTripOrganizer(trip)) return false;\n    var s = tripSwag(trip), d = swagDaysOut(trip);", "    if(!window.__gtSwagOn) return false;\n    if(!trip || isRound(trip) || !isTripOrganizer(trip)) return false;\n    var s = tripSwag(trip), d = swagDaysOut(trip);"], ["swag-home", "title:\"Swag\", lead:\"Matching trip gear with your logo.\",\n      points:[\"Upload a trip logo and put it on hats, polos, quarter-zips and jackets.\",\n        \"Everyone enters their hat, shirt and jacket size in the app.\",\n        \"Premium brands like Peter Millar, FootJoy and Callaway through Corporate Gear, with a free logo proof.\"]}", "title:\"Swag\", lead:\"Coming soon.\",\n      points:[\"Matching trip gear for your group is on the way.\",\n        \"We\\u2019ll let you know when it\\u2019s ready.\"]}"]], sok = [], smiss = [];
      for(var si = 0; si < SP.length; si++){
        if(code.split(SP[si][1]).length === 2){ code = code.split(SP[si][1]).join(SP[si][2]); sok.push(SP[si][0]); }
        else smiss.push(SP[si][0]);
      }
      window.__gtSwagSoon = {ok: sok, miss: smiss};
      if(smiss.length) console.warn("GolfTripOS swag coming soon: anchors not found:", smiss.join(", "));
    }catch(e){ window.__gtSwagSoon = {error: String(e)}; }
    return code;
  };
})();
