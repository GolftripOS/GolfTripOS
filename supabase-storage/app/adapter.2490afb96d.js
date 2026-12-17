/* GolfTripOS beta — data adapter.
 * The app was built against the claude.ai artifact database API
 * (window.claude.use("db") → doc()/collection() with get/set/update/delete/
 * onSnapshot). This file provides the same API backed by Supabase so the
 * app code runs unchanged as a standalone website.
 * Table: public.docs(path pk, parent, data jsonb). Collections are small, so
 * queries filter/sort/limit client-side. Live updates via Supabase Realtime.
 */
(function(){
  "use strict";
  if(window.claude && typeof window.claude.use === "function") return; // running inside Claude
  var SUPABASE_URL = "https://vcgnccelyzxwvljbxhbh.supabase.co";
  var SUPABASE_KEY = "sb_publishable_s4VgfGd7JlhSJZmPIO0hSQ_odnkytl8"; // publishable (client-side) key
  window.__GT_BETA = true;
  // Android/Chrome offers a one-tap install; keep the event so the app can show an "Install" button.
  window.addEventListener("beforeinstallprompt", function(e){ e.preventDefault(); window.__gtInstallPrompt = e; if(typeof window.__gtRerender === "function") window.__gtRerender(); });
  // Auto-update: when the app comes back to the foreground (or every 10
  // minutes), check whether a newer version has been deployed and reload.
  // Home-screen web apps on iPhone otherwise keep running an old copy.
  (function(){
    function current(){
      var s = document.querySelector('script[src*="/app/app."]');
      var m = s && s.src.match(/app\.([a-f0-9]+)\.js/);
      return m ? m[1] : null;
    }
    var checking = false;
    function check(){
      if(checking || document.visibilityState === "hidden") return;
      var cur = current(); if(!cur) return;
      checking = true;
      fetch("/?v=" + Date.now(), {cache: "no-store"}).then(function(r){ return r.text(); }).then(function(html){
        var m = html.match(/app\.([a-f0-9]+)\.js/);
        if(m && m[1] !== cur){
          var active = document.activeElement;
          var typing = active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA");
          if(!typing) location.reload();
        }
      }).catch(function(){}).then(function(){ checking = false; });
    }
    document.addEventListener("visibilitychange", function(){ if(document.visibilityState === "visible") check(); });
    window.addEventListener("pageshow", function(e){ if(e.persisted) check(); });
    setInterval(check, 10 * 60 * 1000);
  })();
  // Trip invite emails go through the send-invite Edge Function (Resend).
  var accessToken = null;
  window.__gtSendInvite = function(payload){
    var h = {"Content-Type": "application/json", "apikey": SUPABASE_KEY};
    if(accessToken) h.Authorization = "Bearer " + accessToken;
    return fetch(SUPABASE_URL + "/functions/v1/send-invite", {
      method: "POST",
      headers: h,
      body: JSON.stringify(payload)
    }).then(function(r){
      return r.json().catch(function(){ return {}; }).then(function(j){
        if(!r.ok) throw new Error(j.error || "Couldn\u2019t send the invite.");
        return j;
      });
    });
  };
  // Course search + scorecards (course-lookup edge function).
  function courseCall(qs){
    return fetch(SUPABASE_URL + "/functions/v1/course-lookup?" + qs, {headers: {"apikey": SUPABASE_KEY}})
      .then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){ if(!r.ok) throw new Error(j.error || "Course lookup failed"); return j; }); });
  }
  window.__gtCourseLookup = {
    search: function(q){ return courseCall("q=" + encodeURIComponent(q)).then(function(j){ return j.courses || []; }); },
    get: function(id){ return courseCall("id=" + encodeURIComponent(id)).then(function(j){ if(!j.course) throw new Error("No course"); return j.course; }); }
  };
  if(!window.supabase || !window.supabase.createClient){
    window.claude = {use: function(){ return Promise.resolve(null); }};
    return;
  }
  var sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {auth: {persistSession: true, autoRefreshToken: true, storageKey: "golftripos_auth"}});

  // ---------- sign-in ----------
  // Every phone gets its own private account automatically (Supabase
  // anonymous sign-in), so the database can tell who is asking and only
  // shows each person the trips they're a member of. Then:
  //  - a phone that used the open beta claims its old id once, which gives
  //    it access to the trips it was already on;
  //  - opening an invite link (?trip=<id>&k=<token>) joins that trip.
  function lsGet(k){ try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch(e){ return null; } }
  function lsSet(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  var tokens = {};
  window.__GT_TOKENS = tokens;
  function loadTokens(){
    return sb.from("trip_secrets").select("trip_id,join_token").then(function(r){
      (r.data || []).forEach(function(t){ tokens[t.trip_id] = t.join_token; });
      var a = document.activeElement, typing = a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" || a.tagName === "SELECT");
      if(!typing && typeof window.__gtRerender === "function") window.__gtRerender();
    }, function(){});
  }
  var tokenAsked = {};
  window.__gtLoadToken = function(tripId){ if(!tokens[tripId] && !tokenAsked[tripId]){ tokenAsked[tripId] = 1; loadTokens(); } };
  window.__gtLeaveTrip = function(tripId){
    if(!window.__GT_AUTH_UID) return Promise.resolve();
    return sb.from("trip_members").delete().eq("trip_id", tripId).eq("user_id", window.__GT_AUTH_UID).then(function(){}, function(){});
  };
  var authReady = sb.auth.getSession().then(function(r){
    var s = r && r.data && r.data.session;
    if(s) return s;
    return sb.auth.signInAnonymously().then(function(a){ if(a.error) throw a.error; return a.data.session; });
  }).then(function(session){
    accessToken = session.access_token;
    window.__GT_AUTH_UID = session.user.id;
    sb.auth.onAuthStateChange(function(_e, s2){ if(s2){ accessToken = s2.access_token; window.__GT_AUTH_UID = s2.user.id; } });
    var steps = [];
    var prof = lsGet("golftripos_profile");
    if(prof && prof.uid && prof.uid !== session.user.id && /^u_/.test(prof.uid) && !lsGet("golftripos_claimed_" + prof.uid)){
      steps.push(sb.rpc("claim_legacy", {p_old_uid: prof.uid}).then(function(r){ if(!r.error) lsSet("golftripos_claimed_" + prof.uid, true); }, function(){}));
    }
    var params = new URLSearchParams(location.search);
    var trip = params.get("trip"), k = params.get("k");
    // Personal invite link (?i=<code>): puts this phone on the trip as that player.
    var ic = params.get("i");
    if(ic) steps.push(sb.rpc("redeem_member_invite", {p_code: ic}).then(function(r){
      if(r.error){ if(/Too many/i.test(r.error.message || "")) window.__GT_INVITE = {bad: true, msg: r.error.message}; return; }
      window.__GT_INVITE = r.data ? r.data : {bad: true};
    }, function(){}));
    if(trip && k) steps.push(sb.rpc("join_trip", {p_trip: trip, p_token: k}).then(function(r){
      if(!r.error && r.data === false) window.__GT_BAD_INVITE = true;
    }, function(){}));
    return Promise.all(steps);
  }).then(loadTokens).catch(function(e){
    window.__GT_AUTH_ERROR = (e && e.message) || "sign-in failed";
  });

  function parentOf(p){ return p.split("/").slice(0, -1).join("/"); }
  function idOf(p){ return p.split("/").pop(); }
  function clone(x){ return x == null ? x : JSON.parse(JSON.stringify(x)); }
  function toErr(e){
    var msg = (e && e.message) || "db error";
    var code = (e && (e.code === "P0002" || /not_found/.test(msg))) ? "invalid_argument" : "unavailable";
    var x = new Error(msg); x.code = code; return x;
  }
  function docSnap(path, row){
    return {exists: !!row, id: idOf(path), ref: null, data: function(){ return row ? clone(row.data) : undefined; }};
  }

  // One realtime channel for the whole app; listeners filter by path/parent.
  var listeners = [];
  authReady.then(function(){ sb.channel("gt-docs").on("postgres_changes", {event: "*", schema: "public", table: "docs"}, function(payload){
    var row = payload.new && payload.new.path ? payload.new : payload.old;
    if(!row) { listeners.forEach(function(l){ l.fire(); }); return; }
    listeners.forEach(function(l){
      if(l.path ? row.path === l.path : row.parent === l.parent) l.fire();
    });
  }).subscribe(); });
  function listen(spec, reload){
    var timer = null;
    var l = {path: spec.path, parent: spec.parent, fire: function(){ clearTimeout(timer); timer = setTimeout(reload, 60); }};
    listeners.push(l);
    return function(){ clearTimeout(timer); var i = listeners.indexOf(l); if(i !== -1) listeners.splice(i, 1); };
  }

  function doc(path){
    var ref = {
      id: idOf(path), path: path,
      get: function(){
        return sb.from("docs").select("data").eq("path", path).maybeSingle().then(function(r){
          if(r.error) throw toErr(r.error); return docSnap(path, r.data);
        });
      },
      set: function(data){
        return sb.rpc("doc_set", {p_path: path, p_parent: parentOf(path), p_data: data || {}}).then(function(r){ if(r.error) throw toErr(r.error); });
      },
      update: function(patch){
        return sb.rpc("doc_update", {p_path: path, p_patch: patch || {}}).then(function(r){ if(r.error) throw toErr(r.error); });
      },
      delete: function(){
        return sb.from("docs").delete().eq("path", path).then(function(r){ if(r.error) throw toErr(r.error); });
      },
      onSnapshot: function(next, onErr){
        var alive = true;
        function load(){ ref.get().then(function(s){ if(alive) next(s); }, function(e){ if(alive && onErr) onErr(e); }); }
        load();
        var stop = listen({path: path}, load);
        return function(){ alive = false; stop(); };
      },
      collection: function(name){ return query(path + "/" + name, {}); }
    };
    return ref;
  }

  function cmp(a, b){
    if(a === b) return 0;
    if(a === undefined || a === null) return 1;
    if(b === undefined || b === null) return -1;
    return a < b ? -1 : 1;
  }
  function matches(d, w){
    var v = d[w[0]], x = w[2];
    switch(w[1]){
      case "==": return v === x; case "!=": return v !== x;
      case "<": return v < x; case "<=": return v <= x; case ">": return v > x; case ">=": return v >= x;
      case "in": return (x || []).indexOf(v) !== -1; case "not-in": return (x || []).indexOf(v) === -1;
      case "array-contains": return Array.isArray(v) && v.indexOf(x) !== -1;
    }
    return true;
  }
  function query(coll, opts){
    function withOpt(o){ return query(coll, Object.assign({}, opts, o)); }
    var q = {
      path: coll,
      where: function(f, op, v){ return withOpt({where: (opts.where || []).concat([[f, op, v]])}); },
      orderBy: function(f, dir){ return withOpt({order: [f, dir || "asc"]}); },
      limit: function(n){ return withOpt({limit: n}); },
      doc: function(id){ return doc(coll + "/" + (id || (Math.random().toString(36).slice(2, 12) + Date.now().toString(36)))); },
      add: function(data){ var r = q.doc(); return r.set(data).then(function(){ return r; }); },
      get: function(){
        return sb.from("docs").select("path,data").eq("parent", coll).limit(2000).then(function(r){
          if(r.error) throw toErr(r.error);
          var rows = (r.data || []).filter(function(row){ return (opts.where || []).every(function(w){ return matches(row.data || {}, w); }); });
          if(opts.order){
            var f = opts.order[0], desc = opts.order[1] === "desc";
            rows.sort(function(a, b){ var c = cmp((a.data || {})[f], (b.data || {})[f]); return desc ? -c : c; });
          } else rows.sort(function(a, b){ return cmp(idOf(a.path), idOf(b.path)); });
          if(opts.limit) rows = rows.slice(0, opts.limit);
          var docs = rows.map(function(row){ return {id: idOf(row.path), exists: true, data: function(){ return clone(row.data); }}; });
          return {docs: docs, size: docs.length, empty: docs.length === 0};
        });
      },
      onSnapshot: function(next, onErr){
        var alive = true;
        function load(){ q.get().then(function(s){ if(alive) next(s); }, function(e){ if(alive && onErr) onErr(e); }); }
        load();
        var stop = listen({parent: coll}, load);
        return function(){ alive = false; stop(); };
      }
    };
    return q;
  }

  var db = {doc: doc, collection: function(p){ return query(p, {}); }};
  window.claude = {use: function(name){ return authReady.then(function(){ return name === "db" ? db : null; }); }};

  // ---------- plan-change alerts (Web Push) ----------
  // A phone turns alerts on once; the trip-push function then pushes to it
  // whenever someone changes the itinerary during the trip.
  function pushCall(body){
    return authReady.then(function(){
      return fetch(SUPABASE_URL + "/functions/v1/trip-push", {method: "POST",
        headers: {"Content-Type": "application/json", "apikey": SUPABASE_KEY, "Authorization": "Bearer " + accessToken},
        body: JSON.stringify(body)});
    }).then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){ if(!r.ok) throw new Error(j.error || "Alerts aren\u2019t available right now."); return j; }); });
  }
  function b64ToBytes(s){
    s = s.replace(/-/g, "+").replace(/_/g, "/"); while(s.length % 4) s += "=";
    var raw = atob(s), out = new Uint8Array(raw.length);
    for(var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }
  var swReg = null;
  function getReg(){
    if(swReg) return Promise.resolve(swReg);
    return navigator.serviceWorker.register("/sw.js").then(function(r){ swReg = r; return navigator.serviceWorker.ready; }).then(function(){ return swReg; });
  }
  var pushSupported = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  var pushState = {on: false, checked: false};
  window.__gtPush = {
    supported: function(){ return pushSupported; },
    standalone: function(){ return !!((window.navigator && window.navigator.standalone) || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches)); },
    ios: function(){ return /iPhone|iPad|iPod/.test(navigator.userAgent || ""); },
    permission: function(){ return pushSupported ? Notification.permission : "unsupported"; },
    isOn: function(){ return pushState.on; },
    refresh: function(){
      if(!pushSupported) return Promise.resolve(false);
      return getReg().then(function(r){ return r.pushManager.getSubscription(); }).then(function(s){
        var was = pushState.on; pushState.on = !!s && Notification.permission === "granted"; pushState.checked = true;
        if(s && pushState.on) pushCall({action: "subscribe", sub: s.toJSON()}).catch(function(){});
        if(was !== pushState.on && typeof window.__gtRerender === "function") window.__gtRerender();
        return pushState.on;
      }).catch(function(){ return false; });
    },
    enable: function(){
      if(!pushSupported) return Promise.reject(new Error("This browser can\u2019t show alerts."));
      return Notification.requestPermission().then(function(p){
        if(p !== "granted") throw new Error(p === "denied" ? "Alerts are blocked for GolfTripOS in this phone\u2019s settings." : "Alerts weren\u2019t allowed.");
        return Promise.all([getReg(), pushCall({action: "vapid"})]);
      }).then(function(v){
        var reg = v[0], key = v[1].publicKey;
        return reg.pushManager.getSubscription().then(function(s){ return s || reg.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: b64ToBytes(key)}); });
      }).then(function(s){ return pushCall({action: "subscribe", sub: s.toJSON()}); }).then(function(){ pushState.on = true; return true; });
    },
    disable: function(){
      if(!pushSupported) return Promise.resolve();
      return getReg().then(function(r){ return r.pushManager.getSubscription(); }).then(function(s){
        if(!s) return;
        var ep = s.endpoint;
        return s.unsubscribe().then(function(){ return pushCall({action: "unsubscribe", endpoint: ep}).catch(function(){}); });
      }).then(function(){ pushState.on = false; });
    },
    notify: function(tripId, lines){ return pushCall({action: "notify", tripId: tripId, lines: lines}).catch(function(){}); }
  };
  if(pushSupported) authReady.then(function(){ window.__gtPush.refresh(); });

  // Hand the organizer role to another member (database permission too).
  window.__gtTransferOrganizer = function(tripId, uid){
    return authReady.then(function(){ return sb.rpc("transfer_organizer", {p_trip: tripId, p_new_uid: uid}); }).then(function(r){
      if(r.error) throw new Error(r.error.message || "Couldn\u2019t hand off the trip."); return r.data === true;
    });
  };
  // "Use on another device": a one-time code links this phone's trips and
  // name to an iPad or computer (see public.create/redeem_device_link).
  window.__gtMemberInvite = {
    mine: function(tripId){
      return authReady.then(function(){ return sb.rpc("my_invite_code", {p_trip: tripId}); })
        .then(function(r){ if(r.error) throw new Error(r.error.message || "no link"); return r.data; });
    },
    redeem: function(code){
      return authReady.then(function(){ return sb.rpc("redeem_member_invite", {p_code: code}); })
        .then(function(r){ if(r.error) throw new Error(r.error.message || "Couldn\u2019t open that link."); return r.data ? r.data : {bad: true}; });
    },
    code: function(tripId, memberUid, reset){
      return authReady.then(function(){ return sb.rpc("member_invite_code", {p_trip: tripId, p_member: memberUid, p_reset: !!reset}); })
        .then(function(r){ if(r.error) throw new Error(r.error.message || "Couldn\u2019t make the link."); return r.data; });
    }
  };
  window.__gtDeviceLink = {
    create: function(profile){
      return authReady.then(function(){ return sb.rpc("create_device_link", {p_profile: {uid: profile.uid, name: profile.name}}); })
        .then(function(r){ if(r.error) throw toErr(r.error); return r.data; });
    },
    redeem: function(code){
      return authReady.then(function(){ return sb.rpc("redeem_device_link", {p_code: code}); })
        .then(function(r){ if(r.error) throw toErr(r.error); return r.data; });
    }
  };
  window.__gtFeedback = function(f){
    return sb.from("feedback").insert({name: f.name || null, message: f.message, page: f.page || null,
      user_agent: (navigator.userAgent || "").slice(0, 300)}).then(function(r){ if(r.error) throw toErr(r.error); });
  };
})();
