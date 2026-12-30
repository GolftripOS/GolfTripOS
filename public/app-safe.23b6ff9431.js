// The Lanche: keep the top of each screen clear of the iPhone status bar (Dec 30, 2026).
// Some iOS versions report env(safe-area-inset-top) as 0 in Home Screen apps while still
// drawing the page under the status bar, which hid the header title and Back arrow.
// In a Home Screen app on a phone, the header now gets at least 64px (about 59pt after the
// 0.92 zoom) of top room, unless the page already starts below the status bar.
(function(){
  try{
    var css = '@media (max-width:500px) and (display-mode: standalone){' +
      'html:not(.gt-belowbar) .header{padding-top:calc(12px + max(env(safe-area-inset-top,0px) / .92, 64px)) !important;}' +
      'html:not(.gt-belowbar) .play .header{padding-top:calc(10px + max(env(safe-area-inset-top,0px) / .92, 64px)) !important;}' +
      'html:not(.gt-belowbar) .pv-top{padding-top:calc(12px + max(env(safe-area-inset-top,0px), 59px)) !important;}' +
      '.header .iconbtn{width:40px;height:40px;}' +
      '}';
    var st = document.createElement('style');
    st.id = 'gt-safe-top';
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
    function check(){
      var standalone = window.navigator.standalone === true ||
        (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
      if(!standalone) return;
      var portrait = window.innerHeight >= window.innerWidth;
      var gap = (portrait ? screen.height : screen.width) - window.innerHeight;
      // A gap of 30px or more means iOS already put the page below the status bar.
      document.documentElement.classList.toggle('gt-belowbar', gap >= 30);
    }
    check();
    window.addEventListener('resize', check);
    window.addEventListener('orientationchange', function(){ setTimeout(check, 300); });
    window.__gtSafe = {ok: true};
  }catch(e){ window.__gtSafe = {error: String(e)}; }
})();
