/* GolfTripOS service worker: shows "plans changed" alerts. */
self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("push", function(e){
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch(err){ d = {body: e.data ? e.data.text() : ""}; }
  e.waitUntil(self.registration.showNotification(d.title || "GolfTripOS", {
    body: d.body || "Your trip plans changed.",
    tag: d.tag || "golftripos", renotify: true,
    icon: "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app/icons/icon-192.png",
    badge: "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app/icons/icon-192.png",
    data: {url: d.url || "/"}
  }));
});
self.addEventListener("notificationclick", function(e){
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || "/";
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(function(list){
    for(var i = 0; i < list.length; i++){ if("focus" in list[i]){ list[i].navigate(url); return list[i].focus(); } }
    return self.clients.openWindow(url);
  }));
});
