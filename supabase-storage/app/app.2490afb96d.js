(function(){
  "use strict";

  // Leaflet's stock CSS ships a base64-encoded "path guessing" background
  // image it uses to auto-detect where its marker icon PNGs live relative
  // to the loaded stylesheet. That heuristic doesn't resolve to anything
  // useful once the icons themselves are inlined as data: URIs (no real
  // folder path to guess), so point the default icon at the same inlined
  // bytes directly instead of relying on auto-detection.
  if(typeof L !== "undefined" && L.Icon && L.Icon.Default){
    L.Icon.Default.mergeOptions({
      iconUrl: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAApCAYAAADAk4LOAAAFgUlEQVR4Aa1XA5BjWRTN2oW17d3YaZtr2962HUzbDNpjszW24mRt28p47v7zq/bXZtrp/lWnXr337j3nPCe85NcypgSFdugCpW5YoDAMRaIMqRi6aKq5E3YqDQO3qAwjVWrD8Ncq/RBpykd8oZUb/kaJutow8r1aP9II0WmLKLIsJyv1w/kqw9Ch2MYdB++12Onxee/QMwvf4/Dk/Lfp/i4nxTXtOoQ4pW5Aj7wpici1A9erdAN2OH64x8OSP9j3Ft3b7aWkTg/Fm91siTra0f9on5sQr9INejH6CUUUpavjFNq1B+Oadhxmnfa8RfEmN8VNAsQhPqF55xHkMzz3jSmChWU6f7/XZKNH+9+hBLOHYozuKQPxyMPUKkrX/K0uWnfFaJGS1QPRtZsOPtr3NsW0uyh6NNCOkU3Yz+bXbT3I8G3xE5EXLXtCXbbqwCO9zPQYPRTZ5vIDXD7U+w7rFDEoUUf7ibHIR4y6bLVPXrz8JVZEql13trxwue/uDivd3fkWRbS6/IA2bID4uk0UpF1N8qLlbBlXs4Ee7HLTfV1j54APvODnSfOWBqtKVvjgLKzF5YdEk5ewRkGlK0i33Eofffc7HT56jD7/6U+qH3Cx7SBLNntH5YIPvODnyfIXZYRVDPqgHtLs5ABHD3YzLuespb7t79FY34DjMwrVrcTuwlT55YMPvOBnRrJ4VXTdNnYug5ucHLBjEpt30701A3Ts+HEa73u6dT3FNWwflY86eMHPk+Yu+i6pzUpRrW7SNDg5JHR4KapmM5Wv2E8Tfcb1HoqqHMHU+uWDD7zg54mz5/2BSnizi9T1Dg4QQXLToGNCkb6tb1NU+QAlGr1++eADrzhn/u8Q2YZhQVlZ5+CAOtqfbhmaUCS1ezNFVm2imDbPmPng5wmz+gwh+oHDce0eUtQ6OGDIyR0uUhUsoO3vfDmmgOezH0mZN59x7MBi++WDL1g/eEiU3avlidO671bkLfwbw5XV2P8Pzo0ydy4t2/0eu33xYSOMOD8hTf4CrBtGMSoXfPLchX+J0ruSePw3LZeK0juPJbYzrhkH0io7B3k164hiGvawhOKMLkrQLyVpZg8rHFW7E2uHOL888IBPlNZ1FPzstSJM694fWr6RwpvcJK60+0HCILTBzZLFNdtAzJaohze60T8qBzyh5ZuOg5e7uwQppofEmf2++DYvmySqGBuKaicF1blQjhuHdvCIMvp8whTTfZzI7RldpwtSzL+F1+wkdZ2TBOW2gIF88PBTzD/gpeREAMEbxnJcaJHNHrpzji0gQCS6hdkEeYt9DF/2qPcEC8RM28Hwmr3sdNyht00byAut2k3gufWNtgtOEOFGUwcXWNDbdNbpgBGxEvKkOQsxivJx33iow0Vw5S6SVTrpVq11ysA2Rp7gTfPfktc6zhtXBBC+adRLshf6sG2RfHPZ5EAc4sVZ83yCN00Fk/4kggu40ZTvIEm5g24qtU4KjBrx/BTTH8ifVASAG7gKrnWxJDcU7x8X6Ecczhm3o6YicvsLXWfh3Ch1W0k8x0nXF+0fFxgt4phz8QvypiwCCFKMqXCnqXExjq10beH+UUA7+nG6mdG/Pu0f3LgFcGrl2s0kNNjpmoJ9o4B29CMO8dMT4Q5ox8uitF6fqsrJOr8qnwNbRzv6hSnG5wP+64C7h9lp30hKNtKdWjtdkbuPA19nJ7Tz3zR/ibgARbhb4AlhavcBebmTHcFl2fvYEnW0ox9xMxKBS8btJ+KiEbq9zA4RthQXDhPa0T9TEe69gWupwc6uBUphquXgf+/FrIjweHQS4/pduMe5ERUMHUd9xv8ZR98CxkS4F2n3EUrUZ10EYNw7BWm9x1GiPssi3GgiGRDKWRYZfXlON+dfNbM+GgIwYdwAAAAASUVORK5CYII=",
      iconRetinaUrl: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAABSCAMAAAAhFXfZAAAC91BMVEVMaXEzeak2f7I4g7g3g7cua5gzeKg8hJo3grY4g7c3grU0gLI2frE0daAubJc2gbQwd6QzeKk2gLMtd5sxdKIua5g1frA2f7IydaM0e6w2fq41fK01eqo3grgubJgta5cxdKI1f7AydaQydaMxc6EubJgvbJkwcZ4ubZkwcJwubZgubJcydqUydKIxapgubJctbJcubZcubJcvbJYubJcvbZkubJctbJctbZcubJg2f7AubJcrbZcubJcubJcua5g3grY0fq8ubJcubJdEkdEwhsw6i88vhswuhcsuhMtBjMgthMsrg8srgss6is8qgcs8i9A9iMYtg8spgcoogMo7hcMngMonf8olfso4gr8kfck5iM8jfMk4iM8he8k1fro7itAgesk2hs8eecgzfLcofssdeMg0hc4cd8g2hcsxeLQbdsgZdcgxeLImfcszhM0vda4xgckzhM4xg84wf8Yxgs4udKsvfcQucqhUndROmdM1fK0wcZ8vb5w0eqpQm9MzeKhXoNVcpdYydKNWn9VZotVKltJFjsIwcJ1Rms9OlslLmtH///8+kc9epdYzd6dbo9VHkMM2f7FHmNBClM8ydqVcpNY9hro3gLM9hLczealQmcw3fa46f7A8gLMxc6I3eagyc6FIldJMl9JSnNRSntNNl9JPnNJFi75UnM9ZodVKksg8kM45jc09e6ZHltFBk883gbRBh7pDk9EwcaBzn784g7dKkcY2i81Om9M7j85Llc81is09g7Q4grY/j9A0eqxKmdFFltBEjcXf6fFImdBCiLxJl9FGlNFBi78yiMxVndEvbpo6js74+vx+psPP3+o/ks5HkcpGmNCjwdZCkNDM3ehYoNJEls+lxNkxh8xHks0+jdC1zd5Lg6r+/v/H2ufz9/o3jM3t8/edvdM/k89Th61OiLBSjbZklbaTt9BfptdjmL1AicBHj8hGk9FAgK1dkLNTjLRekrdClc/k7fM0icy0y9tgp9c4jc2NtM9Dlc8zicxeXZn3AAAAQ3RSTlMAHDdTb4yPA+LtnEQmC4L2EmHqB7XA0d0sr478x4/Yd5i1zOfyPkf1sLVq4Nh3FvjxopQ2/STNuFzUwFIwxKaejILpIBEV9wAABhVJREFUeF6s1NdyFEcYBeBeoQIhRAkLlRDGrhIgY3BJL8CVeKzuyXFzzjkn5ZxzzuScg3PO8cKzu70JkO0LfxdTU//pM9vTu7Xgf6KqOVTb9X7toRrVEfBf1HTVjZccrT/2by1VV928Yty9ZbVuucdz90frG8DBjl9pVApbOstvmMuvVgaNXSfAAd6pGxpy6yxf5ph43pS/4f3uoaGm2rdu72S9xzOvMymkZFq/ptDrk90mhW7e4zl7HLzhxGWPR20xmSxJ/VqldG5m9XhaVOA1DadsNh3Pu5L2N6QtPO/32JpqQBVVk20oy/Pi2s23WEvyfHbe1thadVQttvm7Llf65gGmXK67XtupyoM7HQhmXdLS8oGWJNeOJ3C5fG5XCEJnkez3/oFdsvgJ4l2ANZwhrJKk/7OSXa+3Vw2WJMlKnGkobouYk6T0TyX30klOUnTD9HJ5qpckL3EW/w4XF3Xd0FGywXUrstrclVsqz5Pd/sXFYyDnPdrLcQODmGOK47IZb4CmibmMn+MYRzFZ5jg33ZL/EJrWcszHmANy3ARBK/IXtciJy8VsitPSdE3uuHxzougojcUdr8/32atnz/ev3f/K5wtpxUTpcaI45zusVDpYtZi+jg0oU9b3x74h7+n9ABvYEZeKaVq0sh0AtLKsFtqNBdeT0MrSzwwlq9+x6xAO4tgOtSzbCjrNQQiNvQUbUEubvzBUeGw26yDCsRHCoLkTHDa7IdOLIThs/gHvChszh2CimE8peRs47cxANI0lYNB5y1DljpOF0IhzBDPOZnDOqYYbeGKECbPzWnXludPphw5c2YBq5zlwXphIbO4VDCZ0gnPfUO1TwZoYwAs2ExPCedAu9DAjfQUjzITQb3jNj0KG2Sgt6BHaQUdYzWz+XmBktOHwanXjaSTcwwziBcuMOtwBmqPrTOxFQR/DRKKPqyur0aiW6cULYsx6tBm0jXpR/AUWR6HRq9WVW6MRhIq5jLyjbaCTDCijyYJNpCajdyobP/eTw0iexBAKkJ3gA5KcQb2zBXsIBckn+xVv8jkZSaEFHE+jFEleAEfayRU0MouNoBmB/L50Ai/HSLIHxcrpCvnhSQAuakKp2C/YbCylJjXRVy/z3+Kv/RrNcCo+WUzlVEhzKffnTQnxeN9fWF88fiNCUdSTsaufaChKWInHeysygfpIqagoakW+vV20J8uyl6TyNKEZWV4oRSPyCkWpgOLSbkCObT8o2r6tlG58HQquf6O0v50tB7JM7F4EORd2dx/K0w/KHsVkLPaoYrwgP/y7krr3SSMA4zj+OBgmjYkxcdIJQyQRKgg2viX9Hddi9UBb29LrKR7CVVEEEXWojUkXNyfTNDE14W9gbHJNuhjDettN3ZvbOvdOqCD3Jp/9l+/wJE+9PkYGjx/fqkys3S2rMozM/o2106rfMUINo6hVqz+eu/hd1c4xTg0TAfy5kV+4UG6+IthHTU9woWmxuKNbTfuCSfovBCxq7EtHqvYL4Sm6F8GVxsSXHMQ07TOi1DKtZxjWaaIyi4CXWjxPccUw8WVbMYY5wxC1mzEyXMJWkllpRloi+Kkoq69sxBTlElF6aAxYUbjXNlhlDZilDnM4U5SlN5biRsRHnbx3mbeWjEh4mEyiuJDl5XcWVmX5GvNkFgLWZM5qwsop4/AWfLhU1cR7k1VVvcYCWRkOI6Xy5gmnphCYIkvzuNYzHzosq2oNk2RtSs8khfUOfHIDgR6ysYBaMpl4uEgk2U/oJTs9AaTSwma7dT69geAE2ZpEjUsn2ieJNHeKfrI3EcAGJ2ZaNgVuC8EBctCLc57P5u5led6IOBkIYkuQMrmmjChs4VkfOerHqSBkPzZlhe06RslZ3zMjk2sscqKwY0RcjKK+LWbzd7KiHhkncs/siFJ+V5eXxD34B8nVuJEpGJNmxN2gH3vSvp7J70tF+D1Ej8qUJD1TkErAND2GZwTFg/LubvmgiBG3SOvdlsqFQrkEzJCL1rstlnVFROixZoDDSuXQFHESwVGlcuQcMb/b42NgjLowh5MTDFE3vNB5qStRIErdCQEh6pLPR92anSUb/wAIhldAaDMpGgAAAABJRU5ErkJggg==",
      shadowUrl: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAApCAQAAAACach9AAACMUlEQVR4Ae3ShY7jQBAE0Aoz/f9/HTMzhg1zrdKUrJbdx+Kd2nD8VNudfsL/Th///dyQN2TH6f3y/BGpC379rV+S+qqetBOxImNQXL8JCAr2V4iMQXHGNJxeCfZXhSRBcQMfvkOWUdtfzlLgAENmZDcmo2TVmt8OSM2eXxBp3DjHSMFutqS7SbmemzBiR+xpKCNUIRkdkkYxhAkyGoBvyQFEJEefwSmmvBfJuJ6aKqKWnAkvGZOaZXTUgFqYULWNSHUckZuR1HIIimUExutRxwzOLROIG4vKmCKQt364mIlhSyzAf1m9lHZHJZrlAOMMztRRiKimp/rpdJDc9Awry5xTZCte7FHtuS8wJgeYGrex28xNTd086Dik7vUMscQOa8y4DoGtCCSkAKlNwpgNtphjrC6MIHUkR6YWxxs6Sc5xqn222mmCRFzIt8lEdKx+ikCtg91qS2WpwVfBelJCiQJwvzixfI9cxZQWgiSJelKnwBElKYtDOb2MFbhmUigbReQBV0Cg4+qMXSxXSyGUn4UbF8l+7qdSGnTC0XLCmahIgUHLhLOhpVCtw4CzYXvLQWQbJNmxoCsOKAxSgBJno75avolkRw8iIAFcsdc02e9iyCd8tHwmeSSoKTowIgvscSGZUOA7PuCN5b2BX9mQM7S0wYhMNU74zgsPBj3HU7wguAfnxxjFQGBE6pwN+GjME9zHY7zGp8wVxMShYX9NXvEWD3HbwJf4giO4CFIQxXScH1/TM+04kkBiAAAAAElFTkSuQmCC",
      iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
    });
  }

  // ---------- utils ----------
  function esc(s){
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  function genId(prefix){
    return prefix + "_" + Math.random().toString(36).slice(2,9) + Date.now().toString(36).slice(-4);
  }
  function nowIso(){ return new Date().toISOString(); }
  function initials(name){
    if(!name) return "?";
    var parts = name.trim().split(/\s+/).filter(Boolean);
    if(parts.length === 0) return "?";
    if(parts.length === 1) return parts[0].slice(0,2).toUpperCase();
    return (parts[0][0] + parts[parts.length-1][0]).toUpperCase();
  }
  function fmtDate(d){
    if(!d) return "";
    var dt = new Date(d + "T00:00:00");
    if(isNaN(dt.getTime())) return d;
    return dt.toLocaleDateString(undefined, {month:"short", day:"numeric"});
  }
  function fmtDateRange(start,end){
    if(!start && !end) return "Dates TBD";
    if(start && !end) return fmtDate(start);
    if(start && end) return fmtDate(start) + "–" + fmtDate(end);
    return "";
  }
  function daysUntil(dateStr){
    if(!dateStr) return null;
    var target = new Date(dateStr + "T00:00:00");
    if(isNaN(target.getTime())) return null;
    var today = new Date(); today.setHours(0,0,0,0);
    var diff = Math.round((target - today) / 86400000);
    return diff;
  }
  // Parses a free-form itinerary time string ("8:00 AM", "8:00AM", "14:30",
  // "8 PM") into minutes-since-midnight for sorting. Returns null when the
  // text can't be parsed as a time (including blank), so callers can push
  // untimed items to the end instead of guessing.
  function parseTimeToMinutes(t){
    if(!t) return null;
    // Also accept times typed without the colon ("915 AM", "1000am") and
    // "a.m."/"p.m." spellings, which the old free-text box let through.
    var s = String(t).trim().replace(/([AaPp])\.?\s*[Mm]\.?$/, "$1M").replace(/^(\d{1,2})[.h](\d{2})/, "$1:$2");
    s = s.replace(/^(\d{1,2})([0-5]\d)(?=\s*[AaPp][Mm]$|$)/, "$1:$2");
    var m = s.match(/^(\d{1,2})(?::([0-5]\d))?\s*([AaPp][Mm])?$/);
    if(!m) return null;
    var hour = parseInt(m[1], 10);
    var minute = m[2] ? parseInt(m[2], 10) : 0;
    var ampm = m[3] ? m[3].toUpperCase() : null;
    if(ampm){
      if(hour < 1 || hour > 12) return null;
      if(ampm === "PM" && hour !== 12) hour += 12;
      if(ampm === "AM" && hour === 12) hour = 0;
    } else if(hour > 23){
      return null;
    }
    return hour * 60 + minute;
  }
  // Splits a stored time string back into {digits, ampm} for prefilling the
  // edit form — normalizes any parseable time (including legacy 24-hour
  // strings) into 12-hour "H:MM" + AM/PM. Unparseable text is dumped as-is
  // into digits so the person can see and fix it.
  function splitTimeParts(t){
    var mins = parseTimeToMinutes(t);
    if(mins === null) return {digits: t || "", ampm: "AM"};
    var hour24 = Math.floor(mins / 60), minute = mins % 60;
    var ampm = hour24 >= 12 ? "PM" : "AM";
    var hour12 = hour24 % 12; if(hour12 === 0) hour12 = 12;
    var digits = hour12 + ":" + (minute < 10 ? "0" + minute : minute);
    return {digits: digits, ampm: ampm};
  }
  // Hour / minute / AM-PM picker for itinerary items. Hours are a simple
  // scroll list (1-12), minutes come in 15-minute steps with a fixed ":"
  // between them. A legacy minute that isn't on the 15s is kept as an
  // extra option so editing an old item doesn't silently change its time.
  // Shows an itinerary time the same way everywhere ("9:15 AM"), fixing
  // up older entries saved without a colon. Unreadable text is shown as-is.
  function itemTimeLabel(t){
    if(!t) return "";
    var p = splitTimeParts(t);
    return parseTimeToMinutes(t) === null ? String(t) : p.digits + " " + p.ampm;
  }
  function timePickerHtml(prefix, id, t){
    var p = t ? splitTimeParts(t) : {digits: "", ampm: "AM"};
    var mm = String(p.digits).match(/^(\d{1,2}):(\d{2})$/);
    var hr = mm ? String(parseInt(mm[1], 10)) : "", mn = mm ? mm[2] : "00";
    var sel = 'class="field" style="flex:0 0 auto;width:auto;min-width:0;padding-left:8px;padding-right:22px;"';
    var hours = '<option value=""' + (hr ? '' : ' selected') + '>Time</option>';
    for(var x = 1; x <= 12; x++) hours += '<option value="' + x + '"' + (String(x) === hr ? ' selected' : '') + '>' + x + '</option>';
    var mins = ["00","15","30","45"]; if(mins.indexOf(mn) < 0) mins.push(mn);
    var minOpts = mins.map(function(v){ return '<option value="' + v + '"' + (v === mn ? ' selected' : '') + '>' + v + '</option>'; }).join("");
    return '<span class="gt-timepick" style="display:inline-flex;align-items:center;gap:4px;flex:0 0 auto;">' +
      '<select ' + sel + ' id="' + prefix + '-hour-' + id + '" aria-label="Hour">' + hours + '</select>' +
      '<span style="font-weight:700;color:var(--text-secondary);">:</span>' +
      '<select ' + sel + ' id="' + prefix + '-min-' + id + '" aria-label="Minutes">' + minOpts + '</select>' +
      '<select ' + sel + ' id="' + prefix + '-ampm-' + id + '" aria-label="AM or PM">' +
        '<option value="AM"' + (p.ampm === "AM" ? ' selected' : '') + '>AM</option>' +
        '<option value="PM"' + (p.ampm === "PM" ? ' selected' : '') + '>PM</option>' +
      '</select></span>';
  }
  function readTimePicker(prefix, id){
    var hEl = document.getElementById(prefix + "-hour-" + id);
    var mEl = document.getElementById(prefix + "-min-" + id);
    var aEl = document.getElementById(prefix + "-ampm-" + id);
    var hr = hEl && hEl.value;
    if(!hr) return "";
    return hr + ":" + ((mEl && mEl.value) || "00") + " " + ((aEl && aEl.value) || "AM");
  }
  // Returns a day's items in chronological order regardless of the order
  // they were added in; items with no time (or a time we can't parse) sort
  // to the end, keeping their relative order. Used anywhere itinerary items
  // are listed (the Itinerary tab's day cards and the Overview preview).
  function sortItemsByTime(items){
    return (items || []).slice().sort(function(a, b){
      var ma = parseTimeToMinutes(a.time), mb = parseTimeToMinutes(b.time);
      if(ma === null && mb === null) return 0;
      if(ma === null) return 1;
      if(mb === null) return -1;
      return ma - mb;
    });
  }
  function storage_get(key){
    try{ var v = window.localStorage.getItem(key); return v ? JSON.parse(v) : null; }catch(e){ return null; }
  }
  function storage_set(key, val){
    try{ window.localStorage.setItem(key, JSON.stringify(val)); }catch(e){ /* ignore */ }
  }

  // ---------- destination spelling ----------
  // GolfTripOS launches Myrtle Beach-only, and people type the name every
  // way imaginable ("Myrtle Beech", "Mrytle Beach", "myrtle bch"...). Any
  // typed destination whose place part is a close misspelling of "Myrtle
  // Beach" (or "North Myrtle Beach") is corrected to the proper spelling
  // everywhere it's shown, searched, or saved; anything else is left alone.
  function editDistance(a, b){
    var m = a.length, n = b.length, prev = [], cur, i, j;
    for(j = 0; j <= n; j++) prev[j] = j;
    for(i = 1; i <= m; i++){
      cur = [i];
      for(j = 1; j <= n; j++){
        cur[j] = Math.min(prev[j] + 1, cur[j-1] + 1, prev[j-1] + (a[i-1] === b[j-1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }
  function normalizeDestination(raw){
    var text = String(raw == null ? "" : raw).trim();
    if(!text) return text;
    var parts = text.split(",");
    var place = parts[0].trim();
    var rest = parts.slice(1).join(",").trim();
    var key = place.toLowerCase().replace(/[^a-z ]/g, "").replace(/\s+/g, " ").replace(/\bbch\b/, "beach").trim();
    var fixed = null;
    if(key === "myrtle beach" || editDistance(key, "myrtle beach") <= 3) fixed = "Myrtle Beach";
    else if(key === "north myrtle beach" || editDistance(key, "north myrtle beach") <= 3) fixed = "North Myrtle Beach";
    if(!fixed) return text;
    return fixed + (rest ? ", " + rest : ", SC");
  }

  // ---------- destination course directories ----------
  // Curated, real place lists for popular golf-trip destinations, used to
  // power quick-pick dropdowns when adding itinerary items. Each entry is
  // {name, url} so the resulting itinerary item can link straight to the
  // real site. Keyed by a lowercase substring matched against the trip's
  // destination field. Sources: myrtlebeachgolf.com/courses/ (courses),
  // myrtlebeachgolf.com/hotels-lodging/ (lodging), myrtlebeachgolf.com's
  // "local favorite restaurants" roundup plus each restaurant's own site
  // (restaurants).
  var COURSE_DIRECTORIES = [
    {matches: "myrtle beach",
      courses: [
        {name:"Legends Heathland", url:"https://myrtlebeachgolf.com/golf-course/legends-heathland/"},
        {name:"Legends Moorland", url:"https://myrtlebeachgolf.com/golf-course/legends-moorland/"},
        {name:"Legends Parkland", url:"https://myrtlebeachgolf.com/golf-course/legends-parkland/"},
        {name:"Oyster Bay Golf Links", url:"https://myrtlebeachgolf.com/golf-course/oyster-bay-golf/"},
        {name:"Aberdeen Country Club", url:"https://myrtlebeachgolf.com/golf-course/aberdeen-country-club/"},
        {name:"Arcadian Shores Golf Club", url:"https://myrtlebeachgolf.com/golf-course/arcadian-shores/"},
        {name:"Arrowhead Country Club", url:"https://myrtlebeachgolf.com/golf-course/arrowhead-country-club/"},
        {name:"Azalea Sands Golf Club", url:"https://myrtlebeachgolf.com/golf-course/azalea-sands-golf-club/"},
        {name:"Barefoot Resort – Dye Course", url:"https://myrtlebeachgolf.com/golf-course/barefoot-resort-dye/"},
        {name:"Barefoot Resort – Fazio Course", url:"https://myrtlebeachgolf.com/golf-course/barefoot-resort-fazio/"},
        {name:"Barefoot Resort – Love Course", url:"https://myrtlebeachgolf.com/golf-course/barefoot-resort-love/"},
        {name:"Barefoot Resort – Norman Course", url:"https://myrtlebeachgolf.com/golf-course/barefoot-resort-norman/"},
        {name:"Beachwood Golf Club", url:"https://myrtlebeachgolf.com/golf-course/beachwood/"},
        {name:"Blackmoor Golf Club", url:"https://myrtlebeachgolf.com/golf-course/blackmoor-golf-club/"},
        {name:"Burning Ridge Golf Club", url:"https://myrtlebeachgolf.com/golf-course/burning-ridge-golf-club/"},
        {name:"Crow Creek Golf Club", url:"https://myrtlebeachgolf.com/golf-course/crow-creek-golf-club-nc/"},
        {name:"Colonial Charters Golf Club", url:"https://myrtlebeachgolf.com/golf-course/colonial-charters-golf-club/"},
        {name:"Crown Park Golf Club", url:"https://myrtlebeachgolf.com/golf-course/crown-park/"},
        {name:"Eagle Nest Golf Club", url:"https://myrtlebeachgolf.com/golf-course/eagle-nest-golf-club/"},
        {name:"Founders Club at Pawleys Island", url:"https://myrtlebeachgolf.com/golf-course/founders-club/"},
        {name:"Glen Dornoch Waterway Golf Links", url:"https://myrtlebeachgolf.com/golf-course/glen-dornoch-golf-links/"},
        {name:"Grande Dunes Resort Club", url:"https://myrtlebeachgolf.com/golf-course/grande-dunes-resort-club/"},
        {name:"Hackler Course", url:"https://myrtlebeachgolf.com/golf-course/hackler-course/"},
        {name:"Heritage Club", url:"https://myrtlebeachgolf.com/golf-course/heritage-club/"},
        {name:"International Club of Myrtle Beach", url:"https://myrtlebeachgolf.com/golf-course/international-club/"},
        {name:"Pawleys Plantation Golf & Country Club", url:"https://myrtlebeachgolf.com/golf-course/pawleys-plantation/"},
        {name:"Myrtle Beach National - West Course", url:"https://myrtlebeachgolf.com/golf-course/mbn-west/"},
        {name:"Panthers Run Golf Links", url:"https://myrtlebeachgolf.com/golf-course/panthers-run-golf-links/"},
        {name:"River Hills Golf & Country Club", url:"https://myrtlebeachgolf.com/golf-course/river-hills-country-club/"},
        {name:"River Club", url:"https://myrtlebeachgolf.com/golf-course/river-club-golf-course/"},
        {name:"Sea Trail – Rees Jones Course", url:"https://myrtlebeachgolf.com/golf-course/sea-trail-jones/"},
        {name:"Sea Trail – Maples Course", url:"https://myrtlebeachgolf.com/golf-course/sea-trail-maples/"},
        {name:"TPC Myrtle Beach", url:"https://myrtlebeachgolf.com/golf-course/tpc-of-myrtle-beach/"},
        {name:"Whispering Pines Golf Course", url:"https://myrtlebeachgolf.com/golf-course/whispering-pines/"},
        {name:"Wild Wing Plantation – Avocet Course", url:"https://myrtlebeachgolf.com/golf-course/wild-wing-avocet/"},
        {name:"Willbrook Plantation Golf Club", url:"https://myrtlebeachgolf.com/golf-course/willbrook-plantation/"},
        {name:"Wizard Golf Club", url:"https://myrtlebeachgolf.com/golf-course/wizard-golf-club/"},
        {name:"World Tour Golf Links", url:"https://myrtlebeachgolf.com/golf-course/world-tour-golf-links/"},
        {name:"Wedgefield Country Club", url:"https://myrtlebeachgolf.com/golf-course/wedgefield-country-club/"},
        {name:"Caledonia Golf & Fish Club", url:"https://myrtlebeachgolf.com/golf-course/caledonia-golf-fish-club/"},
        {name:"Diamondback Golf Club", url:"https://myrtlebeachgolf.com/golf-course/diamondback/"},
        {name:"Dunes Golf and Beach Club", url:"https://myrtlebeachgolf.com/golf-course/dunes-golf-club/"},
        {name:"Long Bay Golf Club", url:"https://myrtlebeachgolf.com/golf-course/long-bay-club/"},
        {name:"Litchfield Country Club", url:"https://myrtlebeachgolf.com/golf-course/litchfield-country-club/"},
        {name:"Lions Paw Golf Links", url:"https://myrtlebeachgolf.com/golf-course/lions-paw-golf-links/"},
        {name:"Leopards Chase Golf Club", url:"https://myrtlebeachgolf.com/golf-course/leopards-chase/"},
        {name:"Lockwood Folly", url:"https://myrtlebeachgolf.com/golf-course/lockwood-folly-country-club/"},
        {name:"Man O War Golf Club", url:"https://myrtlebeachgolf.com/golf-course/man-o-war-golf-club/"},
        {name:"Meadowlands Golf Club", url:"https://myrtlebeachgolf.com/golf-course/meadowlands-golf-club/"},
        {name:"Myrtle Beach National - Kings North", url:"https://myrtlebeachgolf.com/golf-course/mbn-kings-north/"},
        {name:"Myrtle Beach National - South Creek", url:"https://myrtlebeachgolf.com/golf-course/mbn-southcreek/"},
        {name:"Myrtlewood Golf Club - Palmetto Course", url:"https://myrtlebeachgolf.com/golf-course/myrtlewood-palmetto/"},
        {name:"The Pearl Golf Links", url:"https://myrtlebeachgolf.com/golf-course/the-pearl-golf-links/"},
        {name:"Prestwick Country Club", url:"https://myrtlebeachgolf.com/golf-course/prestwick-country-club/"},
        {name:"Rivers Edge Golf Club", url:"https://myrtlebeachgolf.com/golf-course/rivers-edge-golf-club/"},
        {name:"Sea Trail – Byrd Course", url:"https://myrtlebeachgolf.com/golf-course/sea-trail-bryd/"},
        {name:"Sandpiper Bay Golf & Country Club", url:"https://myrtlebeachgolf.com/golf-course/sandpiper-bay/"},
        {name:"Shaftesbury Glen", url:"https://myrtlebeachgolf.com/golf-course/shaftesbury-glen/"},
        {name:"Tidewater Golf Club", url:"https://myrtlebeachgolf.com/golf-course/tidewater-plantation/"},
        {name:"Tigers Eye Golf Links", url:"https://myrtlebeachgolf.com/golf-course/tigers-eye-golf-links/"},
        {name:"Thistle Golf Club", url:"https://myrtlebeachgolf.com/golf-course/thistle-golf-club/"},
        {name:"Tradition Club", url:"https://myrtlebeachgolf.com/golf-course/tradition-golf-club/"},
        {name:"True Blue Golf Club", url:"https://myrtlebeachgolf.com/golf-course/true-blue-golf-club/"},
        {name:"Wachesaw East Golf Club", url:"https://myrtlebeachgolf.com/golf-course/wachesaw-east/"},
        {name:"Pine Lakes Country Club", url:"https://myrtlebeachgolf.com/golf-course/pine-lakes-country-club/"},
        {name:"Myrtlewood Golf Club - PineHills Course", url:"https://myrtlebeachgolf.com/golf-course/myrtlewood-pinehills-golf-course-myrtlewood-palmetto/"}
      ],
      restaurants: [
        {name:"Hot Fish Club", url:"https://hotfishclub.com/"},
        {name:"Sunset Prime at Sea Trail", url:"https://seatrail.com/sunset-prime/"},
        {name:"55 Bistro at Sea Trail", url:"https://seatrail.com/55-bistro-bar/"},
        {name:"NY Prime", url:"https://newyorkprime.com/"},
        {name:"Ciao", url:"https://www.ciaomyrtlebeach.com/"},
        {name:"Luigi's", url:"https://www.luigismyrtlebeach.com/"},
        {name:"Rivertown Bistro", url:"https://www.rivertownbistro.com/"},
        {name:"Crooked Hammock Brewery", url:"https://www.crookedhammockbrewery.com/"},
        {name:"Boardwalk Billy's", url:"https://boardwalkbillysnmb.com/"},
        {name:"Flamingo Grill", url:"https://flamingogrill.com/"},
        {name:"Bistro 217", url:"https://www.bistro217.com/"},
        {name:"O.A.K. Prime", url:"https://www.oakprimekitchenandbar.com/"},
        {name:"Fuddruckers", url:"https://www.fuddruckers.com/"},
        {name:"Loco Gecko", url:"https://locogecko.com/"},
        {name:"Inlet Crab House and Raw Bar", url:"https://inletcrabhouseandrawbar.com/"}
      ],
      lodging: [
        {name:"Caribbean Resort & Villas", url:"https://myrtlebeachgolf.com/hotel/caribbean-resort-villas/"},
        {name:"Grande Cayman Resort", url:"https://myrtlebeachgolf.com/hotel/grand-cayman-resort/"},
        {name:"North Beach Resort & Villas", url:"https://myrtlebeachgolf.com/hotel/north-beach-plantation/"},
        {name:"Myrtlewood Villas", url:"https://myrtlebeachgolf.com/hotel/myrtlewood-villas/"},
        {name:"Ocean Reef Resort", url:"https://myrtlebeachgolf.com/hotel/ocean-reef-resort/"},
        {name:"The Strand", url:"https://myrtlebeachgolf.com/hotel/the-strand/"},
        {name:"Paradise Resort", url:"https://myrtlebeachgolf.com/hotel/paradise-resort/"},
        {name:"Grand Villas at World Tour Golf Resort", url:"https://myrtlebeachgolf.com/hotel/world-tour-villas/"},
        {name:"The Breakers Resort", url:"https://myrtlebeachgolf.com/hotel/breakers-resort/"},
        {name:"Bay View Resort", url:"https://myrtlebeachgolf.com/hotel/bay-view-resort/"},
        {name:"Compass Cove Oceanfront Resort", url:"https://myrtlebeachgolf.com/hotel/compass-cove-oceanfront-resort/"},
        {name:"Sea Trail Villas", url:"https://myrtlebeachgolf.com/hotel/sea-trail-villas/"},
        {name:"Dye Club Cottages", url:"https://myrtlebeachgolf.com/hotel/dye-club-cottages/"},
        {name:"Barefoot Resort Golf & Yacht Club Villas", url:"https://myrtlebeachgolf.com/hotel/barefoot-resort-yatch-club-villas/"},
        {name:"Barefoot Resort Golf Villas", url:"https://myrtlebeachgolf.com/hotel/barefoot-resort-golf-villas/"},
        {name:"Litchfield Beach and Golf Resort", url:"https://myrtlebeachgolf.com/hotel/litchfield-beach-and-golf-resort/"},
        {name:"River Oaks Resort Villas", url:"https://myrtlebeachgolf.com/hotel/river-oaks-resort-vills/"}
      ]
    },
    {matches: "hilton head",
      courses: [
        {name:"Harbour Town Golf Links", url:"https://www.seapines.com/golf/harbour-town-golf-links.aspx"},
        {name:"Heron Point by Pete Dye", url:"https://www.seapines.com/golf/courses/heron-point-by-pete-dye"},
        {name:"Atlantic Dunes by Davis Love III", url:"https://www.seapines.com/golf/courses/atlantic-dunes-by-davis-love"},
        {name:"Shipyard Golf Club (27 holes)", url:"https://hiltonheadgolf.net/clubs/shipyard"},
        {name:"Palmetto Dunes – Robert Trent Jones Course", url:"https://www.palmettodunes.com/golf/robert-trent-jones-course"},
        {name:"Palmetto Dunes – George Fazio Course", url:"https://www.hiltonheadisland.org/golf/golf-courses/palmetto-dunes-oceanfront-resort/george-fazio-course"},
        {name:"Palmetto Hall – Arthur Hills", url:"https://hiltonheadgolf.net/clubs/palmetto-hall/golf-courses"},
        {name:"Palmetto Hall – Robert Cupp", url:"http://palmettohallcc.com"},
        {name:"Port Royal – Barony Course", url:"https://www.hiltonheadisland.org/golf/golf-courses"},
        {name:"Golden Bear Golf Club at Indigo Run", url:"https://www.invitedclubs.com/clubs/golden-bear-golf-club-at-indigo-run"},
        {name:"Oyster Reef Golf Club", url:"http://www.hiltonheadgolf.net/oyster-reef-golf-club/golf/"},
        {name:"Bear Creek Golf Club", url:"https://www.bearcreekhhi.com/golf/course"},
        {name:"Hilton Head National Golf Club", url:"http://www.golfhiltonheadnational.com/"},
        {name:"Old South Golf Links", url:"http://www.oldsouthgolf.com/"},
        {name:"Pinecrest Golf Club", url:"https://pinecrestsc.com/"}
      ],
      lodging: [
        {name:"Sea Pines Resort", url:"https://www.seapines.com/offers-and-packages"},
        {name:"Palmetto Dunes Oceanfront Resort", url:"https://www.palmettodunes.com/golf/hilton-head-island-golf"},
        {name:"Port Royal Golf & Racquet Club (Golfbreaks package)", url:"https://www.golfbreaks.com/en-us/vacations/hilton-head/port-royal-golf-club/"},
        {name:"Sonesta Resort Hilton Head Island", url:"https://www.hiltonheadisland.org/stay/hotels-inns-resorts"},
        {name:"Hilton Garden Inn (Bluffton, near Old South)", url:"https://www.hiltonheadisland.org/island-time/golf/hilton-heads-island-gems-offer-ample-golf-buddy-trip-options"},
        {name:"Old Town Bluffton Inn", url:"https://www.hiltonheadisland.org/island-time/golf/hilton-heads-island-gems-offer-ample-golf-buddy-trip-options"},
        {name:"Vacation homes & villas (Hilton Head)", url:"https://www.hiltonheadisland.org/stay/vacation-homes-villas"}
      ],
      restaurants: [
        {name:"Robber's Row Grille (Port Royal)", url:"https://www.golfbreaks.com/en-us/inspiration/articles/stay-play-hilton-head-golf-trip/"},
        {name:"Southern Cafe (Old South Golf Links)", url:"https://www.hiltonheadisland.org/golf/golf-courses/old-south-golf-links"},
        {name:"Parkway Pub (Pinecrest Golf Club)", url:"https://www.hiltonheadisland.org/golf/golf-courses"},
        {name:"Captain Woody's (Old Town Bluffton)", url:"https://www.hiltonheadisland.org/island-time/golf/hilton-heads-island-gems-offer-ample-golf-buddy-trip-options"},
        {name:"Saltmarsh Brewing (Old Town Bluffton)", url:"https://www.hiltonheadisland.org/island-time/golf/hilton-heads-island-gems-offer-ample-golf-buddy-trip-options"},
        {name:"Old Town Dispensary (Old Town Bluffton)", url:"https://www.hiltonheadisland.org/island-time/golf/hilton-heads-island-gems-offer-ample-golf-buddy-trip-options"}
      ]},
    {matches: "pinehurst",
      courses: [
        {name:"Pinehurst No. 2", url:"https://www.pinehurst.com/golf/courses/no-2/"},
        {name:"Pinehurst No. 4", url:"https://www.pinehurst.com/golf/courses/no-4/"},
        {name:"Pinehurst No. 8", url:"https://www.pinehurst.com/golf/courses/no-8/"},
        {name:"Pinehurst No. 10", url:"https://www.pinehurst.com/golf/courses/no-10/"},
        {name:"Pinehurst No. 1", url:"https://www.pinehurst.com/golf/courses/no-1/"},
        {name:"Pinehurst No. 3", url:"https://www.pinehurst.com/golf/courses/no-3/"},
        {name:"The Cradle (Pinehurst short course)", url:"https://www.pinehurst.com/golf/courses/cradle-short-course/"},
        {name:"Pine Needles Lodge & Golf Club", url:"https://www.thefriedegg.com/guides/pinehurst-southern-pines-north-carolina"},
        {name:"Mid Pines Inn & Golf Club", url:"https://www.thefriedegg.com/guides/pinehurst-southern-pines-north-carolina"},
        {name:"Southern Pines Golf Club", url:"https://www.thefriedegg.com/guides/pinehurst-southern-pines-north-carolina"},
        {name:"Talamore Golf Resort", url:"https://homeofgolf.com/plan-your-visit/itineraries/buddy-golf-trip/"},
        {name:"Legacy Golf Links", url:"https://talamoregolfresort.com/resort-golf/legacy-golf-links/"},
        {name:"Tobacco Road Golf Club", url:"https://tobaccoroadgolf.com/"}
      ],
      lodging: [
        {name:"The Carolina Hotel", url:"https://www.pinehurst.com/accommodations/the-carolina-hotel/"},
        {name:"The Cottages at No. 8", url:"https://www.pinehurst.com/accommodations/the-cottages-at-no-8/"},
        {name:"The Holly Inn", url:"https://www.pinehurst.com/accommodations/the-holly-inn/"},
        {name:"The Manor", url:"https://www.pinehurst.com/accommodations/the-manor/"},
        {name:"The Magnolia Inn", url:"https://www.pinehurst.com/accommodations/the-magnolia-inn/"},
        {name:"The Old Church of Pinehurst (sleeps 14)", url:"https://www.oldchurchpinehurst.com/about-us"},
        {name:"Pine Needles Lodge / Mid Pines Inn", url:"https://www.thefriedegg.com/guides/pinehurst-southern-pines-north-carolina"},
        {name:"Talamore villas & lodges", url:"https://www.golfpass.com/travel-advisor/articles/a-beginners-guide-to-golf-in-the-north-carolina-sandhills-home-of-the-back-to-back-u-s-opens-at-pinehurst-no-2"}
      ],
      restaurants: [
        {name:"Pinehurst Brewing Company", url:"https://www.pinehurstbrewing.com/"},
        {name:"The Deuce", url:"https://www.pinehurst.com/dining/the-deuce/"},
        {name:"North and South Bar (The Manor)", url:"https://www.pinehurst.com/dining/north-south-bar/"},
        {name:"Carolina Vista Lounge", url:"https://www.pinehurst.com/dining/carolina-vista-lounge/"},
        {name:"PL8TE, Southern Table", url:"https://www.pinehurst.com/dining/pl8te-southern-table/"},
        {name:"Pine Crest Inn (Mr. B's Lounge)", url:"https://www.pinecrestinnpinehurst.com/"},
        {name:"Lisi Italian", url:"https://www.lisiitalian.com/home"},
        {name:"Red's Corner", url:"https://www.redscornersp.com/"},
        {name:"Southern Prime Steakhouse", url:"https://www.southernprimesteakhouse.net/"},
        {name:"Chapman's Food and Spirits", url:"https://www.chapmansfoodandspirits.com/"}
      ]},
    {matches: "scottsdale",
      courses: [
        {name:"TPC Scottsdale – Stadium Course", url:"https://tpc.com/scottsdale/"},
        {name:"TPC Scottsdale – Champions Course", url:"https://tpc.com/scottsdale/"},
        {name:"We-Ko-Pa – Saguaro Course", url:"https://wekopa.com/"},
        {name:"We-Ko-Pa – Cholla Course", url:"https://wekopa.com/"},
        {name:"Troon North – Monument Course", url:"https://www.troonnorthgolf.com/"},
        {name:"Troon North – Pinnacle Course", url:"https://www.troonnorthgolf.com/"},
        {name:"Grayhawk – Raptor Course", url:"https://grayhawkgolf.com/"},
        {name:"Grayhawk – Talon Course", url:"https://grayhawkgolf.com/"},
        {name:"The Boulders – South Course", url:"http://www.bouldersclub.com/"},
        {name:"The Boulders – North Course", url:"http://www.bouldersclub.com/"},
        {name:"Westin Kierland Golf Club", url:"https://kierlandgolf.com/"},
        {name:"Camelback Golf Club", url:"https://www.marriott.com/en-us/hotels/phxcb-jw-marriott-scottsdale-camelback-inn-resort-and-spa/golf/"},
        {name:"The Phoenician Golf Course", url:"https://www.thephoenician.com/golf/"},
        {name:"Talking Stick – O'Odham Course", url:"https://www.golfdigest.com/courses/az/talking-stick-golf-club-oodham-course"},
        {name:"Papago Golf Club", url:"https://www.papagogolfclub.com/"}
      ],
      lodging: [
        {name:"JW Marriott Scottsdale Camelback Inn", url:"https://www.marriott.com/en-us/hotels/phxcb-jw-marriott-scottsdale-camelback-inn-resort-and-spa/overview/"},
        {name:"Fairmont Scottsdale Princess", url:"https://www.scottsdaleprincess.com/"},
        {name:"The Boulders Resort", url:"http://www.bouldersclub.com/"},
        {name:"Four Seasons Resort Scottsdale at Troon North", url:"https://www.fourseasons.com/scottsdale/"},
        {name:"We-Ko-Pa Resort & Casino", url:"https://wekopa.com/"},
        {name:"Westin Kierland Resort", url:"https://kierlandgolf.com/"},
        {name:"Talking Stick Resort", url:"https://www.golfpass.com/travel-advisor/articles/new-to-the-sonoran-desert-a-beginners-travel-guide-to-planning-a-phoenix-scottsdale-golf-trip"}
      ],
      restaurants: [
        {name:"Ocean 44", url:"https://www.ocean44.com/"},
        {name:"The Capital Grille", url:"https://www.thecapitalgrille.com/home"},
        {name:"J&G Steakhouse", url:"https://www.jgsteakhousescottsdale.com/"},
        {name:"Mastro's Ocean Club", url:"https://www.mastrosrestaurants.com/location/mastros-ocean-club-scottsdale-ocean-club/"},
        {name:"Dominick's Steakhouse", url:"https://www.dominickssteakhouse.com/"},
        {name:"The Mission", url:"https://www.themissionaz.com/"},
        {name:"Toca Madera", url:"https://tocamadera.com/"},
        {name:"Tell Your Friends", url:"https://tellyourfriendsaz.com/"},
        {name:"Citizen Public House", url:"https://www.citizenpublichouse.com/"},
        {name:"Dierks Bentley's Whiskey Row", url:"https://dierkswhiskeyrow.com/"}
      ]},
    {matches: "orlando",
      courses: [
        {name:"Shingle Creek Golf Club", url:"https://linksmagazine.com/the-best-public-golf-in-orlando/"},
        {name:"The Ritz-Carlton Golf Club, Grande Lakes", url:"https://linksmagazine.com/the-best-public-golf-in-orlando/"},
        {name:"Bay Hill Club & Lodge (stay to play)", url:"https://www.golfpass.com/travel-advisor/articles/florida-vacations-which-orlando-golf-resort-is-right-for-your-group"},
        {name:"Grand Cypress Golf Club", url:"https://www.golfpass.com/travel-advisor/articles/florida-vacations-which-orlando-golf-resort-is-right-for-your-group"},
        {name:"Waldorf Astoria Golf Club", url:"https://www.golfpass.com/travel-advisor/articles/florida-vacations-which-orlando-golf-resort-is-right-for-your-group"},
        {name:"Walt Disney World Golf (Magnolia, Palm, Lake Buena Vista)", url:"https://www.visitorlando.com/blog/post/best-golf-courses-orlando/"},
        {name:"ChampionsGate – National Course", url:"https://golf.com/travel/orlando-golf-guide-buddies-trip/"},
        {name:"ChampionsGate – International Course", url:"https://golf.com/travel/orlando-golf-guide-buddies-trip/"},
        {name:"Reunion Resort (Watson, Nicklaus, Palmer)", url:"https://www.golfpass.com/travel-advisor/articles/florida-vacations-which-orlando-golf-resort-is-right-for-your-group"},
        {name:"Orange County National – Panther Lake", url:"https://linksmagazine.com/the-best-public-golf-in-orlando/"},
        {name:"Orange County National – Crooked Cat", url:"https://linksmagazine.com/the-best-public-golf-in-orlando/"},
        {name:"Celebration Golf Club", url:"https://linksmagazine.com/the-best-public-golf-in-orlando/"},
        {name:"Orange Lake – The Legends", url:"https://www.golfpass.com/travel-advisor/articles/florida-vacations-which-orlando-golf-resort-is-right-for-your-group"},
        {name:"Winter Park Golf Course (9 holes)", url:"https://linksmagazine.com/the-best-public-golf-in-orlando/"},
        {name:"Dubsdread Golf Course", url:"https://www.visitorlando.com/blog/post/best-golf-courses-orlando/"},
        {name:"Mission Inn – El Campeon", url:"https://www.golfpass.com/travel-advisor/articles/florida-vacations-which-orlando-golf-resort-is-right-for-your-group"}
      ],
      lodging: [
        {name:"Omni Orlando Resort at ChampionsGate", url:"https://www.golfpass.com/travel-advisor/articles/florida-vacations-which-orlando-golf-resort-is-right-for-your-group"},
        {name:"Grand Cypress Resort & Villas", url:"https://www.golfpass.com/travel-advisor/articles/florida-vacations-which-orlando-golf-resort-is-right-for-your-group"},
        {name:"Four Seasons Resort Orlando", url:"https://www.golfpass.com/travel-advisor/articles/florida-vacations-which-orlando-golf-resort-is-right-for-your-group"},
        {name:"Waldorf Astoria Orlando", url:"https://www.golfpass.com/travel-advisor/articles/florida-vacations-which-orlando-golf-resort-is-right-for-your-group"},
        {name:"Reunion Resort", url:"https://www.golfpass.com/travel-advisor/articles/florida-vacations-which-orlando-golf-resort-is-right-for-your-group"},
        {name:"The Ritz-Carlton Orlando, Grande Lakes", url:"https://www.golfpass.com/travel-advisor/articles/florida-vacations-which-orlando-golf-resort-is-right-for-your-group"},
        {name:"Rosen Shingle Creek", url:"https://www.golfpass.com/travel-advisor/articles/florida-vacations-which-orlando-golf-resort-is-right-for-your-group"},
        {name:"Orange County National Lodge", url:"https://www.golfpass.com/travel-advisor/articles/florida-vacations-which-orlando-golf-resort-is-right-for-your-group"}
      ],
      restaurants: [
        {name:"Fairways Pub (Ritz-Carlton Golf Club)", url:"https://www.golfpass.com/travel-advisor/articles/a-florida-locals-guide-to-good-golf-and-great-food-in-orlando"},
        {name:"The 19th Hole at Dubsdread", url:"https://www.golfpass.com/travel-advisor/articles/a-florida-locals-guide-to-good-golf-and-great-food-in-orlando"},
        {name:"The Tap Room at Dubsdread", url:"https://www.visitorlando.com/blog/post/best-golf-courses-orlando/"},
        {name:"Windmill Restaurant (Celebration Golf Club)", url:"https://www.golfbreaks.com/en-us/inspiration/articles/orlando-golf-vacations-faqs/"},
        {name:"Hillstone (Winter Park)", url:"https://www.golfpass.com/travel-advisor/articles/a-florida-locals-guide-to-good-golf-and-great-food-in-orlando"},
        {name:"Rocco's Tacos", url:"https://www.golfpass.com/travel-advisor/articles/a-florida-locals-guide-to-good-golf-and-great-food-in-orlando"},
        {name:"Sonoma Draught House", url:"https://www.golfpass.com/travel-advisor/articles/a-florida-locals-guide-to-good-golf-and-great-food-in-orlando"},
        {name:"Shari Sushi Lounge", url:"https://www.golfpass.com/travel-advisor/articles/a-florida-locals-guide-to-good-golf-and-great-food-in-orlando"},
        {name:"Big Fin Seafood", url:"https://www.golfpass.com/travel-advisor/articles/a-florida-locals-guide-to-good-golf-and-great-food-in-orlando"},
        {name:"Eddie V's", url:"https://www.golfpass.com/travel-advisor/articles/a-florida-locals-guide-to-good-golf-and-great-food-in-orlando"}
      ]},
    {matches: "phoenix",
      courses: [
        {name:"Gold Canyon – Dinosaur Mountain", url:"http://www.gcgr.com/"},
        {name:"Longbow Golf Club", url:"http://www.longbowgolf.com/"},
        {name:"Las Sendas Golf Club", url:"http://www.lassendas.com/"},
        {name:"Dobson Ranch Golf Course", url:"http://dobsonranchgolfcourse.com/"},
        {name:"Superstition Mountain Golf & Country Club", url:"https://www.golfchannel.com/news/article-travel-articles-phoenix-scottsdale-must-play-golf-east-valley"},
        {name:"Ocotillo Golf Resort (27 holes)", url:"http://www.ocotillogolf.com/index.php"},
        {name:"Whirlwind Golf Club", url:"https://www.whirlwindgolf.com/"},
        {name:"San Marcos Golf Course", url:"http://sanmarcosgolfresort.com"},
        {name:"Kokopelli Golf Club", url:"http://kokopelligc.com"},
        {name:"Greenfield Lakes Golf Course", url:"http://golfgilbert.com"},
        {name:"We-Ko-Pa Golf Club", url:"https://www.visitphoenix.com/listing/we-ko-pa-golf-club/3421/"},
        {name:"Papago Golf Club", url:"https://www.papagogolfclub.com/"},
        {name:"The Short Course at Mountain Shadows", url:"https://www.visitarizona.com/like-a-local/weekend-buddy-golf-trips"}
      ],
      lodging: [
        {name:"Gold Canyon Golf Resort", url:"http://www.gcgr.com/"},
        {name:"Ocotillo Golf Resort area (Chandler)", url:"http://www.ocotillogolf.com/index.php"},
        {name:"Orange Tree Golf Resort", url:"https://www.phoenixmag.com/2024/01/18/the-best-golf-course-adjacent-breweries-around-the-phoenix-metro-area/"}
      ],
      restaurants: [
        {name:"Goldwater Longbow Taproom", url:"http://goldwaterbrewing.com"},
        {name:"Arizona Wilderness Brewing", url:"http://azwbeer.com"},
        {name:"LOOK Brewing (Downtown Chandler)", url:"http://lookcinemas.com/brewery"},
        {name:"Four Silos Craft Coffee and Beer", url:"http://foursilosbrewery.com"},
        {name:"Pedal Haus Brewery (Chandler)", url:"https://www.phoenixmag.com/2024/01/18/the-best-golf-course-adjacent-breweries-around-the-phoenix-metro-area/"},
        {name:"BJ's Restaurant & Brewhouse (Mesa)", url:"http://bjsrestaurants.com"},
        {name:"Lochiel Brewing", url:"https://www.phoenixmag.com/2024/01/18/the-best-golf-course-adjacent-breweries-around-the-phoenix-metro-area/"},
        {name:"Kitsune Brewing Co.", url:"http://kitsunebrewingco.com"},
        {name:"O.H.S.O. Brewery", url:"http://ohsobrewery.com"},
        {name:"Uncle Bear's Brewery Grill + Tap", url:"https://www.phoenixmag.com/2024/01/18/the-best-golf-course-adjacent-breweries-around-the-phoenix-metro-area/"}
      ]},
    {matches: "pebble beach",
      courses: [
        {name:"Pebble Beach Golf Links", url:"https://pebblebeach.com/golf/pebble-beach-golf-links/"},
        {name:"Spyglass Hill Golf Course", url:"https://pebblebeach.com/golf/spyglass-hill-golf-course/"},
        {name:"The Links at Spanish Bay", url:"https://pebblebeach.com/golf/the-links-at-spanish-bay/"},
        {name:"Peter Hay Par-3 Course", url:"https://pebblebeach.com/golf/peter-hay/"},
        {name:"Poppy Hills Golf Course", url:"https://poppyhillsgolf.ncga.org/"},
        {name:"Monterey Peninsula Country Club (Shore Course)", url:"https://www.mpcc.com/"},
        {name:"Bayonet & Black Horse (Fort Ord)", url:"https://www.golfdigest.com/places-to-play/ca/bayonet-and-black-horse-bayonet"},
        {name:"Pacific Grove Golf Links", url:"https://www.playpacificgrove.com/"},
        {name:"Del Monte Golf Course", url:"https://pebblebeach.com/golf/del-monte-golf-course/"},
        {name:"Quail Lodge & Golf Club (Carmel Valley)", url:"https://www.golfpass.com/travel-advisor/resorts/california/quail-lodge-golf-club/"}
      ],
      lodging: [
        {name:"The Lodge at Pebble Beach", url:"https://pebblebeach.com/accommodations/the-lodge-at-pebble-beach/"},
        {name:"The Inn at Spanish Bay", url:"https://pebblebeach.com/accommodations/the-inn-at-spanish-bay/"},
        {name:"Casa Palmero", url:"https://pebblebeach.com/accommodations/casa-palmero-at-pebble-beach/"},
        {name:"Quail Lodge & Golf Club (Carmel Valley)", url:"https://www.golfpass.com/travel-advisor/resorts/california/quail-lodge-golf-club/"},
        {name:"Monarch Resort (Pacific Grove)", url:"https://golf.com/?p=15557618"},
        {name:"Monterey Marriott", url:"https://golf.com/?p=15557618"}
      ],
      restaurants: [
        {name:"The Bench (Pebble Beach)", url:"https://pebblebeach.com/dining/the-bench"},
        {name:"Chez Noir (Carmel-by-the-Sea)", url:"https://golf.com/?p=15557618"},
        {name:"Passionfish (Pacific Grove)", url:"https://golf.com/?p=15557618"},
        {name:"Stokes Adobe Restaurant (Monterey)", url:"https://golf.com/?p=15557618"},
        {name:"Sandbar & Grill (Monterey)", url:"https://golf.com/?p=15557618"},
        {name:"Wagon Wheel Restaurant (Carmel Valley)", url:"https://golf.com/?p=15557618"}
      ]},
    {matches: "bandon dunes",
      courses: [
        {name:"Bandon Dunes", url:"https://www.golfdigest.com/courses/or/bandon-dunes-golf-resort-bandon-dunes"},
        {name:"Pacific Dunes", url:"https://golfdigest.com/courses/or/bandon-dunes-golf-resort-pacific-dunes"},
        {name:"Bandon Trails", url:"https://bandondunesgolf.com/golf/golf-courses"},
        {name:"Old Macdonald", url:"https://www.golfdigest.com/places-to-play/or/bandon-dunes-golf-resort-old-macdonald"},
        {name:"Sheep Ranch", url:"https://bandondunesgolf.com/golf/golf-courses"},
        {name:"Bandon Preserve", url:"https://bandondunesgolf.com/golf/golf-courses"},
        {name:"Shorty's", url:"https://bandondunesgolf.com/golf/golf-courses/shortys"},
        {name:"The Punchbowl", url:"https://golf.com/travel/every-course-bandon-dunes-explained/"}
      ],
      lodging: [
        {name:"The Lodge", url:"https://bandondunesgolf.com/lodging/the-lodge"},
        {name:"Grove Cottages", url:"https://bandondunesgolf.com/lodging/grove-cottage/"},
        {name:"Chrome Lake", url:"https://www.bandondunesgolf.com/lodging/"},
        {name:"Lily Pond", url:"https://www.bandondunesgolf.com/lodging/"},
        {name:"The Inn", url:"https://www.bandondunesgolf.com/lodging/"},
        {name:"Round Lake", url:"https://www.bandondunesgolf.com/lodging/"},
        {name:"Best Western Inn at Face Rock (town of Bandon)", url:"https://www.bestwestern.com/en_US/book/hotel-details.38139.html"}
      ],
      restaurants: [
        {name:"Ghost Tree Grill", url:"https://www.bandondunesgolf.com/dining/restaurants/"},
        {name:"Pacific Grill", url:"https://www.bandondunesgolf.com/dining/restaurants/"},
        {name:"McKee's Pub", url:"https://www.bandondunesgolf.com/dining/restaurants/mckees-pub/"},
        {name:"Trails End", url:"https://www.bandondunesgolf.com/dining/restaurants/"},
        {name:"Sheep Ranch Clubhouse", url:"https://www.bandondunesgolf.com/dining/restaurants/"},
        {name:"Charlotte's", url:"https://www.bandondunesgolf.com/dining/restaurants/"},
        {name:"The Library Lounge", url:"https://www.bandondunesgolf.com/dining/restaurants/"},
        {name:"Tony's Crab Shack & Seafood Grill (town of Bandon)", url:"https://cdn.fodors.com/world/north-america/usa/oregon/the-oregon-coast/places/bandon/restaurants"},
        {name:"Alloro Wine Bar & Restaurant (town of Bandon)", url:"https://visittheoregoncoast.com/cities/bandon/dine/alloro-wine-bar-and-restaurant"},
        {name:"Bandon Baking Company and Deli (town of Bandon)", url:"https://traveloregon.com/things-to-do/eat-drink/restaurants/bandon-baking-company-and-deli/"}
      ]},
    {matches: "palm springs",
      courses: [
        {name:"PGA WEST Stadium Course (Pete Dye)", url:"https://www.laquintaresort.com/golf/stadium-course-at-pga-west"},
        {name:"PGA WEST Jack Nicklaus Tournament Course", url:"https://www.laquintaresort.com/golf/jack-nicklaus-course-at-pga-west/"},
        {name:"PGA WEST Greg Norman Course", url:"https://laquintaresort.com/?p=896"},
        {name:"PGA WEST Pete Dye Mountain Course", url:"https://www.visitgreaterpalmsprings.com/listing/pga-west-pete-dye-mountain-course/25601/amp/"},
        {name:"Indian Wells Golf Resort — Celebrity Course (Clive Clark)", url:"https://www.indianwellsgolfresort.com"},
        {name:"Indian Wells Golf Resort — Players Course (John Fought)", url:"https://www.indianwellsgolfresort.com"},
        {name:"Desert Willow Golf Resort — Firecliff Course", url:"https://www.desertwillow.com/about-us/"},
        {name:"Desert Willow Golf Resort — Mountain View Course", url:"https://www.desertwillow.com/about-us/"},
        {name:"SilverRock Resort (Arnold Palmer)", url:"https://www.silverrock.org/"},
        {name:"The Classic Club (Arnold Palmer, 2006)", url:"https://troon.com/course/classic-club"},
        {name:"Indian Canyons Golf Resort — North Course (William F. Bell)", url:"https://www.palmsprings.com/?p=483"},
        {name:"Indian Canyons Golf Resort — South Course", url:"https://www.palmsprings.com/?p=483"},
        {name:"Westin Mission Hills — Pete Dye Resort Course", url:"https://www.golfpass.com/travel-advisor/courses/201-valley-at-marriotts-desert-springs-resort"},
        {name:"Westin Mission Hills — Gary Player Signature Course", url:"https://www.golfpass.com/travel-advisor/courses/201-valley-at-marriotts-desert-springs-resort"},
        {name:"Omni Rancho Las Palmas Resort (North/South/West nines)", url:"https://www.omnihotels.com/hotels/palm-springs-rancho-las-palmas/golf/courses"},
        {name:"Escena Golf Club (Nicklaus Design)", url:"https://www.visitpalmsprings.com/?p=696"}
      ],
      lodging: [
        {name:"La Quinta Resort & Club", url:"https://www.laquintaresort.com/our-story/"},
        {name:"Omni Rancho Las Palmas Resort & Spa", url:"https://www.omnihotels.com/hotels/palm-springs-rancho-las-palmas/golf"},
        {name:"JW Marriott Desert Springs Resort & Spa", url:"https://www.golfpass.com/travel-advisor/resorts/california/jw-marriott-desert-springs-resort-and-spa/"},
        {name:"The Westin Mission Hills Golf Resort & Spa", url:"https://www.golfpass.com/travel-advisor/resorts/california/jw-marriott-desert-springs-resort-and-spa/"},
        {name:"Hyatt Regency Indian Wells Resort & Spa", url:"https://www.golfpass.com/travel-advisor/resorts/california/hyatt-regency-indian-wells-resort-spa/"},
        {name:"Ace Hotel & Swim Club, Palm Springs", url:"https://www.lonelyplanet.com/articles/where-to-eat-and-drink-in-palm-springs"}
      ],
      restaurants: [
        {name:"Cheeky's (Palm Springs)", url:"https://www.lonelyplanet.com/articles/where-to-eat-and-drink-in-palm-springs"},
        {name:"King's Highway at Ace Hotel (Palm Springs)", url:"https://www.lonelyplanet.com/articles/where-to-eat-and-drink-in-palm-springs"},
        {name:"Mr. Lyons (Palm Springs)", url:"https://www.lonelyplanet.com/articles/where-to-eat-and-drink-in-palm-springs"},
        {name:"Sandfish (Palm Springs)", url:"https://www.lonelyplanet.com/articles/where-to-eat-and-drink-in-palm-springs"},
        {name:"High Bar at Kimpton Rowan (Palm Springs)", url:"https://www.lonelyplanet.com/articles/where-to-eat-and-drink-in-palm-springs"},
        {name:"Lavender Bistro (La Quinta)", url:"https://www.palmspringslife.com/7-great-restaurants-to-try-in-la-quinta/"},
        {name:"Old Town Taproom & Grill (La Quinta)", url:"https://www.palmspringslife.com/7-great-restaurants-to-try-in-la-quinta/"},
        {name:"Arnold Palmer's Restaurant (La Quinta)", url:"https://www.palmspringslife.com/7-great-restaurants-to-try-in-la-quinta/"},
        {name:"La Quinta Cliffhouse (La Quinta)", url:"https://www.palmspringslife.com/7-great-restaurants-to-try-in-la-quinta/"}
      ]},
    {matches: "las vegas",
      courses: [
        {name:"Shadow Creek", url:"https://www.mgmresorts.com/en/things-to-do/shadow-creek-golf-course.html"},
        {name:"Wynn Golf Club", url:"https://www.wynnlasvegas.com/experiences/golf"},
        {name:"TPC Las Vegas", url:"https://tpc.com/lasvegas/"},
        {name:"Bali Hai Golf Club", url:"https://balihaigolfclub.com/"},
        {name:"Cascata Golf Club", url:"https://golfcascata.com/"},
        {name:"Rio Secco Golf Club", url:"https://golfriosecco.com/"},
        {name:"Royal Links Golf Club", url:"https://www.golfpass.com/travel-advisor/courses/15930-royal-links-golf-club"},
        {name:"Bear's Best Las Vegas", url:"https://www.invitedclubs.com/clubs/bear-s-best-las-vegas"},
        {name:"Angel Park Golf Club", url:"https://angelpark.com/"},
        {name:"Las Vegas Paiute Golf Resort (The Wolf)", url:"https://www.lvpaiutegolf.com/"},
        {name:"Reflection Bay Golf Club", url:"https://www.reflectionbaygolf.com/"},
        {name:"Las Vegas National Golf Club", url:"https://lasvegasnational.com/"},
        {name:"Chimera Golf Club", url:"https://chimeragolfclub.com/"},
        {name:"Arroyo Golf Club", url:"https://www.thearroyogolfclub.com/"}
      ],
      lodging: [
        {name:"Wynn Las Vegas", url:"https://www.wynnlasvegas.com/"},
        {name:"Aria Resort & Casino", url:"https://aria.mgmresorts.com/"},
        {name:"MGM Grand Las Vegas", url:"https://mgmgrand.mgmresorts.com/"},
        {name:"Red Rock Casino, Resort & Spa", url:"https://redrock.sclv.com/"},
        {name:"Green Valley Ranch Resort", url:"https://www.greenvalleyranch.com/"}
      ],
      restaurants: [
        {name:"SW Steakhouse (Wynn Las Vegas)", url:"https://www.wynnlasvegas.com/dining/fine-dining/sw-steakhouse"},
        {name:"The Country Club (Wynn Las Vegas)", url:"https://www.opentable.com/r/the-country-club-wynn-las-vegas"},
        {name:"Jean Georges Steakhouse (Aria)", url:"https://www.jean-georges.com/restaurants/united-states/las-vegas/jean-georges-steakhouse"},
        {name:"Bacchanal Buffet (Caesars Palace)", url:"https://www.caesars.com/caesars-palace/restaurants/bacchanal-buffet"},
        {name:"Old Homestead Steakhouse (Caesars Palace)", url:"https://www.caesars.com/caesars-palace/restaurants/old-homestead-steakhouse"},
        {name:"STK (The Cosmopolitan of Las Vegas)", url:"https://www.opentable.com/r/stk-the-cosmopolitan-of-las-vegas"}
      ]},
    {matches: "kiawah island",
      courses: [
        {name:"The Ocean Course", url:"https://kiawahresort.com/golf/the-ocean-course/"},
        {name:"Turtle Point", url:"https://kiawahresort.com/golf/turtle-point-golf-course/"},
        {name:"Osprey Point", url:"https://kiawahresort.com/golf/osprey-point-golf-course/"},
        {name:"Cougar Point", url:"https://kiawahresort.com/golf/cougar-point-golf-course/"},
        {name:"Oak Point", url:"https://kiawahresort.com/golf/oak-point-golf-course/"},
        {name:"Cassique", url:"https://www.kiawahisland.com/island-club/golf/cassique-golf/"},
        {name:"River Course", url:"https://kiawahisland.com/island-life/golf/river-course-golf/"}
      ],
      lodging: [
        {name:"The Sanctuary at Kiawah Island Golf Resort", url:"https://kiawahresort.com/accommodations/the-sanctuary-hotel/"},
        {name:"Kiawah Island Golf Resort Villas", url:"https://kiawahresort.com/accommodations/"},
        {name:"The Dunlin, Auberge Resorts Collection", url:"https://aubergeresorts.com/the-dunlin"}
      ],
      restaurants: [
        {name:"The Ocean Room", url:"https://kiawahresort.com/?post_dining=the-ocean-room"},
        {name:"Jasmine Porch", url:"https://kiawahresort.com/?post_dining=jasmine-porch"},
        {name:"Tomasso at Turtle Point", url:"https://kiawahresort.com/?post_dining=tomasso-at-turtle-point"},
        {name:"Cherrywood BBQ & Ale House", url:"https://kiawahresort.com/?post_dining=cherrywood-bbq-ale-house"},
        {name:"FortyEight Wine Bar and Kitchen (Freshfields Village)", url:"https://www.kiawahisland.com/lifestyle/foodies-guide-to-kiawah-island/"},
        {name:"Cantina 76 (Freshfields Village)", url:"https://www.kiawahisland.com/lifestyle/foodies-guide-to-kiawah-island/"},
        {name:"Husk (Charleston)", url:"https://huskrestaurant.com/"},
        {name:"Fleet Landing Restaurant & Bar (Charleston)", url:"https://fleetlanding.net/"}
      ]},
    {matches: "sea island",
      courses: [
        {name:"Seaside Course (Sea Island Golf Club)", url:"https://www.seaisland.com/golf/seaside-course"},
        {name:"Plantation Course (Sea Island Golf Club)", url:"https://seaisland.com/golf/plantation-course"},
        {name:"Retreat Course (Sea Island Golf Club)", url:"https://seaisland.com/golf/retreat-course"},
        {name:"The Club at Sea Palms", url:"https://troon.com/course/sea-palms-resort"},
        {name:"King & Prince Golf Club", url:"https://www.golfpass.com/travel-advisor/courses/409-the-king-and-prince-beach-golf-resort"},
        {name:"Great Dunes Course (Jekyll Island Golf Club)", url:"https://www.jekyllisland.com/activities/great-dunes-course/"},
        {name:"Pine Lakes Course (Jekyll Island Golf Club)", url:"https://www.jekyllisland.com/activities/golf/courses/pine-lakes-course/"},
        {name:"Indian Mound Course (Jekyll Island Golf Club)", url:"https://www.jekyllisland.com/activities/golf/courses/indian-mound-course/"}
      ],
      lodging: [
        {name:"The Cloister at Sea Island", url:"https://www.seaisland.com/stay/the-cloister/"},
        {name:"The Lodge at Sea Island", url:"https://www.forbestravelguide.com/hotels/sea-island-georgia/the-lodge-at-sea-island-golf-club"},
        {name:"King and Prince Beach & Golf Resort", url:"https://exploregeorgia.org/st-simons-island/places-to-stay/resorts-lodges/the-king-and-prince-beach-golf-resort"},
        {name:"Sea Palms Resort", url:"https://www.hilton.com/en/hotels/bqksiup-sea-palms-resort-st-simons-island/hotel-info"}
      ],
      restaurants: [
        {name:"Southern Tide (Sea Island)", url:"https://seaisland.com/tastes-of-sea-island/southern-tide"},
        {name:"Halyards (St. Simons Island)", url:"https://www.goldenisles.com/blog/post/top-st-simons-island-restaurants"},
        {name:"Tramici (St. Simons Island)", url:"https://www.goldenisles.com/blog/post/top-st-simons-island-restaurants"},
        {name:"Georgia Sea Grill (St. Simons Island)", url:"https://www.goldenisles.com/blog/post/top-st-simons-island-restaurants"},
        {name:"Crabdaddy's Seafood Grill (St. Simons Island)", url:"https://www.goldenisles.com/blog/post/top-st-simons-island-restaurants"},
        {name:"Del Sur (St. Simons Island)", url:"https://www.goldenisles.com/blog/post/top-st-simons-island-restaurants"},
        {name:"Southern Soul BBQ (St. Simons Island)", url:"https://www.goldenisles.com/blog/post/top-st-simons-island-restaurants"},
        {name:"ECHO (King and Prince Resort)", url:"https://www.goldenisles.com/blog/post/top-st-simons-island-restaurants"}
      ]},
    {matches: "reynolds lake oconee",
      courses: [
        {name:"Great Waters (Jack Nicklaus)", url:"https://www.reynoldslakeoconee.com/golf/courses/great-waters"},
        {name:"The Oconee (Rees Jones)", url:"https://www.reynoldslakeoconee.com/golf/courses/oconee"},
        {name:"The National (Tom Fazio)", url:"https://www.reynoldslakeoconee.com/venues/national"},
        {name:"The Preserve (Bob Cupp)", url:"https://www.reynoldslakeoconee.com/golf"},
        {name:"The Landing (Bob Cupp)", url:"https://www.reynoldslakeoconee.com/golf"},
        {name:"Creek Club (Jim Engh, members only)", url:"https://www.reynoldslakeoconee.com/golf"},
        {name:"Richland (Tom Fazio, members only, opened 2024)", url:"https://www.golfpass.com/travel-advisor/courses/43746-reynolds-lake-oconee-richland-course"}
      ],
      lodging: [
        {name:"The Ritz-Carlton Reynolds, Lake Oconee", url:"https://www.ritzcarlton.com/en/hotels/georgia/reynolds"},
        {name:"National Club Cottages", url:"https://www.reynoldslakeoconee.com/visit/offers/national-village-experience"}
      ],
      restaurants: [
        {name:"Linger Longer Steakhouse", url:"https://www.ritzcarlton.com/en/hotels/georgia/reynolds/dining/linger-longer-steakhouse"},
        {name:"Amore del Lago", url:"https://www.ritzcarlton.com/en/hotels/georgia/reynolds/dining"},
        {name:"Oconee Cove", url:"https://www.ritzcarlton.com/en/hotels/georgia/reynolds/dining"},
        {name:"Gaby's by the Lake", url:"https://www.ritzcarlton.com/en/hotels/georgia/reynolds/dining"},
        {name:"The Barrel Room", url:"https://www.ritzcarlton.com/en/hotels/georgia/reynolds/dining/barrel-room"},
        {name:"Lobby Lounge", url:"https://www.ritzcarlton.com/en/hotels/georgia/reynolds/dining"}
      ]},
    {matches: "san diego",
      courses: [
        {name:"Torrey Pines Golf Course (South Course)", url:"https://www.sandiego.gov/park-and-recreation/golf/torreypines"},
        {name:"Torrey Pines Golf Course (North Course)", url:"https://www.sandiego.gov/park-and-recreation/golf/torreypines"},
        {name:"Omni La Costa Resort & Spa (North Course)", url:"https://www.omnihotels.com/hotels/san-diego-la-costa/golf/north-course"},
        {name:"Omni La Costa Resort & Spa (South Course)", url:"https://www.omnihotels.com/hotels/san-diego-la-costa/golf/south-course"},
        {name:"Aviara Golf Club (Park Hyatt Aviara)", url:"https://www.hyatt.com/en-US/hotel/california/park-hyatt-aviara-resort/sanpa"},
        {name:"Maderas Golf Club", url:"https://www.troon.com/course/maderas-golf-club"},
        {name:"Barona Creek Golf Club", url:"https://www.golfpass.com/travel-advisor/resorts/california/barona-resort-casino"},
        {name:"Coronado Golf Course", url:"https://www.golfpass.com/courses/1804-coronado-golf-course/"},
        {name:"The Grand Golf Club", url:"https://www.golfpass.com/travel-advisor/courses/15559-the-grand-golf-club"},
        {name:"Encinitas Ranch Golf Course", url:"https://www.jcgolf.com/encinitas-ranch"}
      ],
      lodging: [
        {name:"The Lodge at Torrey Pines", url:"https://www.sandiego.org/members/the-lodge-at-torrey-pines/1182"},
        {name:"Omni La Costa Resort & Spa", url:"https://www.omnihotels.com/hotels/san-diego-la-costa"},
        {name:"Park Hyatt Aviara Resort", url:"https://www.hyatt.com/en-US/hotel/california/park-hyatt-aviara-resort/sanpa"},
        {name:"Hotel del Coronado", url:"https://hoteldel.com/"}
      ],
      restaurants: [
        {name:"Osetra Seafood and Steaks (Gaslamp Quarter)", url:"https://gaslamp.org/news/restaurant-spotlight-osetra-seafood-and-steaks/"},
        {name:"Rustic Root (Gaslamp Quarter)", url:"https://www.sandiego.org/beaches-neighborhoods/gaslamp-quarter"},
        {name:"Cafe Sevilla (Gaslamp Quarter)", url:"https://www.sandiego.org/beaches-neighborhoods/gaslamp-quarter"},
        {name:"George's at the Cove (La Jolla)", url:"https://www.sandiego.org/members/restaurants/georges-at-the-cove.aspx"},
        {name:"Sheerwater at Hotel del Coronado", url:"https://www.sandiego.org/members/restaurants/sheerwater-hotel-del-coronado.aspx"}
      ]},
    {matches: "austin",
      courses: [
        {name:"Fazio Canyons", url:"https://www.omnihotels.com/hotels/austin-barton-creek/golf"},
        {name:"Fazio Foothills", url:"https://www.omnihotels.com/hotels/austin-barton-creek/golf"},
        {name:"Barton Creek Lakeside", url:"https://www.omnihotels.com/hotels/austin-barton-creek/golf"},
        {name:"Barton Creek Coore & Crenshaw", url:"https://www.omnihotels.com/hotels/austin-barton-creek/golf"},
        {name:"Lost Pines Golf Club", url:"https://www.hyatt.com/hyatt-regency/en-US/auslp-hyatt-regency-lost-pines-resort-and-spa/golf"},
        {name:"University of Texas Golf Club", url:"https://www.golfpass.com/courses/22801-the-university-of-texas-golf-club/scorecard-and-layout/scorecard-and-layout"},
        {name:"Spanish Oaks Golf Club", url:"https://bobbyweed.com/course/spanish-oaks-golf-club/"},
        {name:"Falconhead Golf Club", url:"https://www.golfchannel.com/news/article-travel-articles-falconhead-golf-club-austin-rare-public-course-prestigious-hill-country-zip-code"},
        {name:"Great Hills Country Club", url:"https://www.golfdigest.com/courses/tx/great-hills-country-club-great-hills"},
        {name:"Onion Creek Club", url:"https://arcisgolf.com/clubs/onion-creek-club/golf"},
        {name:"Teravista Golf Club", url:"https://www.golfpass.com/travel-advisor/articles/locals-in-the-know-tee-it-up-at-teravista-golf-club-near-austin-texas"},
        {name:"Lions Municipal Golf Course", url:"https://www.austintexas.gov/golfatx/lions-municipal-course"},
        {name:"Hancock Golf Course", url:"https://www.austintexas.gov/golfatx/hancock-course"}
      ],
      lodging: [
        {name:"Omni Barton Creek Resort & Spa", url:"https://www.omnihotels.com/hotels/austin-barton-creek"},
        {name:"Hyatt Regency Lost Pines Resort and Spa", url:"https://www.hyatt.com/hyatt-regency/en-US/auslp-hyatt-regency-lost-pines-resort-and-spa"},
        {name:"Lakeway Resort & Spa", url:"https://www.lakewayresortandspa.com"},
        {name:"The Driskill", url:"https://www.hyatt.com/en-US/hotel/texas/the-driskill/aushd"},
        {name:"Fairmont Austin", url:"https://www.fairmont.com/en/destinations/americas/united-states/texas/austin.html"}
      ],
      restaurants: [
        {name:"Franklin Barbecue", url:"https://franklinbbq.com/"},
        {name:"Terry Black's Barbecue", url:"https://terryblacksbbq.com/austin"},
        {name:"The Salt Lick BBQ (Driftwood)", url:"https://saltlickbbq.com/about/"},
        {name:"Stubb's Bar-B-Q", url:"https://www.stubbsaustin.com/about"},
        {name:"Banger's Sausage House & Beer Garden", url:"https://theinfatuation.com/austin/guides/rainey-street-bars-restaurants-austin"},
        {name:"Half Step", url:"https://theinfatuation.com/austin/guides/rainey-street-bars-restaurants-austin"},
        {name:"Lucille", url:"https://theinfatuation.com/austin/guides/rainey-street-bars-restaurants-austin"}
      ]},
    {matches: "san antonio",
      courses: [
        {name:"AT&T Oaks Course (TPC San Antonio)", url:"https://tpc.com/sanantonio/oaks-course/"},
        {name:"AT&T Canyons Course (TPC San Antonio)", url:"https://tpc.com/sanantonio/golf/"},
        {name:"The Quarry Golf Club", url:"https://www.golfpass.com/travel-advisor/courses/3291-the-quarry-golf-course"},
        {name:"Pecan Valley Golf Club", url:"https://en.wikipedia.org/wiki/Pecan_Valley_Golf_Club"},
        {name:"La Cantera Golf Club", url:"https://www.hilton.com/en/hotels/satcnsa-signia-la-cantera-resort-and-spa/golf/"}
      ],
      lodging: [
        {name:"JW Marriott San Antonio Hill Country Resort & Spa", url:"https://www.marriott.com/en-us/hotels/satjw-jw-marriott-san-antonio-hill-country-resort-and-spa/golf"},
        {name:"Signia by Hilton La Cantera Resort & Spa", url:"https://www.hilton.com/en/hotels/satcnsa-signia-la-cantera-resort-and-spa/"}
      ],
      restaurants: [
        {name:"Boudro's on the Riverwalk", url:"https://boudros.com/"},
        {name:"Casa Rio", url:"https://www.golfpass.com/travel-advisor/articles/barbecue-tex-mex-steaks-and-more-top-off-a-great-round-of-golf-at-these-san-antonio-eateries"},
        {name:"The Esquire Tavern", url:"https://www.golfpass.com/travel-advisor/articles/barbecue-tex-mex-steaks-and-more-top-off-a-great-round-of-golf-at-these-san-antonio-eateries"},
        {name:"Bohanan's", url:"https://www.golfpass.com/travel-advisor/articles/barbecue-tex-mex-steaks-and-more-top-off-a-great-round-of-golf-at-these-san-antonio-eateries"},
        {name:"Quarry Restaurant (The Quarry Golf Club)", url:"https://www.golfpass.com/travel-advisor/articles/barbecue-tex-mex-steaks-and-more-top-off-a-great-round-of-golf-at-these-san-antonio-eateries"},
        {name:"High Velocity Sports Bar (JW Marriott Hill Country)", url:"https://www.golfpass.com/travel-advisor/articles/barbecue-tex-mex-steaks-and-more-top-off-a-great-round-of-golf-at-these-san-antonio-eateries"},
        {name:"Augie's Barbed Wire Smokehouse", url:"https://www.golfpass.com/travel-advisor/articles/barbecue-tex-mex-steaks-and-more-top-off-a-great-round-of-golf-at-these-san-antonio-eateries"}
      ]},
    {matches: "destin",
      courses: [
        {name:"Raven Golf Club at Sandestin", url:"https://www.sandestin.com/golf"},
        {name:"Burnt Pine Golf Club", url:"https://www.sandestin.com/golf"},
        {name:"Baytowne Golf Club", url:"https://www.sandestin.com/golf"},
        {name:"The Links Golf Club at Sandestin", url:"https://www.sandestin.com/golf"},
        {name:"Kelly Plantation Golf Club", url:"https://www.golfpass.com/travel-advisor/courses/15419-kelly-plantation-golf-club"},
        {name:"Regatta Bay Golf & Yacht Club", url:"https://www.golfpass.com/travel-advisor/courses/15384-regatta-bay-golf-yacht-club"},
        {name:"Emerald Bay Golf Club", url:"https://www.golfpass.com/travel-advisor/courses/2014-emerald-bay-golf-club"},
        {name:"Indian Bayou Golf & Country Club", url:"https://www.golfpass.com/travel-advisor/courses/2017-indian-bayou-golf-club"},
        {name:"Hombre Golf Club", url:"https://www.golfdigest.com/courses/fl/hombre-golf-club-ugly"}
      ],
      lodging: [
        {name:"Sandestin Golf and Beach Resort", url:"https://www.sandestin.com/golf"},
        {name:"Hilton Sandestin Beach Golf Resort & Spa", url:"https://www.hilton.com/en/hotels/deshihf-hilton-sandestin-beach-golf-resort-and-spa/"},
        {name:"The Henderson, a Salamander Resort", url:"https://www.golfpass.com/travel-advisor/resorts/florida/the-henderson-a-salamander-resort"}
      ],
      restaurants: [
        {name:"AJ's Seafood & Oyster Bar (Destin Harbor)", url:"https://business.destinchamber.com/list/category/restaurants-seafood-549"},
        {name:"The Back Porch Seafood & Oyster House (Destin)", url:"https://business.destinchamber.com/list/member/the-back-porch-seafood-oyster-house-1120"},
        {name:"Bud & Alley's (Seaside)", url:"https://www.budandalleys.com/about/"},
        {name:"George's at Alys Beach", url:"https://www.frommers.com/destinations/destin-and-fort-walton-beach/restaurants/georges-at-alys-beach"}
      ]},
    {matches: "naples",
      courses: [
        {name:"Tiburón Golf Club — Gold Course", url:"https://tiburonnaples.com/golf"},
        {name:"Tiburón Golf Club — Black Course", url:"https://tiburonnaples.com/golf"},
        {name:"The Quarry Golf Club", url:"https://www.golfdigest.com/courses/fl/the-quarry-golf-club-golf-lodge"},
        {name:"Naples Grande Golf Club", url:"https://reesjonesinc.com/courses/naples-grande-golf-club/"},
        {name:"Lely Resort — Flamingo Island Course", url:"https://www.golfpass.com/travel-advisor/courses/15382"},
        {name:"Lely Resort — Mustang Course", url:"https://www.golfpass.com/travel-advisor/courses/14027-lely-resort-golf-country-club-mustang-course"},
        {name:"Lely Resort — Classics Golf Course", url:"https://www.paradisecoast.com/listing/lely-resort-golf-country-club"},
        {name:"Bonita Bay Club — Bay Island Course (members only)", url:"https://www.golfpass.com/courses/1901-bay-island-at-bonita-bay-club/"},
        {name:"Bonita Bay Club — Creekside Course (members only)", url:"https://golfproperty.com/golf-course/bonita-bay-club-creekside-course/"},
        {name:"Raptor Bay Golf Club (Bonita Springs)", url:"https://www.golfpass.com/travel-advisor/resorts/florida/hyatt-regency-coconut-point-resort-and-spa/"},
        {name:"Arrowhead Golf Club", url:"https://www.paradisecoast.com/listing/arrowhead-golf-club"},
        {name:"TPC Treviso Bay", url:"https://foretee.com/courses/Florida/Naples/usa/TPC%20At%20Treviso%20Bay/2942"}
      ],
      lodging: [
        {name:"The Ritz-Carlton Golf Resort, Naples, Tiburón", url:"https://www.ritzcarlton.com/en/hotels/rswrz-the-ritz-carlton-golf-resort-naples-at-tiburon"},
        {name:"The Ritz-Carlton, Naples (Beach Resort)", url:"https://www.ritzcarlton.com/en/hotels/rswrz-the-ritz-carlton-naples"},
        {name:"Naples Grande Beach Resort", url:"https://www.golfbreaks.com/en-us/vacations/naples/naples-grande-beach-resort/naples-grande-golf-course/"},
        {name:"The Golf Lodge at The Quarry", url:"https://www.golfpass.com/travel-advisor/courses/21635-the-golf-lodge-at-the-quarry"},
        {name:"Lely Resort — Greenlinks Villas", url:"https://www.golfpass.com/travel-advisor/resorts/florida/lely-resort-greenlinks-villas/"},
        {name:"Hyatt Regency Coconut Point Resort & Spa (Bonita Springs)", url:"https://www.golfpass.com/travel-advisor/resorts/florida/hyatt-regency-coconut-point-resort-and-spa/"}
      ],
      restaurants: [
        {name:"Truluck's (Fifth Avenue South)", url:"https://paradisecoast.com/node/8316"},
        {name:"The French (Fifth Avenue South)", url:"https://paradisecoast.com/node/8316"},
        {name:"Sails Restaurant (Fifth Avenue South)", url:"https://paradisecoast.com/node/8316"},
        {name:"Osteria Tulia (Fifth Avenue South)", url:"https://paradisecoast.com/node/8316"},
        {name:"Bar Tulia (Fifth Avenue South)", url:"https://paradisecoast.com/node/8316"},
        {name:"Yabba Island Grill (Fifth Avenue South)", url:"https://paradisecoast.com/node/8316"},
        {name:"Third Street South & the Avenues Shopping District (dining & shops)", url:"https://www.paradisecoast.com/listing/third-street-south-and-avenues-shopping-district"}
      ]},
    {matches: "palm beach gardens",
      courses: [
        {name:"The Champion Course at PGA National", url:"https://www.pgaresort.com/golf/champion-course"},
        {name:"The Fazio Course at PGA National", url:"https://troon.com/course/pga-national-resort"},
        {name:"The Palmer Course at PGA National", url:"https://troon.com/course/pga-national-resort"},
        {name:"The Match at PGA National", url:"https://troon.com/course/pga-national-resort"},
        {name:"The Estate Course at PGA National", url:"https://troon.com/course/pga-national-resort"},
        {name:"Sandhill Crane Golf Club", url:"https://www.thepalmbeaches.com/blog/24-best-golf-courses-palm-beach-county"},
        {name:"North Palm Beach Country Club", url:"https://nicklausdesign.com/course/npbcc/"},
        {name:"Abacoa Golf Club", url:"https://abacoagolfclub.com/"},
        {name:"The Golf Club of Jupiter", url:"https://www.golfdigest.com/courses/fl/the-golf-club-of-jupiter"},
        {name:"Jupiter Dunes Golf Course", url:"https://www.golfpass.com/travel-advisor/courses/2130-jupiter-dunes-golf-course"}
      ],
      lodging: [
        {name:"PGA National Resort", url:"https://www.pgaresort.com/"},
        {name:"Hilton Garden Inn Palm Beach Gardens", url:"https://www.hilton.com/en/hotels/pbihhhx"},
        {name:"Jupiter Beach Resort & Spa", url:"https://www.oyster.com/jupiter/hotels/jupiter-beach-resort-and-spa/"},
        {name:"Wyndham Grand Jupiter at Harbourside Place", url:"https://www.wyndhamhotels.com/wyndham-grand/jupiter-florida/wyndham-grand-jupiter/overview"}
      ],
      restaurants: [
        {name:"The Butcher's Club (PGA National Resort)", url:"https://www.pgaresort.com/dining/"},
        {name:"Honeybelle (PGA National Resort)", url:"https://www.pgaresort.com/dining/"},
        {name:"Birdie's Diner (PGA National Resort)", url:"https://www.pgaresort.com/dining/"},
        {name:"Guanabanas (Jupiter)", url:"https://www.afar.com/places/guanabanas-restaurant-jupiter"},
        {name:"True Food Kitchen (Rosemary Square)", url:"https://cityplace.com/dining"},
        {name:"Ruth's Chris Steak House (Rosemary Square)", url:"https://cityplace.com/dining"}
      ]},
    {matches: "port st lucie",
      courses: [
        {name:"Wanamaker Course at PGA Golf Club", url:"https://www.golfpass.com/travel-advisor/courses/2454-wanamaker-course-at-pga-golf-club"},
        {name:"Ryder Course at PGA Golf Club", url:"https://www.golfpass.com/travel-advisor/courses/14035-ryder-course-at-pga-golf-club"},
        {name:"Dye Course at PGA Golf Club", url:"https://www.golfdigest.com/courses/fl/pga-golf-club-in-pga-village-dye-course"},
        {name:"St. Lucie Trail Golf Club", url:"https://www.golfpass.com/travel-advisor/courses/2458-st-lucie-trail-golf-club"},
        {name:"Fairwinds Golf Course", url:"https://www.stlucieco.gov/departments-and-services/parks-recreation-department/fairwinds-golf-course"},
        {name:"Tesoro Club – Palmer Course", url:"https://www.golfpass.com/travel-advisor/courses/21632-the-tesoro-club-palmer-course"},
        {name:"Tesoro Club – Watson Course", url:"https://www.golfpass.com/travel-advisor/courses/21633-the-tesoro-club-watson-course"},
        {name:"St. James Golf Club (The Champion Turf Club at St. James)", url:"https://www.golfpass.com/travel-advisor/courses/21747-the-champion-turf-club-at-st-james"},
        {name:"Island Dunes Country Club", url:"https://www.golfpass.com/travel-advisor/courses/2122-island-dunes-country-club"}
      ],
      lodging: [
        {name:"Hilton Garden Inn at PGA Village / Port St. Lucie", url:"https://www.hilton.com/en/hotels/mlbslgi-hilton-garden-inn-at-pga-village-port-st-lucie"},
        {name:"Sheraton PGA Vacation Resort, Port St. Lucie", url:"https://www.marriott.com/en-us/hotels/pbisp-sheraton-pga-vacation-resort-port-st-lucie/overview/"},
        {name:"Hampton Inn & Suites Port St. Lucie West", url:"https://www.hilton.com/en/hotels/pslwehx-hampton-suites-port-st-lucie-west/"},
        {name:"Homewood Suites by Hilton Port St. Lucie Tradition", url:"https://www.hilton.com/en/hotels/pslhwhw-homewood-suites-port-st-lucie-tradition/"},
        {name:"Marriott Hutchinson Island Resort & Beach Villas, Golf & Marina", url:"https://www.marriott.com/en-us/hotels/pbiir-marriott-hutchinson-island-resort-and-beach-villas-golf-and-marina/overview/"}
      ],
      restaurants: [
        {name:"Meating Street Steak & Seafood (Tradition)", url:"https://www.yahoo.com/lifestyle/restaurant-review-elegant-steakhouse-seafood-090217812.html"},
        {name:"Fernando's Dockside Grille (Port St. Lucie)", url:"https://theculturetrip.com/north-america/usa/florida/articles/top-10-restaurants-in-port-st-lucie-fl-the-best-local-eats"},
        {name:"Conchy Joe's (Jensen Beach)", url:"https://www.fodors.com/world/north-america/usa/florida/palm-beach-and-the-treasure-coast/places/stuart-and-jensen-beach/restaurants"},
        {name:"11 Maple Street (Jensen Beach)", url:"https://www.fodors.com/world/north-america/usa/florida/palm-beach-and-the-treasure-coast/places/stuart-and-jensen-beach/restaurants"},
        {name:"Talk House (Stuart)", url:"https://www.fodors.com/world/north-america/usa/florida/palm-beach-and-the-treasure-coast/places/stuart-and-jensen-beach/restaurants"},
        {name:"District Table and Bar (Stuart)", url:"https://www.fodors.com/world/north-america/usa/florida/palm-beach-and-the-treasure-coast/places/stuart-and-jensen-beach/restaurants"}
      ]},
    {matches: "tucson",
      courses: [
        {name:"Omni Tucson National Resort – Catalina Course", url:"https://www.omnihotels.com/hotels/tucson-national/golf/catalina-course", note:"Parkland design by Robert von Hagge and Bruce Devlin; hosts the PGA TOUR Champions' Cologuard Classic every March."},
        {name:"Omni Tucson National Resort – Sonoran Course", url:"https://www.omnihotels.com/hotels/tucson-national/golf/sonoran-course", note:"Desert-style redesign by Tom Lehman, the resort's second 18."},
        {name:"Sewailo Golf Club", url:"https://www.golfpass.com/travel-advisor/courses/34838-sewailo-golf-club", note:"Notah Begay III (with Ty Butler) design at Casino Del Sol on Tohono O'odham Nation land; Tucson's newest resort 18."},
        {name:"Arizona National Golf Club", url:"https://troon.com/course/arizona-national-golf-club", note:"Public course designed by Robert Trent Jones Jr. with large elevation changes and city/mountain views."},
        {name:"Ventana Canyon Golf & Racquet Club – Mountain Course", url:"https://loewshotels.com/ventana-canyon/discover/golf-tennis/golf", note:"One of two Tom Fazio-designed 18s; home to the famous par-3 3rd, among the most photographed desert holes in golf."},
        {name:"Ventana Canyon Golf & Racquet Club – Canyon Course", url:"https://loewshotels.com/ventana-canyon/discover/golf-tennis/golf", note:"The second Fazio 18 at Ventana Canyon, open to Loews guests on a rotating basis."},
        {name:"The Club at Starr Pass", url:"https://troon.com/course/the-club-at-starr-pass", note:"27 holes rooted in a Bob Cupp/Craig Stadler design with later work by Arnold Palmer; adjacent to the JW Marriott Tucson Starr Pass."},
        {name:"La Paloma Country Club", url:"https://nicklausdesign.com/course/lapaloma/", note:"27-hole Jack Nicklaus Signature design (Ridge, Canyon, Hill nines) tied to the Westin La Paloma Resort & Spa."},
        {name:"The Golf Club at Dove Mountain", url:"https://ritzcarlton.com/en/hotels/tusrz-the-ritz-carlton-dove-mountain/golf", note:"27-hole Jack Nicklaus design (Wild Burro, Saguaro, Tortolita) at the Ritz-Carlton, Dove Mountain; longtime home of the WGC-Accenture Match Play Championship."},
        {name:"El Conquistador Golf Club", url:"https://www.hilton.com/en/hotels/tushthh-el-conquistador-tucson/golf/", note:"Resort golf complex (Cañada and Conquistador courses, plus a seasonal 9) tied to El Conquistador Tucson, A Hilton Resort, in Oro Valley."},
        {name:"Quarry Pines Golf Club", url:"https://www.golfpass.com/travel-advisor/courses/16314-quarry-pines-golf-club", note:"Bargain-priced public 18 built into a former gravel quarry on Tucson's south side."},
        {name:"Randolph North Golf Course", url:"https://troon.com/course/randolph-north-golf-course", note:"Historic municipal course that has hosted PGA and LPGA Tour events; part of the 36-hole Randolph Park complex with the adjoining Dell Urich course."}
      ],
      lodging: [
        {name:"Omni Tucson National Resort & Spa", url:"https://www.omnihotels.com/hotels/tucson-national", note:"On-site 36 holes (Catalina & Sonoran) and the Cologuard Classic's home course."},
        {name:"JW Marriott Tucson Starr Pass Resort & Spa", url:"https://www.marriott.com/en-us/hotels/tussp-jw-marriott-tucson-starr-pass-resort-and-spa/overview/", note:"Adjacent to the 27-hole Club at Starr Pass against the Tucson Mountains."},
        {name:"The Ritz-Carlton, Dove Mountain", url:"https://ritzcarlton.com/en/hotels/tusrz-the-ritz-carlton-dove-mountain/overview/", note:"In Marana, next to the Nicklaus-designed Golf Club at Dove Mountain."},
        {name:"El Conquistador Tucson, A Hilton Resort", url:"https://www.hilton.com/en/hotels/tushthh-el-conquistador-tucson/", note:"Oro Valley resort with its own golf complex and Santa Catalina Mountain views."},
        {name:"Loews Ventana Canyon Resort", url:"https://loewshotels.com/ventana-canyon", note:"Catalina Foothills resort attached to the two Fazio-designed Ventana Canyon courses."},
        {name:"The Westin La Paloma Resort & Spa", url:"https://www.marriott.com/en-us/hotels/tuswi-the-westin-la-paloma-resort-and-spa/overview/", note:"Tied to the 27-hole Jack Nicklaus-designed La Paloma Country Club."}
      ],
      restaurants: [
        {name:"El Charro Café", url:"https://www.elcharrocafe.com", note:"Founded in 1922 and widely cited as America's oldest family-owned Mexican restaurant; a Tucson institution known for its carne seca and chimichangas."},
        {name:"The Parish", url:"https://theparishtucson.com", note:"Southern comfort food made with Southwestern ingredients, on Oracle Road."},
        {name:"Mojo Cuban Kitchen & Rum Bar", url:"https://tucsonfoodie.com/2022/11/09/mojo-cuban-kitchen/", note:"Cuban cooking and a deep rum selection with live music."},
        {name:"Bata", url:"https://downtowntucson.org/go/bata", note:"Downtown spot for seasonal, locally sourced small plates and wood-fired dishes."},
        {name:"The Coronet", url:"https://tucsonfoodie.com/2024/08/14/restaurant-of-the-week-coronet/", note:"Elegant dining inside a historic home in the Barrio Viejo neighborhood."},
        {name:"Rollies Mexican Patio", url:"https://tucsonfoodie.com/news/rollies-mexican-patio-south-12th-avenue", note:"Casual spot built around birria and Sonoran-style Mexican dishes."}
      ]},
    {matches: "williamsburg",
      courses: [
        {name:"Gold Course at Golden Horseshoe Golf Club", url:"https://colonialwilliamsburg.org/stay-play/recreation-wellness/golden-horseshoe-golf-club/", note:"Robert Trent Jones Sr.; opened 1963; restored by Rees Jones, reopened 2017. One of America's first island greens."},
        {name:"Green Course at Golden Horseshoe Golf Club", url:"https://colonialwilliamsburg.org/stay-play/recreation-wellness/golden-horseshoe-golf-club/green-course", note:"Rees Jones; opened 1991 in 105 acres of woodland; over 7,100 yards from the back tees. Hosted USGA championships in the late 1990s."},
        {name:"Spotswood Course at Golden Horseshoe Golf Club", url:"https://colonialwilliamsburg.org/stay-play/recreation-wellness/golden-horseshoe-golf-club/", note:"Robert Trent Jones Sr.; 9-hole, par-31 executive course reconfigured in 1964 from the original 1947 Williamsburg Inn course."},
        {name:"Kingsmill Resort – River Course", url:"https://kingsmill.com/golf/", note:"Pete Dye; opened 1975, renovated 2004. Hosted 38 PGA/LPGA Tour events, including the Michelob Championship and the LPGA's Pure Silk Championship (through 2021)."},
        {name:"Kingsmill Resort – Plantation Course", url:"https://kingsmill.com/golf/", note:"Arnold Palmer & Ed Seay design alongside the River Course."},
        {name:"Ford's Colony – Blackheath Course", url:"https://club.clubcorp.com/Clubs/Ford-s-Colony-Country-Club/Our-Story", note:"Dan Maples; par 71 with water in play on 13 holes; one of three courses at the semi-private club."},
        {name:"Ford's Colony – Blue Heron Course", url:"https://club.clubcorp.com/Clubs/Ford-s-Colony-Country-Club/Our-Story", note:"Dan Maples; the longest of Ford's Colony's three courses, with Champion Bermuda greens."},
        {name:"Ford's Colony – Marsh Hawk Course", url:"https://club.clubcorp.com/Clubs/Ford-s-Colony-Country-Club/Our-Story", note:"Dan Maples; tree-lined fairways with small, undulating greens."},
        {name:"Williamsburg National Golf Club – Jamestown Course", url:"https://www.visitwilliamsburg.com/blog/post/plan-your-golf-trip-williamsburg/", note:"Jack Nicklaus (Nicklaus Design); public course, par 72, roughly 7,000 yards from the championship tees."},
        {name:"Colonial Heritage Golf Club", url:"https://www.visitwilliamsburg.com/blog/post/plan-your-golf-trip-williamsburg/", note:"Arthur Hills; public course in a golf community near Ford's Colony."},
        {name:"Kiskiack Golf Club", url:"https://www.visitwilliamsburg.com/blog/post/plan-your-golf-trip-williamsburg/", note:"John LaFoy; public, walkable, and noted locally as the only Williamsburg-area course with no homes along it."},
        {name:"Stonehouse Golf Club", url:"https://richmondbizsense.com/2019/09/09/stonehouse-golf-club-reopens-still-going-round-for-round-with-mother-nature/", note:"Mike Strantz; par 72, 7,013 yards from the back tees. Closed in 2017, bought by a new owner in Dec. 2018, reopened for play in 2019."},
        {name:"Royal New Kent Golf Club", url:"https://www.golfcoursearchitecture.net/content/artmid/574/articleid/13213", note:"Mike Strantz; closed at the end of 2017; acquired by Wingfield Golf in 2018 and restored, reopening in 2019."},
        {name:"Brickshire Golf Club", url:"https://www.troon.com/locations/brickshire-golf-club/", note:"Curtis Strange is credited with the layout, which riffs on holes from St. Andrews, Augusta National, Pinehurst No. 2 and Riviera; Troon-managed, in Providence Forge toward Richmond."}
      ],
      lodging: [
        {name:"Kingsmill Resort", url:"https://kingsmill.com", note:"Full golf resort on the James River with the River and Plantation Courses on-site."},
        {name:"Williamsburg Inn", url:"https://www.colonialwilliamsburg.org/cwhotels/williamsburg-inn/", note:"Colonial Williamsburg's historic five-star hotel, steps from Golden Horseshoe Golf Club and the Historic Area."},
        {name:"Williamsburg Lodge", url:"https://www.colonialwilliamsburg.org/cwhotels/williamsburg-lodge/", note:"Colonial Williamsburg's larger resort-style hotel, also adjacent to Golden Horseshoe."},
        {name:"Colonial Houses", url:"https://www.historichotels.org/us/hotels-resorts/williamsburg-lodge-and-colonial-houses/", note:"18th-century restored homes and taverns within the Historic Area, operated as part of Colonial Williamsburg's hotel collection."}
      ],
      restaurants: [
        {name:"King's Arms Tavern", url:"https://www.colonialwilliamsburg.org/discover/historic-area/historic-places/a-time-travelers-guide-to-early-american-taverns/the-kings-arms-tavern-history/", note:"Colonial Williamsburg chophouse tavern (est. 1772) with an immersive period dining experience; prime rib and pork chops."},
        {name:"Christiana Campbell's Tavern", url:"https://www.colonialwilliamsburg.org/discover/historic-area/historic-places/a-time-travelers-guide-to-early-american-taverns/the-story-of-christiana-campbells-tavern/", note:"George Washington's favored seafood tavern; known today for crab cakes and spoon bread."},
        {name:"Shields Tavern", url:"https://www.colonialwilliamsburg.org/discover/historic-area/historic-places/a-time-travelers-guide-to-early-american-taverns/the-history-of-shields-tavern/", note:"Colonial Williamsburg tavern well suited to group dinners and events."},
        {name:"Blue Talon Bistro", url:"https://www.visitwilliamsburg.com/blog/post/the-best-restaurants-in-williamsburg-virginia/", note:"American take on French bistro cooking, in Merchants Square."},
        {name:"Fat Canary", url:"https://www.visitwilliamsburg.com/blog/post/the-best-restaurants-in-williamsburg-virginia/", note:"Upscale, tapas-style and inventive New American dishes."},
        {name:"Second Street American Bistro", url:"https://www.visitwilliamsburg.com/blog/post/the-best-restaurants-in-williamsburg-virginia/", note:"Casual American bistro with homestyle dishes."},
        {name:"Waypoint Seafood & Grill", url:"https://www.visitwilliamsburg.com/blog/post/the-best-restaurants-in-williamsburg-virginia/", note:"Tidewater seafood and steaks."},
        {name:"Cochon on 2nd", url:"https://www.visitwilliamsburg.com/blog/post/the-best-restaurants-in-williamsburg-virginia/", note:"New American and classic American favorites."}
      ]},
    {matches: "gulf shores",
      courses: [
        {name:"Kiva Dunes Golf Course", url:"https://en.wikipedia.org/wiki/Kiva_Dunes", note:"Jerry Pate links-style design on the Fort Morgan Peninsula with Gulf-front and Mobile Bay-front holes; the area's top-ranked course."},
        {name:"Craft Farms – Cotton Creek Course", url:"https://www.gulfshores.com/blog/craft-farms-golf-resort-arnold-palmer-design", note:"One of two Arnold Palmer-designed 18s at Craft Farms Golf Resort, with wide fairways, strategic bunkers and water features."},
        {name:"Craft Farms – Cypress Bend Course", url:"https://www.gulfshores.com/blog/craft-farms-golf-resort-arnold-palmer-design", note:"The second Arnold Palmer design at Craft Farms Golf Resort, with rolling terrain, water hazards and undulating greens."},
        {name:"Peninsula Golf & Racquet Club", url:"https://www.golfdigest.com/courses/al/peninsula-golf-and-racquet-club-marshlakes", note:"27-hole Earl Stone design (Marsh, Lakes and Cypress nines) on the Fort Morgan Peninsula next to the Bon Secour National Wildlife Refuge."},
        {name:"Rock Creek Golf Club", url:"https://www.golfpass.com/travel-advisor/courses/16017-rock-creek-golf-club", note:"Earl Stone-designed 18 in Fairhope with elevation changes and wetlands; semi-private, carts included in the green fee."},
        {name:"Lakewood Golf Club – Dogwood Course", url:"https://www.rtjgolf.com/lakewood", note:"At the historic Grand Hotel in Point Clear; winds through marshland with a notable set of par-3 holes, fully renovated in 2018."},
        {name:"Lakewood Golf Club – Azalea Course", url:"https://www.rtjgolf.com/lakewood", note:"The Grand Hotel's other 18, lined with azaleas with a par-5 peninsula green; renovated and reopened in 2019."}
      ],
      lodging: [
        {name:"The Grand Hotel Golf Resort & Spa", url:"https://www.historichotels.org/us/hotels-resorts/grand-hotel-golf-resort-spa/golf", note:"Historic Autograph Collection resort on Mobile Bay in Point Clear; home to the Lakewood Golf Club's two courses."},
        {name:"Perdido Beach Resort", url:"https://www.gulfshores.com/lodging/hotel/perdido-beach-resort/", note:"Beachfront high-rise resort in Orange Beach, close to the marina and Fisher's."},
        {name:"Turquoise Place", url:"https://www.oyster.com/de/orange-beach/hotels/turquoise-place/", note:"Luxury beachfront condo resort in Orange Beach with large multi-bedroom units, popular with groups."},
        {name:"The Beach Club Resort", url:"https://thebeachclub.spectrumresorts.com/", note:"Condo resort on the west end of Gulf Shores with multiple towers, pools and private beach access."},
        {name:"Kiva Dunes", url:"https://en.wikipedia.org/wiki/Kiva_Dunes", note:"Vacation-home and condo community on the Fort Morgan Peninsula adjoining the golf course, with Gulf and bay beach access."}
      ],
      restaurants: [
        {name:"The Original Oyster House", url:"https://www.originaloysterhouse.com/gulf-shores-restaurant/", note:"Long-running Gulf Coast seafood house with a Gulf Shores location."},
        {name:"LuLu's", url:"https://www.gulfshores.com/eatyourway/seafood.aspx", note:"Lucy Buffett's big, family-friendly waterfront restaurant and entertainment complex in Gulf Shores."},
        {name:"The Hangout", url:"https://www.gulfshores.com/eatyourway/seafood.aspx", note:"Iconic beachfront restaurant and bar in Gulf Shores with live music."},
        {name:"Fisher's at Orange Beach Marina", url:"https://www.aaa.com/tripcanvas/restaurant/fisher's-at-orange-beach-marina-upstairs-AA11021", note:"Upscale dockside dining (Upstairs) plus a casual deck (Dockside) overlooking the marina in Orange Beach."},
        {name:"Flora-Bama Lounge", url:"https://www.gulfshores.com/blog/2018/06/04/my-visit-to-a-legendary-roadhouse-flora-bama-lounge/", note:"Legendary beach roadhouse straddling the Alabama/Florida line near Orange Beach, known for live music."},
        {name:"Tacky Jack's", url:"https://www.gulfshores.com/eatyourway/seafood.aspx", note:"Casual seafood and burger spot with locations in both Gulf Shores and Orange Beach."}
      ]},
    {matches: "branson",
      courses: [
        {name:"Payne's Valley", url:"https://bigcedar.com/golf/paynes-valley-course/", note:"Designed by TGR Design (Tiger Woods) — his first public golf-course design; 18 holes plus a bonus par-3 19th. A tribute to Ozarks native Payne Stewart."},
        {name:"Ozarks National", url:"https://golf.com/course/ozarks-national-big-cedar-lodge-golf-top-100-courses-you-can-play/", note:"18-hole championship course designed by Bill Coore and Ben Crenshaw, opened 2019."},
        {name:"Buffalo Ridge Springs", url:"https://bigcedar.com/golf/buffalo-ridge-springs-course/", note:"18-hole championship course designed by Tom Fazio; ranked among America's 100 Greatest Public Courses."},
        {name:"Top of the Rock", url:"https://bigcedar.com/golf/top-of-the-rock-course/", note:"9-hole par-3 course designed by Jack Nicklaus, opened 1997; overlooks Table Rock Lake."},
        {name:"Mountain Top", url:"https://bigcedar.com/?p=600", note:"13-hole, par-3 walking course designed by Gary Player, opened 2025, part of the Top of the Rock complex."},
        {name:"Cliffhangers", url:"https://bigcedar.com/golf/cliffhangers-golf-course/", note:"18-hole par-3 course designed by Johnny Morris and JP Morris, opened summer 2025."},
        {name:"Pointe Royale Golf Club", url:"https://www.golfpass.com/travel-advisor/resorts/missouri/", note:"Local daily-fee course in Branson near Table Rock Lake; celebrated its 40th anniversary in 2026."},
        {name:"Thousand Hills Golf Resort", url:"https://www.where2golf.com/usa-central/thousand-hills-golf-resort/", note:"Local daily-fee course in Branson, marketed as beginner-friendly."},
        {name:"Holiday Hills Golf Club", url:"https://thegolfwire.com/branson-golf-courses-open", note:"Local daily-fee course in Branson with water hazards and Ozark views."}
      ],
      lodging: [
        {name:"Big Cedar Lodge", url:"https://bigcedar.com/accommodations/lodge-rooms", note:"Johnny Morris / Bass Pro Shops resort on Table Rock Lake; on-site access to Payne's Valley, Ozarks National, Buffalo Ridge Springs, Top of the Rock, Mountain Top and Cliffhangers."},
        {name:"Chateau on the Lake Resort Spa & Convention Center", url:"https://www.afar.com/places/chateau-on-the-lake-resort-spa-and-convention-center", note:"AAA Four Diamond resort hotel overlooking Table Rock Lake, a short drive from downtown Branson."},
        {name:"Hilton Branson Landing", url:"https://westgateresorts.com/blog/branson-landing-restaurants", note:"Hotel inside the Branson Landing waterfront/retail district on the Branson Landing walkway."}
      ],
      restaurants: [
        {name:"Devil's Pool", url:"https://bigcedar.com/dining/devils-pool", note:"Big Cedar Lodge's casual Southern-homestyle restaurant, serving breakfast, lunch and dinner."},
        {name:"Saltgrass Steak House", url:"https://westgateresorts.com/blog/branson-landing-restaurants", note:"Texas-style steakhouse at Branson Landing."},
        {name:"White River Fish House", url:"https://westgateresorts.com/blog/branson-landing-restaurants", note:"Seafood restaurant at Branson Landing, including Ozarks trout."},
        {name:"Cantina Laredo", url:"https://westgateresorts.com/blog/branson-landing-restaurants", note:"Mexican restaurant at Branson Landing."},
        {name:"Paula Deen's Family Kitchen", url:"https://westgateresorts.com/blog/branson-landing-restaurants", note:"Southern home-cooking restaurant at Branson Landing."},
        {name:"Guy Fieri's Branson Kitchen + Bar", url:"https://westgateresorts.com/blog/branson-landing-restaurants", note:"American bar-and-grill restaurant at Branson Landing."},
        {name:"Level 2 Steakhouse", url:"https://westgateresorts.com/blog/branson-landing-restaurants", note:"Upscale steakhouse at the Hilton Branson Landing."}
      ]},
    {matches: "bermuda",
      courses: [
        {name:"Port Royal Golf Course", url:"https://www.gotobermuda.com/listings/sports-recreation/port-royal-golf-course"},
        {name:"The Mid Ocean Club", url:"https://www.midoceanclub.com/golf"},
        {name:"Tucker's Point Golf Club", url:"https://www.rosewoodhotels.com/en/bermuda/experiences/calendar/golf"},
        {name:"Five Forts Golf Club", url:"https://www.marriott.com/en-us/hotels/bdaxr-the-st-regis-bermuda-resort/golf/"},
        {name:"Belmont Hills Golf Club", url:"https://www.golfdigest.com/courses/bermuda/belmont-hills-golf-club-belmont-hills"},
        {name:"Turtle Hill Golf Club", url:"https://www.fairmont.com/southampton-bermuda/golf/"},
        {name:"Ocean View Golf Course", url:"https://www.gotobermuda.com/listings/sports-recreation/ocean-view-golf-course"}
      ],
      lodging: [
        {name:"Rosewood Bermuda", url:"https://www.rosewoodhotels.com/en/bermuda"},
        {name:"The St. Regis Bermuda Resort", url:"https://www.marriott.com/en-us/hotels/bdaxr-the-st-regis-bermuda-resort/overview/"},
        {name:"Hamilton Princess & Beach Club", url:"https://www.fairmont.com/en/hotels/bermuda/hamilton-princess-beach-club.html"},
        {name:"Newstead Belmont Hills Golf Resort & Spa", url:"https://gotobermuda.com/profile/newstead-belmont-hills-golf-resort-spa/809"},
        {name:"Grotto Bay Beach Resort", url:"https://grottobay.com/"},
        {name:"Coco Reef Bermuda", url:"https://www.gotobermuda.com/listings/accommodations/coco-reef-resort"},
        {name:"Vacation rentals (Airbnb/VRBO, BTA-registered)", url:"https://gotobermuda.com/bta/vacation-rentals"}
      ],
      restaurants: [
        {name:"Henry VIII Restaurant & Pub", url:"https://www.gotobermuda.com/profile/henry-viii-restaurant-sushi-bar-pub/1208"},
        {name:"Swizzle Inn (Baileys Bay)", url:"https://www.gotobermuda.com/profile/swizzle-inn/1256"},
        {name:"Tempest Bistro", url:"https://www.frommers.com/destinations/bermuda/restaurants/tempest-bistro"},
        {name:"Hog Penny Restaurant & Pub", url:"https://www.gotobermuda.com/index%2Ephp/listings/food-drink/hog-penny-restaurant-pub"},
        {name:"Docksider Pub & Restaurant", url:"https://www.gotobermuda.com/listings/food-drink/docksider-pub-restaurant"},
        {name:"North Rock Brewing Company", url:"https://www.frommers.com/destinations/bermuda/restaurants/northrock-brewing-company"},
        {name:"Frog & Onion Pub", url:"https://www.frommers.com/destinations/bermuda/restaurants/the-frog--onion-pub"},
        {name:"Marcus' (Hamilton Princess)", url:"https://opentable.com/r/marcus-hamilton-princess-and-beach-club"},
        {name:"1609 Bar & Restaurant", url:"https://www.gotobermuda.com/listings/food-drink/1609-bar-restaurant"}
      ]},
    {matches: "bahamas",
      courses: [
        {name:"Albany Golf Course", url:"https://www.albanybahamas.com/golf/"},
        {name:"Royal Blue Golf Course at Baha Mar", url:"https://bahamar.com/golf/"},
        {name:"The Ocean Club Golf Course (Paradise Island)", url:"https://www.fourseasons.com/oceanclub/services_and_amenities/golf/"},
        {name:"Treasure Cay Golf Course (Abaco)", url:"https://www.sandals.com/blog/best-golf-courses-bahamas/"},
        {name:"The Abaco Club on Winding Bay (Abaco)", url:"https://www.sandals.com/blog/best-golf-courses-bahamas/"},
        {name:"The Reef Course at Grand Lucayan (Grand Bahama)", url:"https://tribune242.com/news/2025/nov/28/winter-residents-launch-petition-over-golf-crisis-as-last-gb-course-cuts-hours"},
        {name:"Emerald Bay Golf Club (Exuma)", url:"https://caribbeanmag.com/beaches-exuma-everything-we-know-new-family-resort-bahamas/"}
      ],
      lodging: [
        {name:"Albany (villas and residences)", url:"https://www.albanybahamas.com/"},
        {name:"Baha Mar (Grand Hyatt, Rosewood, SLS)", url:"https://bahamar.com/"},
        {name:"The Ocean Club, A Four Seasons Resort", url:"https://www.fourseasons.com/oceanclub/"},
        {name:"Atlantis Paradise Island", url:"https://www.atlantisbahamas.com/"}
      ],
      restaurants: [
        {name:"The Swimming Pig (Baha Mar)", url:"https://bahamar.com/the-swimming-pig/"},
        {name:"Marcus at Baha Mar Fish + Chop House", url:"https://www.theinfatuation.com/nassau/guides/best-restaurants-nassau-bahamas"},
        {name:"Graycliff (Downtown Nassau)", url:"https://www.theinfatuation.com/nassau/guides/best-restaurants-nassau-bahamas"},
        {name:"Arawak Cay Fish Fry", url:"https://www.nassauparadiseisland.com/best-nassau-paradise-island-restaurants"},
        {name:"Dune (The Ocean Club)", url:"https://www.nassauparadiseisland.com/best-nassau-paradise-island-restaurants"},
        {name:"Sip Sip (The Cove, Atlantis)", url:"https://www.nassauparadiseisland.com/best-nassau-paradise-island-restaurants"},
        {name:"Café Matisse (Downtown Nassau)", url:"https://www.theinfatuation.com/nassau/guides/best-restaurants-nassau-bahamas"},
        {name:"Bamboo Shack (Cable Beach)", url:"https://www.theinfatuation.com/nassau/guides/best-restaurants-nassau-bahamas"},
        {name:"Kyma (Old Fort Bay)", url:"https://www.theinfatuation.com/nassau/guides/best-restaurants-nassau-bahamas"},
        {name:"Cricket Club (Arawak Cay)", url:"https://www.theinfatuation.com/nassau/guides/best-restaurants-nassau-bahamas"},
        {name:"Shuang Ba (Grand Hyatt Baha Mar)", url:"https://www.nassauparadiseisland.com/best-nassau-paradise-island-restaurants"}
      ]}
  ];

  // Real, sourced hole-by-hole par (and stroke index / handicap ranking, where
  // available) for Myrtle Beach area courses, researched from each course's own
  // scorecard or a reputable aggregator (golfpass.com, offcourse.co, golftraxx.com,
  // official course PDFs) — never fabricated. Courses without a verified hole-by-hole
  // breakdown are simply absent from this map; renderScorecardPanel() falls back to a
  // blank/unknown-par grid for those so scoring still works, just without par shown.
  // A few courses are multi-nine (27+ hole) facilities where the source only exposed
  // one specific 18-hole combo/routing (e.g. Aberdeen's Highlands/Meadows, Thistle's
  // Cameron/MacKay) — noted here since a different combo would carry different pars.
  var HOLE_DATA = {
    "Legends Heathland": {pars:[4,4,3,4,5,4,5,3,4,4,4,3,5,4,4,4,3,4], strokeIndex:[3,11,7,13,5,9,15,17,1,4,8,18,12,14,16,2,10,6], yards:[378, 311, 185, 329, 510, 377, 457, 126, 369, 394, 372, 146, 520, 365, 316, 425, 181, 377], par:71, source:"https://www.golfpass.com/travel-advisor/courses/16102-legends-golf-resort-heathland-course"},
    "Legends Moorland": {pars:[4,5,4,4,3,5,3,4,4,4,5,4,3,4,5,4,3,4], strokeIndex:[17,5,9,1,15,13,7,11,3,8,10,4,18,16,2,14,12,6], yards:[335, 486, 364, 421, 150, 471, 200, 332, 406, 324, 445, 379, 123, 300, 550, 223, 151, 385], par:72, source:"https://www.golfpass.com/travel-advisor/courses/16086-legends-golf-resort-moorland-course"},
    "Legends Parkland": {pars:[4,4,3,5,3,4,4,5,4,4,5,4,3,4,5,3,4,4], strokeIndex:[18,4,16,8,12,2,6,10,14,17,15,1,9,7,5,11,13,3], yards:[327, 351, 163, 498, 168, 384, 357, 483, 279, 339, 464, 392, 174, 366, 501, 177, 339, 386], par:72, source:"https://www.golfpass.com/travel-advisor/courses/16090-legends-golf-resort-parkland-course"},
    "Oyster Bay Golf Links": {pars:[4,4,4,3,5,3,4,3,5,4,4,4,4,5,3,4,3,4], strokeIndex:[7,1,3,11,9,17,13,15,5,4,6,18,14,16,8,2,10,12], yards:[309, 359, 394, 159, 473, 135, 333, 139, 470, 399, 400, 313, 276, 474, 103, 389, 106, 345], par:70, source:"https://offcourse.co/courses/scorecard/oyster-bay-golf-links"},
    "Aberdeen Country Club": {pars:[5,4,3,4,5,4,3,4,4,4,5,4,3,4,4,5,3,4], strokeIndex:[7,11,15,13,1,9,17,5,3,16,6,14,18,10,12,2,8,4], yards:[491, 358, 138, 337, 514, 345, 144, 353, 389, 306, 494, 300, 129, 358, 365, 546, 160, 352], par:72, source:"https://www.golfpass.com/travel-advisor/courses/1482-aberdeen-country-club-highlands-meadows"},
    "Arcadian Shores Golf Club": {pars:[5,3,5,4,4,4,4,3,4,5,4,4,4,4,3,5,3,4], strokeIndex:[8,4,10,12,2,6,18,16,14,9,3,13,1,11,15,7,17,5], yards:[486, 148, 465, 370, 370, 373, 330, 151, 338, 444, 357, 355, 367, 271, 168, 511, 138, 384], par:72, source:"https://www.golfpass.com/travel-advisor/courses/14862-arcadian-shores-golf-club"},
    "Arrowhead Country Club": {pars:[4,5,3,4,4,3,4,5,4,4,4,5,4,3,4,4,3,5], strokeIndex:[7,1,5,11,17,13,3,9,15,6,14,8,16,18,12,2,10,4], yards:[368, 528, 181, 339, 315, 171, 363, 525, 333, 373, 356, 536, 336, 116, 346, 379, 171, 506], par:72, source:"https://www.golfpass.com/travel-advisor/courses/16099-lakes-cypress-at-arrowhead-country-club"},
    "Azalea Sands Golf Club": {pars:[4,5,3,4,4,3,4,4,5,5,4,4,4,3,5,4,3,4], strokeIndex:[15,17,5,1,7,13,9,11,3,18,10,2,12,14,6,4,16,8], yards:[325, 410, 169, 372, 368, 183, 345, 305, 496, 461, 325, 374, 340, 165, 495, 370, 148, 365], par:72, source:"https://www.golfpass.com/travel-advisor/courses/1495-azalea-sands-golf-course"},
    "Barefoot Resort – Dye Course": {pars:[4,4,3,4,5,3,4,5,4,4,4,5,4,4,3,5,3,4], strokeIndex:[6,14,12,18,10,8,2,16,4,13,1,15,17,3,7,11,9,5], yards:[366, 327, 160, 324, 472, 171, 375, 445, 405, 287, 366, 452, 343, 367, 167, 502, 164, 371], par:72, source:"https://www.golfpass.com/travel-advisor/courses/1494-barefoot-resort-golf-dye-course"},
    "Barefoot Resort – Fazio Course": {pars:[4,4,3,5,4,3,5,3,4,5,3,5,4,4,4,3,4,4], strokeIndex:[9,1,17,7,3,13,5,15,11,4,16,6,2,10,14,18,8,12], yards:[388, 458, 167, 551, 472, 178, 552, 173, 408, 550, 188, 533, 374, 380, 346, 196, 415, 453], par:71, source:"https://www.golfpass.com/travel-advisor/courses/1493-barefoot-resort-golf-fazio-course"},
    "Barefoot Resort – Love Course": {pars:[4,5,3,4,4,4,4,5,3,4,3,4,5,4,3,4,4,5], strokeIndex:[13,7,15,17,1,9,5,3,11,16,18,2,8,10,14,12,6,4], yards:[307, 473, 160, 274, 418, 340, 390, 487, 191, 310, 121, 393, 447, 363, 154, 321, 391, 529], par:72, source:"https://www.golfpass.com/travel-advisor/courses/1492-barefoot-resort-golf-love-course"},
    "Barefoot Resort – Norman Course": {pars:[4,4,3,4,5,4,3,4,5,3,4,4,4,4,5,3,4,5], strokeIndex:[11,9,13,5,7,1,15,17,3,14,6,2,4,18,10,16,12,8], yards:[377, 397, 194, 427, 581, 445, 171, 337, 556, 203, 420, 438, 440, 387, 511, 167, 405, 552], par:72, source:"https://www.golfpass.com/travel-advisor/courses/1491-barefoot-resort-golf-norman-course"},
    "Beachwood Golf Club": {pars:[5,4,4,3,4,4,4,3,5,4,4,4,4,5,3,4,5,3], strokeIndex:[15,11,5,9,3,1,17,7,13,18,2,16,14,4,8,12,10,6], yards:[504, 341, 366, 143, 371, 387, 324, 169, 510, 307, 356, 341, 381, 552, 180, 354, 468, 197], par:72, source:"https://www.golfpass.com/travel-advisor/courses/1496-beachwood-golf-club"},
    "Blackmoor Golf Club": {pars:[4,3,5,3,4,3,5,4,4,4,4,4,5,4,3,4,3,5], strokeIndex:[7,15,1,17,9,13,3,11,5,6,10,14,2,8,16,4,18,12], yards:[393, 170, 490, 140, 343, 170, 520, 347, 358, 365, 318, 342, 478, 362, 150, 390, 158, 493], par:71, source:"https://www.golfpass.com/travel-advisor/courses/1489-blackmoor-golf-club"},
    "Burning Ridge Golf Club": {pars:[5,3,4,4,3,4,5,4,4,4,4,3,4,4,5,4,3,5], strokeIndex:[2,16,4,6,18,12,10,14,8,9,1,3,15,13,7,17,5,11], yards:[546, 153, 367, 317, 175, 323, 455, 305, 346, 386, 427, 200, 371, 377, 457, 346, 164, 501], par:72, source:"https://www.golfpass.com/travel-advisor/courses/1451-burning-ridge-golf-course"},
    "Crow Creek Golf Club": {pars:[4,4,5,4,4,3,5,3,4,4,4,5,3,4,4,3,4,5], strokeIndex:[17,1,5,7,9,13,3,15,11,12,16,2,18,4,10,14,6,8], yards:[331, 379, 475, 324, 355, 165, 534, 168, 351, 347, 313, 508, 142, 412, 359, 156, 353, 516], par:72, source:"https://www.golfpass.com/travel-advisor/courses/16386-crow-creek-golf-club/scorecard-and-layout"},
    "Colonial Charters Golf Club": {pars:[5,4,5,3,4,4,4,4,3,3,4,4,4,3,4,5,3,5], strokeIndex:[3,17,11,15,7,5,9,1,13,14,8,10,18,12,2,6,4,16], yards:[499, 363, 469, 159, 330, 359, 278, 398, 115, 190, 369, 339, 365, 176, 407, 549, 199, 469], par:71, source:"https://www.golfpass.com/travel-advisor/courses/19739-colonial-charters-golf-club"},
    "Crown Park Golf Club": {pars:[4,4,4,3,4,5,4,3,5,4,5,4,3,4,5,4,4,3], strokeIndex:[17,7,1,3,13,11,5,15,9,10,12,6,16,18,2,8,4,14], yards:[333, 358, 376, 187, 326, 454, 353, 151, 463, 310, 444, 335, 147, 368, 516, 350, 388, 145], par:72, source:"https://www.golfpass.com/travel-advisor/courses/16128-crown-park-golf-course"},
    "Eagle Nest Golf Club": {pars:[5,4,4,3,5,4,3,4,4,4,4,3,5,4,4,4,5,3], strokeIndex:[14,16,8,10,4,6,18,2,12,13,15,17,5,9,11,1,3,7], yards:[492, 332, 380, 150, 518, 407, 157, 387, 343, 338, 359, 157, 507, 367, 366, 416, 576, 164], par:72, source:"https://www.golfpass.com/travel-advisor/courses/1497-eagle-nest-golf-club"},
    "Founders Club at Pawleys Island": {pars:[4,4,3,4,3,5,4,4,5,5,3,5,4,4,4,3,4,4], strokeIndex:[17,1,13,3,15,11,9,7,5,4,12,10,14,2,16,18,6,8], yards:[381, 432, 190, 395, 209, 546, 396, 427, 559, 542, 186, 511, 372, 449, 392, 146, 501, 373], par:72, source:"https://www.golfpass.com/travel-advisor/courses/1503-founders-club-of-pawleys-island"},
    "Glen Dornoch Waterway Golf Links": {pars:[4,4,4,3,5,4,3,5,4,5,4,4,5,3,4,4,3,4], strokeIndex:[11,9,13,17,3,7,15,5,1,4,10,14,8,18,12,2,16,6], yards:[292, 335, 272, 137, 532, 352, 166, 512, 406, 472, 351, 330, 487, 147, 342, 371, 164, 367], par:72, source:"https://www.golfpass.com/travel-advisor/courses/1477-glen-dornoch-waterway-golf-links"},
    "Grande Dunes Resort Club": {pars:[4,3,4,5,4,4,5,3,4,4,3,4,5,3,4,4,5,4], strokeIndex:[10,16,6,4,14,18,12,8,2,13,17,15,1,5,7,3,11,9], yards:[396, 137, 378, 506, 383, 305, 495, 155, 386, 385, 124, 350, 499, 158, 400, 365, 477, 373], par:72, source:"https://www.golfpass.com/travel-advisor/courses/16133-grande-dunes-resort-club"},
    "Hackler Course": {pars:[5,4,4,4,3,5,3,4,4,3,5,4,4,4,3,5,4,4], strokeIndex:[1,3,11,15,17,9,13,7,5,18,2,6,8,12,10,16,14,4], yards:[547, 323, 391, 351, 145, 517, 175, 381, 382, 137, 490, 412, 371, 348, 170, 474, 351, 340], par:72, source:"https://www.golfpass.com/courses/14866-general-james-hackler-golf-course-at-coastal-carolina-university/scorecard-and-layout"},
    "Heritage Club": {pars:[4,5,4,4,4,3,4,3,4,5,3,4,3,4,4,4,4,5], strokeIndex:[13,1,3,9,11,5,7,17,15,16,18,12,10,2,6,4,8,14], yards:[369, 536, 404, 420, 384, 165, 399, 135, 320, 507, 125, 332, 175, 381, 426, 374, 388, 470], par:71, source:"https://offcourse.co/courses/scorecard/heritage-golf-club-2/"},
    "International Club of Myrtle Beach": {pars:[4,4,3,4,5,3,4,4,5,4,3,5,4,3,4,4,4,5], strokeIndex:[14,6,18,4,16,10,2,8,12,3,17,15,5,13,1,9,7,11], yards:[348, 364, 156, 334, 508, 172, 385, 360, 486, 396, 154, 454, 393, 165, 406, 364, 396, 526], par:72, source:"https://offcourse.co/courses/scorecard/international-club-of-myrtle-beach/"},
    "Pawleys Plantation Golf & Country Club": {pars:[5,4,3,5,4,4,3,4,4,4,5,4,3,5,4,4,3,4], strokeIndex:[9,1,15,13,7,3,17,5,11,10,4,16,18,6,12,2,14,8], yards:[484, 408, 162, 468, 353, 382, 131, 387, 358, 301, 542, 331, 120, 471, 364, 405, 139, 372], par:72, source:"https://www.pawleysplantation.com/photos-scorecard/"},
    "Myrtle Beach National - West Course": {pars:[5,4,4,3,4,5,4,3,4,5,4,4,3,4,4,4,5,3], strokeIndex:[15,17,3,13,1,9,7,11,5,18,4,12,16,8,2,6,14,10], yards:[453, 302, 352, 153, 393, 482, 365, 156, 374, 465, 384, 338, 137, 361, 387, 380, 466, 165], par:72, source:"https://www.offcourse.co/courses/scorecard/myrtle-beach-national-golf-club"},
    "Panthers Run Golf Links": {pars:[4,3,4,4,5,3,4,4,5,4,3,4,5,4,4,5,3,4], strokeIndex:[9,13,7,1,17,11,3,15,5,4,18,14,6,8,10,12,16,2], yards:[404, 177, 427, 431, 525, 215, 396, 389, 571, 401, 192, 384, 554, 434, 412, 548, 204, 425], par:72, source:"https://18birdies.com/golf-courses/club/ae975e10-86ac-11e4-8c28-020000005b00/panthers-run-golf-links"},
    "River Hills Golf & Country Club": {pars:[4,5,3,4,4,3,5,4,4,4,5,3,4,4,3,4,5,4], strokeIndex:[14,4,18,10,6,16,2,12,8,11,3,15,9,5,17,13,1,7], yards:[305, 497, 170, 385, 401, 162, 485, 368, 384, 365, 548, 190, 366, 404, 137, 343, 491, 400], par:72, source:"https://offcourse.co/courses/scorecard/river-hills-golf-country-club"},
    "River Club": {pars:[4,3,5,4,5,4,4,3,4,4,4,3,5,4,3,4,5,4], strokeIndex:[4,14,8,18,2,10,6,16,12,7,5,15,9,3,17,1,11,13], yards:[346, 160, 510, 350, 532, 314, 356, 155, 300, 315, 375, 165, 500, 385, 142, 385, 492, 320], par:72, source:"https://offcourse.co/courses/scorecard/river-club"},
    "Sea Trail – Rees Jones Course": {pars:[4,3,4,4,3,4,4,5,5,4,4,4,3,4,5,4,3,5], strokeIndex:[5,17,15,11,13,3,1,7,9,10,8,6,18,14,4,2,16,12], yards:[405, 178, 350, 365, 155, 375, 385, 482, 510, 328, 395, 385, 127, 320, 535, 405, 144, 490], par:72, source:"https://offcourse.co/courses/scorecard/sea-trail-resort-golf-links"},
    "Sea Trail – Maples Course": {pars:[4,4,3,5,3,5,4,4,4,4,3,5,4,4,5,4,3,4], strokeIndex:[15,5,17,9,13,7,3,11,1,2,18,12,14,6,4,16,10,8], yards:[295, 335, 150, 525, 170, 535, 375, 380, 445, 400, 155, 490, 325, 345, 553, 345, 177, 330], par:72, source:"https://offcourse.co/courses/scorecard/sea-trail-resort-golf-links"},
    "TPC Myrtle Beach": {pars:[4,5,4,4,3,5,3,4,4,4,4,4,3,5,4,4,3,5], strokeIndex:[9,7,3,5,15,11,17,13,1,12,8,18,14,16,2,10,6,4], yards:[377, 547, 447, 452, 158, 522, 187, 370, 472, 387, 425, 333, 205, 502, 445, 390, 193, 538], par:72, source:"https://18birdies.com/golf-courses/club/ae7ecd00-86ac-11e4-8c28-020000005b00/tpc-myrtle-beach"},
    "Whispering Pines Golf Course": {pars:[4,3,5,4,4,3,5,4,4,4,3,5,4,5,4,4,3,4], strokeIndex:[17,9,7,13,11,3,5,1,15,16,14,2,18,8,6,12,10,4], yards:[353, 142, 458, 366, 389, 151, 460, 390, 378, 390, 169, 538, 288, 463, 398, 381, 161, 370], par:72, source:"https://offcourse.co/courses/scorecard/whispering-pines-golf-course-5"},
    "Wild Wing Plantation – Avocet Course": {pars:[4,4,4,5,3,4,5,3,4,4,5,3,4,4,5,4,3,4], strokeIndex:[9,17,3,5,11,1,7,15,13,12,6,8,16,18,10,2,14,4], yards:[352, 348, 399, 501, 145, 406, 523, 145, 323, 398, 454, 186, 344, 265, 461, 430, 165, 381], par:72, source:"https://offcourse.co/courses/scorecard/wild-wing-plantation/"},
    "Willbrook Plantation Golf Club": {pars:[4,4,5,3,4,3,4,5,4,4,4,3,4,4,5,4,3,5], strokeIndex:[7,5,11,13,3,15,9,1,17,14,8,16,10,12,2,4,18,6], yards:[400, 360, 520, 155, 369, 127, 324, 501, 355, 356, 329, 180, 342, 380, 538, 381, 160, 515], par:72, source:"https://offcourse.co/courses/scorecard/willbrook-plantation-golf-club"},
    "Wizard Golf Club": {pars:[5,3,4,3,4,3,5,4,4,4,5,3,4,5,4,4,3,4], strokeIndex:[1,15,7,17,9,13,3,5,11,14,4,18,10,2,12,6,16,8], yards:[534, 147, 379, 149, 364, 173, 534, 376, 356, 338, 479, 138, 372, 485, 369, 396, 155, 394], par:71, source:"https://offcourse.co/courses/scorecard/wizard-golf-club/"},
    "Wedgefield Country Club": {pars:[5,4,3,5,4,3,4,4,4,4,4,4,3,4,4,3,5,4], strokeIndex:[9,11,17,15,1,7,5,3,13,18,8,4,12,2,6,14,10,16], yards:[480, 359, 151, 468, 401, 185, 381, 389, 368, 325, 365, 402, 155, 398, 374, 130, 436, 353], par:71, source:"https://offcourse.co/courses/scorecard/wedgefield-plantation-country-club"},
    "Caledonia Golf & Fish Club": {pars:[4,5,3,4,4,3,4,5,3,5,3,4,4,4,4,4,3,4], strokeIndex:[12,8,14,6,2,16,4,10,18,15,13,9,5,7,3,1,17,11], yards:[350, 553, 175, 357, 376, 150, 346, 512, 110, 531, 153, 414, 380, 363, 441, 400, 148, 377], par:70, source:"https://offcourse.co/courses/scorecard/caledonia-golf-fish-club/"},
    "Diamondback Golf Club": {pars:[5,4,3,4,5,4,4,4,3,4,5,3,4,4,3,4,4,5], strokeIndex:[7,3,17,13,5,1,9,11,15,16,8,18,2,14,12,10,4,6], yards:[456, 371, 172, 339, 472, 408, 363, 319, 185, 396, 490, 135, 379, 346, 153, 329, 404, 506], par:72, source:"https://offcourse.co/courses/scorecard/diamondback-golf-club-1"},
    "Dunes Golf and Beach Club": {pars:[4,4,4,5,3,4,4,4,3,4,4,3,5,4,5,4,3,4], strokeIndex:null, yards:[425, 485, 454, 532, 216, 450, 426, 475, 219, 375, 450, 195, 625, 500, 539, 370, 170, 441], par:71, source:"https://pgatourmedia.pgatourhq.com/static-assets/page/files/tours/2024/pgatour/myrtlebeachclassic/scorecards/Scorecard.pdf"},
    "Long Bay Golf Club": {pars:[4,5,4,4,3,4,5,3,4,4,5,4,3,4,5,4,3,4], strokeIndex:[11,3,5,1,13,17,7,15,9,16,10,6,18,8,14,4,12,2], yards:[377, 524, 364, 419, 149, 363, 485, 147, 327, 315, 498, 375, 125, 361, 449, 380, 170, 368], par:72, source:"https://offcourse.co/courses/scorecard/long-bay-club"},
    "Lions Paw Golf Links": {pars:[4,5,3,4,4,3,4,5,4,4,3,4,5,4,4,4,3,5], strokeIndex:[3,17,7,1,5,9,11,15,13,6,8,10,18,4,2,16,14,12], yards:[387, 477, 178, 385, 399, 175, 364, 495, 352, 375, 188, 372, 493, 396, 408, 353, 154, 506], par:72, source:"https://golftraxx.com/scorecard?course_name=Lions+Paw+Golf+Links&zipcode=28469&static=true"},
    "Lockwood Folly": {pars:[4,3,5,4,4,3,5,4,4,5,3,4,4,4,4,3,4,5], strokeIndex:null, yards:[378, 175, 443, 346, 372, 183, 488, 335, 352, 485, 157, 402, 375, 341, 363, 184, 335, 453], par:72, source:"https://offcourse.co/courses/scorecard/lockwood-folly-country-club"},
    "Meadowlands Golf Club": {pars:[4,4,4,5,3,4,4,3,5,4,3,4,4,5,3,4,4,5], strokeIndex:[7,5,1,15,13,3,17,11,9,12,10,4,2,14,18,6,16,8], yards:[379, 390, 408, 452, 150, 385, 356, 148, 471, 347, 158, 389, 382, 439, 125, 352, 309, 440], par:72, source:"https://offcourse.co/courses/scorecard/meadowlands-golf-club/"},
    "Myrtle Beach National - Kings North": {pars:[5,4,4,3,4,5,4,3,4,5,4,3,4,4,5,4,3,4], strokeIndex:[10,8,12,16,14,2,6,18,4,13,5,9,15,11,1,7,17,3], yards:[459, 371, 319, 107, 301, 497, 357, 159, 382, 481, 389, 110, 379, 384, 473, 370, 119, 367], par:72, source:"https://www.myrtlebeachnational.com/wp-content/uploads/2023/03/MBN-Kings-North_5x12_Sept-2021-1.pdf"},
    "Myrtlewood Golf Club - Palmetto Course": {pars:[4,4,4,3,4,5,3,5,4,5,3,4,5,4,4,4,3,4], strokeIndex:null, yards:[379, 378, 366, 165, 389, 519, 153, 523, 369, 503, 190, 345, 511, 366, 419, 394, 162, 377], par:72, source:"https://golftraxx.com/scorecard?course_name=Myrtlewood+Golf+Club+-+Palmetto+Course&fulladdress=1500+48th+Avenue+North+Ext.+Myrtle+Beach+SC&zipcode=29578&static=true"},
    "The Pearl Golf Links": {pars:[5,3,3,5,3,4,4,4,5,4,3,5,3,4,4,5,3,4], strokeIndex:null, yards:[498, 171, 147, 491, 158, 370, 326, 371, 544, 354, 182, 536, 149, 388, 335, 530, 191, 388], par:71, source:"https://myrtlebeachgolftalk.com/wp-content/uploads/wpforo/attachments/10/252-Pearl-East-Scorecard.pdf"},
    "Prestwick Country Club": {pars:[4,5,4,3,4,5,3,4,4,4,5,3,4,4,5,4,3,4], strokeIndex:null, yards:[354, 512, 430, 182, 335, 526, 179, 403, 381, 375, 473, 156, 364, 430, 536, 384, 196, 417], par:72, source:"https://offcourse.co/courses/scorecard/prestwick-country-club"},
    "Rivers Edge Golf Club": {pars:[4,4,5,4,3,4,4,3,5,4,5,3,4,4,3,4,5,4], strokeIndex:[7,11,15,13,17,1,5,9,3,10,2,8,16,18,4,6,12,14], yards:[357, 338, 510, 350, 118, 398, 385, 165, 509, 328, 490, 135, 350, 275, 165, 370, 440, 350], par:72, source:"https://offcourse.co/courses/scorecard/rivers-edge-golf-club"},
    "Sandpiper Bay Golf & Country Club": {pars:[5,3,4,4,5,3,4,3,4,4,5,3,5,4,3,5,3,4], strokeIndex:[6,16,10,4,8,14,12,18,2,7,5,11,17,13,15,3,9,1], yards:[536, 165, 354, 393, 549, 172, 342, 153, 412, 369, 563, 177, 496, 373, 162, 536, 178, 395], par:71, source:"https://offcourse.co/courses/scorecard/sandpiper-bay-golf-country-club"},
    "Shaftesbury Glen": {pars:[4,5,4,3,5,4,4,3,4,4,3,4,5,4,3,5,4,4], strokeIndex:[11,3,5,17,7,13,15,9,1,16,18,10,8,4,12,6,14,2], yards:[366, 522, 376, 148, 515, 360, 348, 185, 425, 338, 157, 364, 497, 408, 177, 498, 329, 410], par:72, source:"https://offcourse.co/courses/scorecard/shaftesbury-glen-golf-fish-club"},
    "Thistle Golf Club": {pars:[4,4,4,3,5,4,4,3,5,4,4,3,4,4,3,5,4,5], strokeIndex:null, yards:[326, 326, 363, 134, 446, 376, 337, 164, 477, 371, 334, 159, 347, 371, 144, 526, 340, 500], par:72, source:"https://offcourse.co/courses/scorecard/thistle-golf-club"},
    "Tradition Club": {pars:[4,3,4,5,3,4,4,4,5,5,4,3,4,5,3,4,4,4], strokeIndex:null, yards:[323, 165, 300, 510, 179, 347, 377, 408, 453, 520, 415, 147, 377, 450, 157, 399, 379, 407], par:72, source:"https://www.golflink.com/golf-courses/sc/pawleys-island/the-tradition-golf-club"},
    "True Blue Golf Club": {pars:[5,4,3,5,4,4,3,4,5,5,3,4,4,3,5,3,4,4], strokeIndex:[1,11,15,5,13,9,17,7,3,8,18,10,14,16,4,12,2,6], yards:[499, 316, 141, 503, 392, 346, 151, 335, 517, 559, 130, 371, 375, 138, 506, 181, 395, 350], par:72, source:"https://www.truebluegolf.com/scorecard/"},
    "Pine Lakes Country Club": {pars:[4,3,4,4,5,4,4,3,4,5,3,4,4,4,3,4,4,4], strokeIndex:[15,9,1,17,3,7,13,5,11,10,18,8,2,16,14,12,6,4], yards:[317, 161, 408, 324, 410, 352, 330, 163, 299, 500, 127, 371, 404, 412, 316, 146, 329, 387], par:70, source:"https://golftraxx.com/scorecard?course_name=Pine+Lakes+International+Country+Club&fulladdress=5603+Woodside+Ave+Myrtle+Beach+SC&zipcode=29577&static=true"},
    "Myrtlewood Golf Club - PineHills Course": {pars:[4,4,5,3,4,3,4,4,5,4,3,4,5,4,5,4,3,4], strokeIndex:[9,13,1,15,11,17,7,3,5,8,16,14,4,10,2,12,18,6], yards:[352, 324, 482, 173, 342, 165, 334, 394, 485, 372, 142, 360, 486, 373, 469, 351, 134, 374], par:72, source:"https://golftraxx.com/scorecard?course_name=Myrtlewood+Golf+Club+-Pinehills&zipcode=29577&static=true"},
    // Bahamas. Pars and men's handicap holes match on GolfPass and All Square
    // (All Square lists the same yardages in meters). Yardage is the Blue tee.
    "The Ocean Club Golf Course (Paradise Island)": {pars:[4,5,3,4,4,5,4,3,4,4,4,3,5,3,4,5,4,4], strokeIndex:[11,7,13,1,9,15,5,17,3,8,10,2,18,6,16,14,12,4], yards:[359, 542, 135, 398, 402, 482, 368, 166, 343, 389, 360, 181, 512, 168, 283, 475, 290, 414], par:72, tee:"Blue", rating:71.4, slope:133, source:"https://www.golfpass.com/travel-advisor/courses/16938-the-ocean-club"},
    // Albany: pars agree on GolfPass, All Square and the 2023 Hero World Challenge
    // card. Handicap holes are GolfPass's (the tournament guide confirms hole 4 is
    // #2 and hole 16 the hardest). Yardage is the Orange tee. No rating/slope published.
    "Albany Golf Course": {pars:[4,3,5,4,3,5,4,3,5,4,5,3,4,4,5,4,3,4], strokeIndex:[4,12,14,2,16,10,18,6,8,7,11,9,5,17,15,1,13,3], yards:[388, 155, 490, 436, 163, 537, 298, 189, 533, 388, 532, 180, 428, 289, 515, 422, 146, 415], par:72, tee:"Orange", source:"https://www.golfpass.com/travel-advisor/courses/34986-albany-golf-course"},
  };

  // Real, verified coordinates for every course/restaurant/lodging entry in
  // COURSE_DIRECTORIES — each traced to the venue's own site, an official
  // aggregator (GolfPass), or a cross-checked map listing (never estimated
  // or interpolated). Used to plot pins on the trip map and compute real
  // distances between where a group is staying and where they're playing
  // or eating. A name absent here just has no map pin — nothing fails.
  var LOCATION_DATA = {
    "Legends Heathland": {lat:33.75006, lng:-78.97103, address:"1500 Legends Dr, Myrtle Beach, SC 29579"},
    "Legends Moorland": {lat:33.75006, lng:-78.97103, address:"1500 Legends Dr, Myrtle Beach, SC 29579"},
    "Legends Parkland": {lat:33.75006, lng:-78.97103, address:"1500 Legends Dr, Myrtle Beach, SC 29579"},
    "Oyster Bay Golf Links": {lat:33.88462, lng:-78.53168, address:"614 Lakeshore Dr, Sunset Beach, NC 28468"},
    "Aberdeen Country Club": {lat:33.92595, lng:-78.71999, address:"701 Bucks Trail, Longs, SC 29568"},
    "Arcadian Shores Golf Club": {lat:33.77931, lng:-78.77666, address:"701 Hilton Rd, Myrtle Beach, SC 29572"},
    "Arrowhead Country Club": {lat:33.71371, lng:-78.95131, address:"1201 Burcale Rd, Myrtle Beach, SC 29579"},
    "Azalea Sands Golf Club": {lat:33.80993, lng:-78.70961, address:"2100 Hwy 17 S, North Myrtle Beach, SC 29582"},
    "Barefoot Resort – Dye Course": {lat:33.81237, lng:-78.74675, address:"2600 Pete Dye Dr, North Myrtle Beach, SC 29582"},
    "Barefoot Resort – Fazio Course": {lat:33.80503, lng:-78.75407, address:"4980 Barefoot Resort Bridge Rd, North Myrtle Beach, SC 29582"},
    "Barefoot Resort – Love Course": {lat:33.80503, lng:-78.75407, address:"4980 Barefoot Resort Bridge Rd, North Myrtle Beach, SC 29582"},
    "Barefoot Resort – Norman Course": {lat:33.80503, lng:-78.75407, address:"4980 Barefoot Resort Bridge Rd, North Myrtle Beach, SC 29582"},
    "Beachwood Golf Club": {lat:33.81437, lng:-78.69943, address:"1520 Highway 17 South, North Myrtle Beach, SC 29582"},
    "Blackmoor Golf Club": {lat:33.60462, lng:-79.07303, address:"6100 Longwood Dr, Murrells Inlet, SC 29576"},
    "Burning Ridge Golf Club": {lat:33.77679, lng:-79.00345, address:"500 Burning Ridge Rd, Conway, SC 29526"},
    "Crow Creek Golf Club": {lat:33.93498, lng:-78.57888, address:"490 S Crow Creek Dr, Calabash, NC 28467"},
    "Colonial Charters Golf Club": {lat:33.89500, lng:-78.68513, address:"301 Charter Dr, Longs, SC 29568"},
    "Crown Park Golf Club": {lat:33.99395, lng:-78.75257, address:"2225 Hwy 9 W, Longs, SC 29568"},
    "Eagle Nest Golf Club": {lat:33.87492, lng:-78.64866, address:"401 Eagles Nest Rd, Little River, SC 29566"},
    "Founders Club at Pawleys Island": {lat:33.42355, lng:-79.16938, address:"7829 Ocean Hwy, Pawleys Island, SC 29585"},
    "Glen Dornoch Waterway Golf Links": {lat:33.87711, lng:-78.59873, address:"4840 Glen Dornoch Way, Little River, SC 29566"},
    "Grande Dunes Resort Club": {lat:33.76858, lng:-78.81641, address:"8700 Golf Village Ln, Myrtle Beach, SC 29579"},
    "Hackler Course": {lat:33.78910, lng:-79.01042, address:"107 Citadel Drive, Conway, SC 29526"},
    "Heritage Club": {lat:33.43980, lng:-79.15797, address:"478 Heritage Dr, Pawleys Island, SC 29585"},
    "International Club of Myrtle Beach": {lat:33.59727, lng:-79.04211, address:"1560 International Club Blvd, Murrells Inlet, SC 29576"},
    "Pawleys Plantation Golf & Country Club": {lat:33.42033, lng:-79.14450, address:"70 Tanglewood Dr, Pawleys Island, SC 29585"},
    "Myrtle Beach National - West Course": {lat:33.79102, lng:-78.96626, address:"4900 National Dr, Myrtle Beach, SC 29579"},
    "Panthers Run Golf Links": {lat:33.93824, lng:-78.48883, address:"351 Ocean Ridge Pkwy SW, Sunset Beach, NC 28468"},
    "River Hills Golf & Country Club": {lat:33.88022, lng:-78.63939, address:"3670 Cedar Creek Run, Little River, SC 29566"},
    "River Club": {lat:33.46979, lng:-79.12776, address:"11 Pine Dr, Pawleys Island, SC 29585"},
    "Sea Trail – Rees Jones Course": {lat:33.88453, lng:-78.51639, address:"75A Clubhouse Rd, Sunset Beach, NC 28468"},
    "Sea Trail – Maples Course": {lat:33.89112, lng:-78.51235, address:"75A Clubhouse Rd, Sunset Beach, NC 28468"},
    "TPC Myrtle Beach": {lat:33.58492, lng:-79.06426, address:"1199 TPC Blvd, Murrells Inlet, SC 29576"},
    "Whispering Pines Golf Course": {lat:33.67915, lng:-78.91594, address:"900 Harrelson Blvd, Myrtle Beach, SC 29577"},
    "Wild Wing Plantation – Avocet Course": {lat:33.79841, lng:-78.98139, address:"1000 Wild Wing Blvd, Conway, SC 29526"},
    "Willbrook Plantation Golf Club": {lat:33.49370, lng:-79.12762, address:"426 Willbrook Blvd, Pawleys Island, SC 29585"},
    "Wizard Golf Club": {lat:33.77224, lng:-78.96440, address:"4601 Leeshire Blvd, Myrtle Beach, SC 29579"},
    "World Tour Golf Links": {lat:33.73726, lng:-78.90931, address:"2000 World Tour Blvd, Myrtle Beach, SC 29579"},
    "Wedgefield Country Club": {lat:33.42673, lng:-79.24996, address:"129 Clubhouse Ln, Georgetown, SC 29440"},
    "Caledonia Golf & Fish Club": {lat:33.45244, lng:-79.15503, address:"369 Caledonia Dr, Pawleys Island, SC 29585"},
    "Diamondback Golf Club": {lat:34.05339, lng:-78.83490, address:"615 Log Cabin Rd, Loris, SC 29569"},
    "Dunes Golf and Beach Club": {lat:33.75715, lng:-78.79557, address:"9000 N Ocean Blvd, Myrtle Beach, SC 29572"},
    "Long Bay Golf Club": {lat:33.95560, lng:-78.74187, address:"350 Fox Tail Drive, Longs, SC 29568"},
    "Litchfield Country Club": {lat:33.47578, lng:-79.11429, address:"619 Country Club Dr, Pawleys Island, SC 29585"},
    "Lions Paw Golf Links": {lat:33.93828, lng:-78.48882, address:"351 Ocean Ridge Pkwy SW, Ocean Isle Beach, NC 28469"},
    "Leopards Chase Golf Club": {lat:33.92783, lng:-78.46583, address:"6330 Castlebrook Way SW, Sunset Beach, NC 28468"},
    "Lockwood Folly": {lat:33.93060, lng:-78.22090, address:"19 Clubhouse Dr SW, Supply, NC 28462"},
    "Man O War Golf Club": {lat:33.77348, lng:-78.96083, address:"5601 Leeshire Blvd, Myrtle Beach, SC 29579"},
    "Meadowlands Golf Club": {lat:33.92584, lng:-78.60071, address:"100 Meadowlands Trail, Calabash, NC 28467"},
    "Myrtle Beach National - Kings North": {lat:33.79185, lng:-78.96615, address:"4900 National Dr, Myrtle Beach, SC 29579"},
    "Myrtle Beach National - South Creek": {lat:33.78393, lng:-78.96544, address:"4900 National Drive, Myrtle Beach, SC 29579"},
    "Myrtlewood Golf Club - Palmetto Course": {lat:33.72334, lng:-78.88664, address:"48th Ave. N. and Hwy. 17 Bypass, Myrtle Beach, SC 29578"},
    "The Pearl Golf Links": {lat:33.89610, lng:-78.54439, address:"1300 Pearl Blvd SW, Calabash, NC 28467"},
    "Prestwick Country Club": {lat:33.64296, lng:-78.96178, address:"1001 Links Rd, Myrtle Beach, SC 29575"},
    "Rivers Edge Golf Club": {lat:33.96187, lng:-78.37019, address:"2000 Arnold Palmer Drive, Shallotte, NC 28470"},
    "Sea Trail – Byrd Course": {lat:33.90968, lng:-78.51593, address:"75 Clubhouse Rd, Sunset Beach, NC 28468"},
    "Sandpiper Bay Golf & Country Club": {lat:33.91523, lng:-78.50379, address:"800 Sandpiper Bay Dr, Sunset Beach, NC 28468"},
    "Shaftesbury Glen": {lat:33.88958, lng:-78.90363, address:"951 Shaftesbury Lane, Conway, SC 29526"},
    "Tidewater Golf Club": {lat:33.85301, lng:-78.62532, address:"1400 Tidewater Rd, North Myrtle Beach, SC 29582"},
    "Tigers Eye Golf Links": {lat:33.92684, lng:-78.48289, address:"351 Ocean Ridge Pkwy, Ocean Isle Beach, NC 28469"},
    "Thistle Golf Club": {lat:33.90946, lng:-78.54349, address:"1815 Olde Thistle Club Rd, Sunset Beach, NC 28468"},
    "Tradition Club": {lat:33.48630, lng:-79.11407, address:"1027 Willbrook Blvd, Pawleys Island, SC 29585"},
    "True Blue Golf Club": {lat:33.44347, lng:-79.14713, address:"900 Blue Stem Dr, Pawleys Island, SC 29585"},
    "Wachesaw East Golf Club": {lat:33.56060, lng:-79.04634, address:"911 Riverwood Drive (Highway 17), Murrells Inlet, SC 29576"},
    "Pine Lakes Country Club": {lat:33.73251, lng:-78.84327, address:"5603 Granddaddy Drive, Myrtle Beach, SC 29577"},
    "Myrtlewood Golf Club - PineHills Course": {lat:33.73915, lng:-78.86205, address:"48th Ave. N. and Hwy. 17 Bypass, Myrtle Beach, SC 29578"},
    "Hot Fish Club": {lat:33.53968, lng:-79.05074, address:"4911 Highway 17 Business, Murrells Inlet, SC 29576"},
    "Sunset Prime at Sea Trail": {lat:33.90968, lng:-78.51593, address:"75 Clubhouse Rd, Sunset Beach, NC 28468"},
    "55 Bistro at Sea Trail": {lat:33.90968, lng:-78.51593, address:"75 Clubhouse Rd, Sunset Beach, NC 28468"},
    "NY Prime": {lat:33.70717, lng:-78.86367, address:"405 28th Ave N, Myrtle Beach, SC 29577"},
    "Ciao": {lat:33.72651, lng:-78.84369, address:"5223 N Kings Hwy, Myrtle Beach, SC 29572"},
    "Luigi's": {lat:33.73571, lng:-78.83352, address:"503 61st Ave N, Myrtle Beach, SC 29577"},
    "Rivertown Bistro": {lat:33.83434, lng:-79.04748, address:"1111 3rd Ave, Conway, SC 29526"},
    "Crooked Hammock Brewery": {lat:33.79934, lng:-78.74670, address:"4924 Hwy 17 S, North Myrtle Beach, SC 29582"},
    "Boardwalk Billy's": {lat:33.84165, lng:-78.66740, address:"1407 13th Ave N, North Myrtle Beach, SC 29582"},
    "Flamingo Grill": {lat:33.74246, lng:-78.82390, address:"7050 N Kings Hwy, Myrtle Beach, SC 29572"},
    "Bistro 217": {lat:33.44128, lng:-79.12530, address:"10707 Ocean Hwy, Pawleys Island, SC 29585"},
    "O.A.K. Prime": {lat:33.75945, lng:-78.86113, address:"4210 River Oaks Dr, Myrtle Beach, SC 29579"},
    "Fuddruckers": {lat:33.70242, lng:-78.87212, address:"2101 N Kings Hwy, Myrtle Beach, SC 29577"},
    "Loco Gecko": {lat:33.67869, lng:-78.89530, address:"805 S Ocean Blvd, Myrtle Beach, SC 29577"},
    "Inlet Crab House and Raw Bar": {lat:33.57000, lng:-79.02670, address:"3572 US Hwy 17 Business, Murrells Inlet, SC 29576"},
    "Caribbean Resort & Villas": {lat:33.70809, lng:-78.86114, address:"3000 N Ocean Blvd, Myrtle Beach, SC 29577"},
    "Grande Cayman Resort": {lat:33.74087, lng:-78.81888, address:"7200 N Ocean Blvd, Myrtle Beach, SC 29572"},
    "North Beach Resort & Villas": {lat:33.79546, lng:-78.74183, address:"719 North Beach Blvd, North Myrtle Beach, SC 29582"},
    "Myrtlewood Villas": {lat:33.73698, lng:-78.86340, address:"1410 48th Ave N Ext, Myrtle Beach, SC 29577"},
    "Ocean Reef Resort": {lat:33.74015, lng:-78.81981, address:"7100 N Ocean Blvd, Myrtle Beach, SC 29572"},
    "The Strand": {lat:33.70623, lng:-78.86364, address:"2701 N Ocean Blvd, Myrtle Beach, SC 29577"},
    "Paradise Resort": {lat:33.66824, lng:-78.90744, address:"2201 S Ocean Blvd, Myrtle Beach, SC 29577"},
    "Grand Villas at World Tour Golf Resort": {lat:33.73477, lng:-78.90930, address:"2000 World Tour Blvd, Myrtle Beach, SC 29579"},
    "The Breakers Resort": {lat:33.70089, lng:-78.87022, address:"2104 N Ocean Blvd, Myrtle Beach, SC 29577"},
    "Bay View Resort": {lat:33.68791, lng:-78.88369, address:"504 N Ocean Blvd, Myrtle Beach, SC 29577"},
    "Compass Cove Oceanfront Resort": {lat:33.66730, lng:-78.90856, address:"2311 S Ocean Blvd, Myrtle Beach, SC 29577"},
    "Sea Trail Villas": {lat:33.89005, lng:-78.51287, address:"200 Royal Poste Rd, Sunset Beach, NC 28468"},
    "Dye Club Cottages": {lat:33.81177, lng:-78.74756, address:"2626 Pete Dye Dr, North Myrtle Beach, SC 29582"},
    "Barefoot Resort Golf & Yacht Club Villas": {lat:33.80283, lng:-78.74531, address:"2151 Bridgeview Ct, North Myrtle Beach, SC 29582"},
    "Barefoot Resort Golf Villas": {lat:33.80503, lng:-78.75407, address:"4980 Barefoot Resort Bridge Rd, North Myrtle Beach, SC 29582"},
    "Litchfield Beach and Golf Resort": {lat:33.48500, lng:-79.09508, address:"14276 Ocean Hwy, Pawleys Island, SC 29585"},
    "River Oaks Resort Villas": {lat:33.72220, lng:-78.92123, address:"590 River Oaks Dr, Myrtle Beach, SC 29579"}
  };

  // ---------- trip templates ----------
  // Ready-made Myrtle Beach trips (W6 sample itineraries in Notion): one
  // tap fills a trip's Itinerary with days, tee times, dinners and where
  // to stay. Course / restaurant / lodging titles use the exact names in
  // COURSE_DIRECTORIES wherever one exists, so the item picks up its real
  // website link, map pin, and (for courses) the hole-by-hole scorecard.
  // Anything not in the curated lists (e.g. Celebrity Square) is a plain
  // item. Groups can edit or delete any item afterwards like normal.
  var TRIP_TEMPLATES = [
    {id:"mb-budget", name:"Budget Buddies Trip", zone:"Central Strand", vibe:"Value",
      summary:"On-course villas, friendly layouts within 15 minutes, and casual dinners.",
      games:["skins","nassau"],
      days:[
        {label:"Day 1 \u00b7 Arrive", items:[
          {time:"3:00 PM", title:"Check in: Grand Villas at World Tour Golf Resort", cat:"lodging", ref:"Grand Villas at World Tour Golf Resort"},
          {time:"1:00 PM", title:"World Tour Golf Links", cat:"course"},
          {time:"7:00 PM", title:"Dinner: Bimini's Oyster Bar"}]},
        {label:"Day 2", items:[
          {time:"8:30 AM", title:"Myrtle Beach National - West Course", cat:"course"},
          {time:"7:00 PM", title:"Wings and games: Wild Wing Cafe (Barefoot Landing)"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Arrowhead Country Club", cat:"course"},
          {time:"7:00 PM", title:"Steak night: Angelo's Steak & Pasta"}]},
        {label:"Day 4 \u00b7 Head home", items:[
          {time:"8:00 AM", title:"Myrtlewood Golf Club - PineHills Course", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"mb-bachelor", name:"Bachelor Party", zone:"Central Strand", vibe:"Party",
      summary:"Oceanfront condo, fun courses by day, and walkable nightlife at Broadway at the Beach.",
      games:["skins","wolf","hammer"],
      days:[
        {label:"Day 1 \u00b7 Arrive", items:[
          {time:"3:00 PM", title:"Check in: Compass Cove Oceanfront Resort", cat:"lodging", ref:"Compass Cove Oceanfront Resort"},
          {time:"12:30 PM", title:"Wizard Golf Club", cat:"course"},
          {time:"9:00 PM", title:"Tin Roof (Ocean Blvd)"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Man O War Golf Club", cat:"course"},
          {time:"7:00 PM", title:"NY Prime", cat:"restaurant"},
          {time:"10:00 PM", title:"Celebrity Square at Broadway at the Beach"}]},
        {label:"Day 3", items:[
          {time:"10:00 AM", title:"Prestwick Country Club", cat:"course"},
          {time:"8:00 PM", title:"Boathouse Waterway Bar & Grill (Sunday concerts Apr\u2013Aug)"}]},
        {label:"Day 4 \u00b7 Head home", items:[
          {time:"9:00 AM", title:"Myrtle Beach National - West Course", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"mb-premium", name:"Premium Golf Trip", zone:"South Strand", vibe:"Premium",
      summary:"Five of the Grand Strand's most acclaimed courses, all within 15 minutes, with great dinners.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 \u00b7 Arrive", items:[
          {time:"3:00 PM", title:"Check in: Litchfield Beach and Golf Resort", cat:"lodging", ref:"Litchfield Beach and Golf Resort"},
          {time:"12:30 PM", title:"Caledonia Golf & Fish Club", cat:"course"},
          {time:"5:30 PM", title:"Drinks on the Caledonia clubhouse porch"},
          {time:"7:30 PM", title:"Bistro 217", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"True Blue Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Dinner: Captain Dave's Dockside (MarshWalk)"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"TPC Myrtle Beach", cat:"course"},
          {time:"7:00 PM", title:"Hot Fish Club", cat:"restaurant"}]},
        {label:"Day 4 \u00b7 Head home", items:[
          {time:"8:30 AM", title:"Heritage Club", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"mb-relaxed", name:"Relaxed North Strand", zone:"North Strand", vibe:"Relaxed",
      summary:"Quiet resort base, top-rated courses near the NC line, and Calabash seafood.",
      games:["stableford","bestball"],
      days:[
        {label:"Day 1 \u00b7 Arrive", items:[
          {time:"3:00 PM", title:"Check in: Sea Trail Villas", cat:"lodging", ref:"Sea Trail Villas"},
          {time:"1:00 PM", title:"Sea Trail \u2013 Rees Jones Course", cat:"course"},
          {time:"6:30 PM", title:"Dinner: Calabash Seafood Hut"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Thistle Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Dinner: The Oyster Rock (Calabash)"}]},
        {label:"Day 3", items:[
          {time:"9:30 AM", title:"Barefoot Resort \u2013 Love Course", cat:"course"},
          {time:"6:30 PM", title:"Crooked Hammock Brewery", cat:"restaurant"}]},
        {label:"Day 4 \u00b7 Head home", items:[
          {time:"8:30 AM", title:"Glen Dornoch Waterway Golf Links", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"hh-island", market:"hilton head", name:"Island Classic", zone:"Sea Pines & mid-island", vibe:"Premium",
      summary:"Harbour Town plus the island's best resort courses, staying in Sea Pines.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Sea Pines Resort", cat:"lodging", ref:"Sea Pines Resort"},
          {time:"12:30 PM", title:"Heron Point by Pete Dye", cat:"course"},
          {time:"7:00 PM", title:"Dinner on the south end"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Harbour Town Golf Links", cat:"course"},
          {time:"7:00 PM", title:"Robber's Row Grille (Port Royal)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Palmetto Dunes – Robert Trent Jones Course", cat:"course"},
          {time:"7:00 PM", title:"Captain Woody's (Old Town Bluffton)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"Atlantic Dunes by Davis Love III", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"hh-bluffton", market:"hilton head", name:"Bluffton Value Trip", zone:"Bluffton & off-island", vibe:"Value",
      summary:"Off-island courses, a hotel near the first tee, and walkable Old Town Bluffton at night.",
      games:["skins","nassau"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Hilton Garden Inn (Bluffton, near Old South)", cat:"lodging", ref:"Hilton Garden Inn (Bluffton, near Old South)"},
          {time:"1:00 PM", title:"Old South Golf Links", cat:"course"},
          {time:"5:30 PM", title:"Southern Cafe (Old South Golf Links)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Hilton Head National Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Saltmarsh Brewing (Old Town Bluffton)", cat:"restaurant"},
          {time:"10:00 PM", title:"Old Town Dispensary (Old Town Bluffton)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Pinecrest Golf Club", cat:"course"},
          {time:"1:30 PM", title:"Parkway Pub (Pinecrest Golf Club)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"Golden Bear Golf Club at Indigo Run", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"ph-resort", market:"pinehurst", name:"Pinehurst Resort Trip", zone:"Village of Pinehurst", vibe:"Premium",
      summary:"Stay on property for guaranteed tee times: No. 2, No. 4, No. 8 and No. 10.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: The Cottages at No. 8", cat:"lodging", ref:"The Cottages at No. 8"},
          {time:"1:00 PM", title:"Pinehurst No. 4", cat:"course"},
          {time:"5:00 PM", title:"The Cradle (Pinehurst short course)", cat:"course"},
          {time:"7:30 PM", title:"PL8TE, Southern Table", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Pinehurst No. 2", cat:"course"},
          {time:"2:30 PM", title:"The Deuce", cat:"restaurant"},
          {time:"7:30 PM", title:"North and South Bar (The Manor)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Pinehurst No. 10", cat:"course"},
          {time:"7:00 PM", title:"Pinehurst Brewing Company", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"Pinehurst No. 8", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"ph-sandhills", market:"pinehurst", name:"Sandhills Buddies Trip", zone:"Southern Pines & beyond", vibe:"Relaxed",
      summary:"A big house for the group, Donald Ross classics in Southern Pines, and a day at Tobacco Road.",
      games:["skins","wolf"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: The Old Church of Pinehurst (sleeps 14)", cat:"lodging", ref:"The Old Church of Pinehurst (sleeps 14)"},
          {time:"1:00 PM", title:"Southern Pines Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Red's Corner", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Mid Pines Inn & Golf Club", cat:"course"},
          {time:"12:30 PM", title:"Chapman's Food and Spirits", cat:"restaurant"},
          {time:"7:30 PM", title:"Lisi Italian", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:30 AM", title:"Tobacco Road Golf Club", cat:"course"},
          {time:"7:30 PM", title:"Southern Prime Steakhouse", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"Pine Needles Lodge & Golf Club", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"sc-oldtown", market:"scottsdale", name:"Old Town Party Trip", zone:"Old Town", vibe:"Party",
      summary:"Fun, gettable courses close to Old Town, a pool scene, and nights out on the strip.",
      games:["skins","wolf","hammer"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Talking Stick Resort", cat:"lodging", ref:"Talking Stick Resort"},
          {time:"12:30 PM", title:"Papago Golf Club", cat:"course"},
          {time:"9:00 PM", title:"Dierks Bentley's Whiskey Row", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:30 AM", title:"TPC Scottsdale – Champions Course", cat:"course"},
          {time:"7:30 PM", title:"The Mission", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Talking Stick – O'Odham Course", cat:"course"},
          {time:"7:30 PM", title:"Citizen Public House", cat:"restaurant"},
          {time:"10:00 PM", title:"Tell Your Friends", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"TPC Scottsdale – Stadium Course", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"sc-desert", market:"scottsdale", name:"North Scottsdale Desert Trip", zone:"North Scottsdale", vibe:"Premium",
      summary:"Troon North, We-Ko-Pa and Grayhawk with a resort base and steakhouse dinners.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Four Seasons Resort Scottsdale at Troon North", cat:"lodging", ref:"Four Seasons Resort Scottsdale at Troon North"},
          {time:"12:30 PM", title:"Troon North – Pinnacle Course", cat:"course"},
          {time:"7:30 PM", title:"Ocean 44", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:30 AM", title:"Troon North – Monument Course", cat:"course"},
          {time:"7:30 PM", title:"Dominick's Steakhouse", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"8:30 AM", title:"We-Ko-Pa – Saguaro Course", cat:"course"},
          {time:"7:30 PM", title:"Toca Madera", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"Grayhawk – Raptor Course", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"or-resort", market:"orlando", name:"ChampionsGate & Reunion", zone:"Kissimmee", vibe:"Resort",
      summary:"Two Greg Norman 18s at your resort, plus Reunion and Celebration a short drive away.",
      games:["skins","bestball"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Omni Orlando Resort at ChampionsGate", cat:"lodging", ref:"Omni Orlando Resort at ChampionsGate"},
          {time:"12:30 PM", title:"ChampionsGate – International Course", cat:"course"},
          {time:"7:30 PM", title:"Rocco's Tacos", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:30 AM", title:"ChampionsGate – National Course", cat:"course"},
          {time:"7:30 PM", title:"Eddie V's", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Reunion Resort (Watson, Nicklaus, Palmer)", cat:"course"},
          {time:"7:00 PM", title:"Big Fin Seafood", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"Celebration Golf Club", cat:"course"},
          {time:"12:30 PM", title:"Windmill Restaurant (Celebration Golf Club)", cat:"restaurant"},
          {time:"2:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"or-classic", market:"orlando", name:"Orlando Public Classics", zone:"I-Drive & north", vibe:"Value",
      summary:"Stay by I-Drive and play Orlando's best public courses, from Grande Lakes to 1924 Dubsdread.",
      games:["skins","nassau"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Rosen Shingle Creek", cat:"lodging", ref:"Rosen Shingle Creek"},
          {time:"12:30 PM", title:"Shingle Creek Golf Club", cat:"course"},
          {time:"7:30 PM", title:"Shari Sushi Lounge", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:30 AM", title:"The Ritz-Carlton Golf Club, Grande Lakes", cat:"course"},
          {time:"1:30 PM", title:"Fairways Pub (Ritz-Carlton Golf Club)", cat:"restaurant"},
          {time:"8:00 PM", title:"Sonoma Draught House", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Orange County National – Panther Lake", cat:"course"},
          {time:"7:30 PM", title:"Hillstone (Winter Park)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"Dubsdread Golf Course", cat:"course"},
          {time:"12:30 PM", title:"The 19th Hole at Dubsdread", cat:"restaurant"},
          {time:"2:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"px-gold", market:"phoenix", name:"Superstition Value Trip", zone:"Gold Canyon & Mesa", vibe:"Value",
      summary:"Mountain golf at Gold Canyon, Mesa value rounds, and brewery stops a mile from the 18th.",
      games:["skins","nassau"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Gold Canyon Golf Resort", cat:"lodging", ref:"Gold Canyon Golf Resort"},
          {time:"12:30 PM", title:"Gold Canyon – Dinosaur Mountain", cat:"course"},
          {time:"7:00 PM", title:"Dinner in Gold Canyon"}]},
        {label:"Day 2", items:[
          {time:"8:30 AM", title:"Longbow Golf Club", cat:"course"},
          {time:"1:30 PM", title:"Goldwater Longbow Taproom", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"8:30 AM", title:"Las Sendas Golf Club", cat:"course"},
          {time:"7:00 PM", title:"BJ's Restaurant & Brewhouse (Mesa)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"Dobson Ranch Golf Course", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"px-chandler", market:"phoenix", name:"Chandler & Gilbert Brewery Trip", zone:"Chandler & Gilbert", vibe:"Lively",
      summary:"Ocotillo's 27 holes, Gilbert value courses, and walkable Downtown Chandler at night.",
      games:["skins","wolf"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in near Ocotillo (Chandler)", cat:"lodging", ref:"Ocotillo Golf Resort area (Chandler)"},
          {time:"12:30 PM", title:"Ocotillo Golf Resort (27 holes)", cat:"course"},
          {time:"7:30 PM", title:"Pedal Haus Brewery (Chandler)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"7:00 AM", title:"Four Silos Craft Coffee and Beer", cat:"restaurant"},
          {time:"8:30 AM", title:"Greenfield Lakes Golf Course", cat:"course"},
          {time:"7:00 PM", title:"Arizona Wilderness Brewing", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"8:30 AM", title:"Kokopelli Golf Club", cat:"course"},
          {time:"7:30 PM", title:"LOOK Brewing (Downtown Chandler)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"Whirlwind Golf Club", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"pb-bucket-list", market:"pebble beach", name:"Bucket List Weekend", zone:"Pebble Beach / Del Monte Forest", vibe:"Bucket-list premium",
      summary:"One shot at Pebble Beach Golf Links itself, bracketed by Spyglass Hill and Spanish Bay, staying inside the gates at The Lodge.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: The Lodge at Pebble Beach", cat:"lodging", ref:"The Lodge at Pebble Beach"},
          {time:"5:00 PM", title:"Drive 17-Mile Drive before dinner"},
          {time:"7:00 PM", title:"The Bench (Pebble Beach)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:30 AM", title:"Spyglass Hill Golf Course", cat:"course"},
          {time:"7:00 PM", title:"Chez Noir (Carmel-by-the-Sea)", cat:"restaurant"}]},
        {label:"Day 3 · The round", items:[
          {time:"9:40 AM", title:"Pebble Beach Golf Links", cat:"course"},
          {time:"7:30 PM", title:"Stokes Adobe Restaurant (Monterey)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"9:00 AM", title:"The Links at Spanish Bay", cat:"course"},
          {time:"2:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"pb-value-base", market:"pebble beach", name:"Monterey Value Base", zone:"Monterey & Pacific Grove", vibe:"Value",
      summary:"Stay outside the resort gates in Monterey, play the public alternatives, and splurge on a single Pebble Beach Resorts round.",
      games:["match play","skins"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Monterey Marriott", cat:"lodging", ref:"Monterey Marriott"},
          {time:"7:00 PM", title:"Sandbar & Grill (Monterey)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:00 AM", title:"Bayonet & Black Horse (Fort Ord)", cat:"course"},
          {time:"7:00 PM", title:"Passionfish (Pacific Grove)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:10 AM", title:"Poppy Hills Golf Course", cat:"course"},
          {time:"6:30 PM", title:"Wagon Wheel Restaurant (Carmel Valley)", cat:"restaurant"}]},
        {label:"Day 4 · Splurge and head home", items:[
          {time:"8:20 AM", title:"Pacific Grove Golf Links", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"bandon-classic", market:"bandon dunes", name:"The Five Courses", zone:"The Resort", vibe:"Golf pilgrimage",
      summary:"Walk through four of the resort's headline 18-hole courses in four days, staying inside the gates.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: The Lodge", cat:"lodging", ref:"The Lodge"},
          {time:"12:30 PM", title:"Bandon Dunes", cat:"course"},
          {time:"7:00 PM", title:"McKee's Pub", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:00 AM", title:"Pacific Dunes", cat:"course"},
          {time:"7:00 PM", title:"Pacific Grill", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"8:30 AM", title:"Old Macdonald", cat:"course"},
          {time:"7:00 PM", title:"Ghost Tree Grill", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"9:00 AM", title:"Bandon Trails", cat:"course"},
          {time:"1:00 PM", title:"Trails End", cat:"restaurant"},
          {time:"2:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"bandon-short-game", market:"bandon dunes", name:"Bandon & the Short Courses", zone:"Town of Bandon", vibe:"Short courses & value",
      summary:"Pairs Sheep Ranch and Pacific Dunes with the resort's par-3 short courses, staying one off-property night in town.",
      games:["skins","wolf"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Best Western Inn at Face Rock (town of Bandon)", cat:"lodging", ref:"Best Western Inn at Face Rock (town of Bandon)"},
          {time:"1:00 PM", title:"Sheep Ranch", cat:"course"},
          {time:"7:00 PM", title:"Tony's Crab Shack & Seafood Grill (town of Bandon)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Pacific Dunes", cat:"course"},
          {time:"7:00 PM", title:"Alloro Wine Bar & Restaurant (town of Bandon)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"10:00 AM", title:"Shorty's", cat:"course"},
          {time:"12:30 PM", title:"Bandon Baking Company and Deli (town of Bandon)", cat:"restaurant"},
          {time:"7:00 PM", title:"McKee's Pub", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"Bandon Preserve", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"ps-pga-west", market:"palm springs", name:"PGA WEST Classic", zone:"La Quinta, Indian Wells & Palm Desert golf corridor", vibe:"Premium",
      summary:"Stay inside PGA WEST and play the Stadium Course plus the Nicklaus and Norman layouts.",
      games:["nassau","skins"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: La Quinta Resort & Club", cat:"lodging", ref:"La Quinta Resort & Club"},
          {time:"1:00 PM", title:"PGA WEST Pete Dye Mountain Course", cat:"course"},
          {time:"7:30 PM", title:"Lavender Bistro (La Quinta)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:30 AM", title:"PGA WEST Stadium Course (Pete Dye)", cat:"course"},
          {time:"7:00 PM", title:"Arnold Palmer's Restaurant (La Quinta)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"PGA WEST Jack Nicklaus Tournament Course", cat:"course"},
          {time:"6:30 PM", title:"Old Town Taproom & Grill (La Quinta)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"PGA WEST Greg Norman Course", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"ps-downtown", market:"palm springs", name:"Downtown & Desert Willow", zone:"Palm Springs proper", vibe:"Lively",
      summary:"Base downtown for the nightlife, with value-priced municipal golf and a day in the resort corridor.",
      games:["stableford","match play"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"4:00 PM", title:"Check in: Ace Hotel & Swim Club, Palm Springs", cat:"lodging", ref:"Ace Hotel & Swim Club, Palm Springs"},
          {time:"12:30 PM", title:"Indian Canyons Golf Resort — North Course (William F. Bell)", cat:"course"},
          {time:"7:30 PM", title:"Cheeky's (Palm Springs)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:30 AM", title:"Escena Golf Club (Nicklaus Design)", cat:"course"},
          {time:"6:00 PM", title:"King's Highway at Ace Hotel (Palm Springs)", cat:"restaurant"},
          {time:"9:30 PM", title:"High Bar at Kimpton Rowan (Palm Springs)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"8:00 AM", title:"Desert Willow Golf Resort — Firecliff Course", cat:"course"},
          {time:"7:00 PM", title:"Mr. Lyons (Palm Springs)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"Indian Canyons Golf Resort — South Course", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"lv-strip-bucket-list", market:"las vegas", name:"Strip Bucket List", zone:"The Strip & Summerlin corridor", vibe:"Bucket-list",
      summary:"Wynn's on-Strip course, TPC Las Vegas, and a Royal Links novelty round, staying on the Strip for the nights.",
      games:["nassau","skins"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Wynn Las Vegas", cat:"lodging", ref:"Wynn Las Vegas"},
          {time:"7:30 PM", title:"SW Steakhouse (Wynn Las Vegas)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:30 AM", title:"Wynn Golf Club", cat:"course"},
          {time:"7:00 PM", title:"The Country Club (Wynn Las Vegas)", cat:"restaurant"},
          {time:"10:00 PM", title:"Sportsbook and casino floor"}]},
        {label:"Day 3", items:[
          {time:"8:30 AM", title:"TPC Las Vegas", cat:"course"},
          {time:"8:00 PM", title:"Jean Georges Steakhouse (Aria)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"9:00 AM", title:"Royal Links Golf Club", cat:"course"},
          {time:"2:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"lv-henderson-value", market:"las vegas", name:"Henderson Value Run", zone:"Henderson / Lake Las Vegas", vibe:"Value",
      summary:"Rio Secco, Cascata and Reflection Bay in the Henderson corridor, with a Strip steakhouse night out.",
      games:["nassau","wolf"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:30 PM", title:"Check in: Green Valley Ranch Resort", cat:"lodging", ref:"Green Valley Ranch Resort"},
          {time:"7:30 PM", title:"Bacchanal Buffet (Caesars Palace)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Rio Secco Golf Club", cat:"course"},
          {time:"7:30 PM", title:"STK (The Cosmopolitan of Las Vegas)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"8:00 AM", title:"Cascata Golf Club", cat:"course"},
          {time:"7:30 PM", title:"Old Homestead Steakhouse (Caesars Palace)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"9:00 AM", title:"Reflection Bay Golf Club", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"ki-ocean", market:"kiawah island", name:"Ocean Course Pilgrimage", zone:"Kiawah Island Golf Resort", vibe:"Bucket List",
      summary:"The round golfers dream about, built around a stay at The Sanctuary with the resort's other courses and a night out in Charleston.",
      games:["nassau","skins"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: The Sanctuary at Kiawah Island Golf Resort", cat:"lodging", ref:"The Sanctuary at Kiawah Island Golf Resort"},
          {time:"1:00 PM", title:"Turtle Point", cat:"course"},
          {time:"7:00 PM", title:"The Ocean Room", cat:"restaurant"}]},
        {label:"Day 2 · The big round", items:[
          {time:"8:20 AM", title:"The Ocean Course", cat:"course"},
          {time:"7:30 PM", title:"Tomasso at Turtle Point", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Cougar Point", cat:"course"},
          {time:"7:30 PM", title:"Husk (Charleston)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"Oak Point", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"ki-kiawah-river", market:"kiawah island", name:"Kiawah River & Charleston Social", zone:"Johns Island & Charleston", vibe:"Social",
      summary:"A boutique stay at The Dunlin on the Kiawah River, mixing resort golf with easy runs into Charleston for dinner.",
      games:["match play","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"4:00 PM", title:"Check in: The Dunlin, Auberge Resorts Collection", cat:"lodging", ref:"The Dunlin, Auberge Resorts Collection"},
          {time:"1:30 PM", title:"Oak Point", cat:"course"},
          {time:"7:00 PM", title:"Fleet Landing Restaurant & Bar (Charleston)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:30 AM", title:"Osprey Point", cat:"course"},
          {time:"7:00 PM", title:"FortyEight Wine Bar and Kitchen (Freshfields Village)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Turtle Point", cat:"course"},
          {time:"6:30 PM", title:"Cantina 76 (Freshfields Village)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"Cougar Point", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"si-cloister", market:"sea island", name:"Cloister Classic", zone:"Sea Island", vibe:"Premium",
      summary:"Seaside, Plantation and Retreat at Sea Island's own resort courses, staying at The Cloister.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: The Cloister at Sea Island", cat:"lodging", ref:"The Cloister at Sea Island"},
          {time:"1:00 PM", title:"Retreat Course (Sea Island Golf Club)", cat:"course"},
          {time:"7:00 PM", title:"Southern Tide (Sea Island)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Seaside Course (Sea Island Golf Club)", cat:"course"},
          {time:"7:00 PM", title:"Halyards (St. Simons Island)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:30 AM", title:"Plantation Course (Sea Island Golf Club)", cat:"course"},
          {time:"7:00 PM", title:"Tramici (St. Simons Island)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"Great Dunes Course (Jekyll Island Golf Club)", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"si-stsimons", market:"sea island", name:"St. Simons & Jekyll Value Trail", zone:"St. Simons Island & Jekyll Island", vibe:"Value",
      summary:"Casual lodging on St. Simons with a mix of club golf and a Jekyll Island day trip.",
      games:["nassau","skins"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: King and Prince Beach & Golf Resort", cat:"lodging", ref:"King and Prince Beach & Golf Resort"},
          {time:"1:30 PM", title:"The Club at Sea Palms", cat:"course"},
          {time:"7:00 PM", title:"Southern Soul BBQ (St. Simons Island)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"King & Prince Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Georgia Sea Grill (St. Simons Island)", cat:"restaurant"}]},
        {label:"Day 3 · Jekyll Island day trip", items:[
          {time:"9:00 AM", title:"Pine Lakes Course (Jekyll Island Golf Club)", cat:"course"},
          {time:"7:00 PM", title:"Crabdaddy's Seafood Grill (St. Simons Island)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"Indian Mound Course (Jekyll Island Golf Club)", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"rlo-ritz", market:"reynolds lake oconee", name:"Ritz-Carlton Classic", zone:"Ritz-Carlton & the Lake Club", vibe:"Premium",
      summary:"Stay at the Ritz-Carlton and play the resort's marquee lakefront courses.",
      games:["nassau","skins"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"4:00 PM", title:"Check in: The Ritz-Carlton Reynolds, Lake Oconee", cat:"lodging", ref:"The Ritz-Carlton Reynolds, Lake Oconee"},
          {time:"7:00 PM", title:"Linger Longer Steakhouse", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:30 AM", title:"Great Waters (Jack Nicklaus)", cat:"course"},
          {time:"7:30 PM", title:"Amore del Lago", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"8:30 AM", title:"The Oconee (Rees Jones)", cat:"course"},
          {time:"6:30 PM", title:"Oconee Cove", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"9:00 AM", title:"The National (Tom Fazio)", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"rlo-national", market:"reynolds lake oconee", name:"National Village Stay & Play", zone:"The National Village", vibe:"Golf-focused",
      summary:"Cottage-style lodging near The National clubhouse and a steady diet of the resort's public-access tracks.",
      games:["stableford","match play"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:30 PM", title:"Check in: National Club Cottages", cat:"lodging", ref:"National Club Cottages"},
          {time:"12:00 PM", title:"The Landing (Bob Cupp)", cat:"course"},
          {time:"7:00 PM", title:"Gaby's by the Lake", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:00 AM", title:"The Preserve (Bob Cupp)", cat:"course"},
          {time:"6:30 PM", title:"The Barrel Room", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Great Waters (Jack Nicklaus)", cat:"course"},
          {time:"7:00 PM", title:"Lobby Lounge", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"9:30 AM", title:"The Oconee (Rees Jones)", cat:"course"},
          {time:"2:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"sd-torrey-la-jolla", market:"san diego", name:"Torrey Pines Classic", zone:"Downtown & La Jolla", vibe:"Bucket List",
      summary:"Chase down Torrey Pines South and North from a La Jolla base, with Gaslamp Quarter nights downtown.",
      games:["nassau","skins"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: The Lodge at Torrey Pines", cat:"lodging", ref:"The Lodge at Torrey Pines"},
          {time:"1:00 PM", title:"Torrey Pines Golf Course (North Course)", cat:"course"},
          {time:"7:00 PM", title:"George's at the Cove (La Jolla)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:40 AM", title:"Torrey Pines Golf Course (South Course)", cat:"course"},
          {time:"7:30 PM", title:"Osetra Seafood and Steaks (Gaslamp Quarter)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:10 AM", title:"The Grand Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Rustic Root (Gaslamp Quarter)", cat:"restaurant"},
          {time:"9:30 PM", title:"Cafe Sevilla (Gaslamp Quarter)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"9:00 AM", title:"Coronado Golf Course", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"sd-north-county", market:"san diego", name:"North County Resort Swing", zone:"North County resort corridor", vibe:"Resort",
      summary:"Carlsbad and Poway resort golf, staying put in Carlsbad between Omni La Costa and Aviara.",
      games:["stableford","match play"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Omni La Costa Resort & Spa", cat:"lodging", ref:"Omni La Costa Resort & Spa"},
          {time:"1:30 PM", title:"Omni La Costa Resort & Spa (South Course)", cat:"course"},
          {time:"7:00 PM", title:"Dinner at the resort"}]},
        {label:"Day 2", items:[
          {time:"9:20 AM", title:"Omni La Costa Resort & Spa (North Course)", cat:"course"},
          {time:"7:00 PM", title:"George's at the Cove (La Jolla)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"8:50 AM", title:"Aviara Golf Club (Park Hyatt Aviara)", cat:"course"},
          {time:"2:00 PM", title:"Maderas Golf Club", cat:"course"}]},
        {label:"Day 4 · Head home", items:[
          {time:"9:00 AM", title:"Barona Creek Golf Club", cat:"course"},
          {time:"2:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"austin-hill-country", market:"austin", name:"Hill Country Swing", zone:"Barton Creek & Lakeway corridor", vibe:"Premium",
      summary:"Barton Creek's resort courses and Falconhead, with evening runs down to Rainey Street and 6th Street.",
      games:["match play","skins"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"11:30 AM", title:"Fazio Canyons", cat:"course"},
          {time:"4:00 PM", title:"Check in: Omni Barton Creek Resort & Spa", cat:"lodging", ref:"Omni Barton Creek Resort & Spa"},
          {time:"7:00 PM", title:"The Salt Lick BBQ (Driftwood)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Fazio Foothills", cat:"course"},
          {time:"7:00 PM", title:"Terry Black's Barbecue", cat:"restaurant"},
          {time:"9:00 PM", title:"Half Step", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:30 AM", title:"Falconhead Golf Club", cat:"course"},
          {time:"7:30 PM", title:"Banger's Sausage House & Beer Garden", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"Barton Creek Lakeside", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"austin-lost-pines", market:"austin", name:"Lost Pines & Live Music", zone:"Lost Pines (Bastrop) & Downtown", vibe:"Resort + Nightlife",
      summary:"A standalone base at Lost Pines, with day trips in for a round at Onion Creek and nights on 6th Street and Rainey Street.",
      games:["stroke play","wolf"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"1:00 PM", title:"Lost Pines Golf Club", cat:"course"},
          {time:"4:00 PM", title:"Check in: Hyatt Regency Lost Pines Resort and Spa", cat:"lodging", ref:"Hyatt Regency Lost Pines Resort and Spa"},
          {time:"7:30 PM", title:"Stubb's Bar-B-Q", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:00 AM", title:"Onion Creek Club", cat:"course"},
          {time:"1:00 PM", title:"Franklin Barbecue", cat:"restaurant"},
          {time:"8:00 PM", title:"Lucille", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Teravista Golf Club", cat:"course"},
          {time:"1:00 PM", title:"Terry Black's Barbecue", cat:"restaurant"},
          {time:"8:30 PM", title:"Live music on 6th Street"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"Lost Pines Golf Club", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"sat-hillcountry", market:"san antonio", name:"Hill Country Classic", zone:"Hill Country golf corridor", vibe:"Premium",
      summary:"TPC San Antonio's tour courses plus The Quarry, staying at the JW Marriott Hill Country.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: JW Marriott San Antonio Hill Country Resort & Spa", cat:"lodging", ref:"JW Marriott San Antonio Hill Country Resort & Spa"},
          {time:"1:00 PM", title:"AT&T Canyons Course (TPC San Antonio)", cat:"course"},
          {time:"7:00 PM", title:"High Velocity Sports Bar (JW Marriott Hill Country)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:30 AM", title:"AT&T Oaks Course (TPC San Antonio)", cat:"course"},
          {time:"7:30 PM", title:"Quarry Restaurant (The Quarry Golf Club)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:30 AM", title:"The Quarry Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Boudro's on the Riverwalk", cat:"restaurant"},
          {time:"9:30 PM", title:"The Esquire Tavern", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"La Cantera Golf Club", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"sat-riverwalk", market:"san antonio", name:"River Walk & Links", zone:"Downtown & River Walk", vibe:"Social",
      summary:"Resort golf by day, River Walk dining and nightlife by night, based in La Cantera then downtown.",
      games:["scramble","match play"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Signia by Hilton La Cantera Resort & Spa", cat:"lodging", ref:"Signia by Hilton La Cantera Resort & Spa"},
          {time:"1:30 PM", title:"La Cantera Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Augie's Barbed Wire Smokehouse", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Pecan Valley Golf Club", cat:"course"},
          {time:"7:30 PM", title:"Bohanan's", cat:"restaurant"},
          {time:"9:30 PM", title:"The Esquire Tavern", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"8:30 AM", title:"AT&T Oaks Course (TPC San Antonio)", cat:"course"},
          {time:"7:00 PM", title:"Casa Rio", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"The Quarry Golf Club", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"destin-sandestin-corridor", market:"destin", name:"Sandestin Four-Pack", zone:"Sandestin & Miramar Beach golf corridor", vibe:"Resort golf",
      summary:"Play all four Sandestin courses plus Kelly Plantation, staying on-property at the resort.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Sandestin Golf and Beach Resort", cat:"lodging", ref:"Sandestin Golf and Beach Resort"},
          {time:"1:00 PM", title:"Baytowne Golf Club", cat:"course"},
          {time:"7:00 PM", title:"The Back Porch Seafood & Oyster House (Destin)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:30 AM", title:"Raven Golf Club at Sandestin", cat:"course"},
          {time:"7:30 PM", title:"AJ's Seafood & Oyster Bar (Destin Harbor)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Burnt Pine Golf Club", cat:"course"},
          {time:"2:00 PM", title:"Afternoon on the beach"},
          {time:"7:00 PM", title:"Dinner at the resort"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"Kelly Plantation Golf Club", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"destin-harbor-30a", market:"destin", name:"Harbor to 30A", zone:"Destin Harbor & 30A beach towns", vibe:"Laid-back",
      summary:"Base near the harbor, mix in a bay-side course and Regatta Bay, and close with a 30A dinner detour.",
      games:["match play","skins"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"4:00 PM", title:"Check in: Hilton Sandestin Beach Golf Resort & Spa", cat:"lodging", ref:"Hilton Sandestin Beach Golf Resort & Spa"},
          {time:"7:00 PM", title:"AJ's Seafood & Oyster Bar (Destin Harbor)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:30 AM", title:"Regatta Bay Golf & Yacht Club", cat:"course"},
          {time:"7:00 PM", title:"The Back Porch Seafood & Oyster House (Destin)", cat:"restaurant"}]},
        {label:"Day 3 · 30A detour", items:[
          {time:"8:30 AM", title:"Indian Bayou Golf & Country Club", cat:"course"},
          {time:"6:00 PM", title:"Drive east to Seaside / Alys Beach"},
          {time:"7:30 PM", title:"Bud & Alley's (Seaside)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"The Links Golf Club at Sandestin", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"naples-tiburon", market:"naples", name:"Norman Double", zone:"North Naples / Tiburón", vibe:"Premium",
      summary:"Both Greg Norman courses at Tiburón plus The Quarry, staying at the Ritz-Carlton Golf Resort.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: The Ritz-Carlton Golf Resort, Naples, Tiburón", cat:"lodging", ref:"The Ritz-Carlton Golf Resort, Naples, Tiburón"},
          {time:"7:00 PM", title:"Truluck's (Fifth Avenue South)", cat:"restaurant", ref:"Truluck's (Fifth Avenue South)"}]},
        {label:"Day 2", items:[
          {time:"9:30 AM", title:"Tiburón Golf Club — Gold Course", cat:"course", ref:"Tiburón Golf Club — Gold Course"},
          {time:"7:00 PM", title:"Osteria Tulia (Fifth Avenue South)", cat:"restaurant", ref:"Osteria Tulia (Fifth Avenue South)"}]},
        {label:"Day 3", items:[
          {time:"10:00 AM", title:"Tiburón Golf Club — Black Course", cat:"course", ref:"Tiburón Golf Club — Black Course"},
          {time:"7:30 PM", title:"Sails Restaurant (Fifth Avenue South)", cat:"restaurant", ref:"Sails Restaurant (Fifth Avenue South)"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"Naples Grande Golf Club", cat:"course", ref:"Naples Grande Golf Club"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"naples-lely", market:"naples", name:"Downtown & Lely Value", zone:"Naples proper / Lely Resort", vibe:"Value",
      summary:"Resort-friendly Lely Resort courses and The Quarry, staying walkable to Third Street South.",
      games:["skins","match play"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Naples Grande Beach Resort", cat:"lodging", ref:"Naples Grande Beach Resort"},
          {time:"6:30 PM", title:"Bar Tulia (Fifth Avenue South)", cat:"restaurant", ref:"Bar Tulia (Fifth Avenue South)"}]},
        {label:"Day 2", items:[
          {time:"10:00 AM", title:"Lely Resort — Mustang Course", cat:"course", ref:"Lely Resort — Mustang Course"},
          {time:"7:00 PM", title:"Yabba Island Grill (Fifth Avenue South)", cat:"restaurant", ref:"Yabba Island Grill (Fifth Avenue South)"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Lely Resort — Flamingo Island Course", cat:"course", ref:"Lely Resort — Flamingo Island Course"},
          {time:"6:00 PM", title:"Third Street South & the Avenues Shopping District (dining & shops)", cat:"restaurant", ref:"Third Street South & the Avenues Shopping District (dining & shops)"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"TPC Treviso Bay", cat:"course", ref:"TPC Treviso Bay"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"pbg-pga-national", market:"palm beach gardens", name:"PGA National Classic", zone:"PGA National / Palm Beach Gardens", vibe:"Premium",
      summary:"The Bear Trap, two more PGA National courses, and dinner at the resort and downtown.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: PGA National Resort", cat:"lodging", ref:"PGA National Resort"},
          {time:"1:00 PM", title:"The Estate Course at PGA National", cat:"course"},
          {time:"7:00 PM", title:"Birdie's Diner (PGA National Resort)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"The Champion Course at PGA National", cat:"course"},
          {time:"7:30 PM", title:"The Butcher's Club (PGA National Resort)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"The Match at PGA National", cat:"course"},
          {time:"7:00 PM", title:"Ruth's Chris Steak House (Rosemary Square)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"The Fazio Course at PGA National", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"pbg-jupiter-value", market:"palm beach gardens", name:"Jupiter Value Trip", zone:"Jupiter & North Palm Beach", vibe:"Value",
      summary:"Public courses in Jupiter and North Palm Beach, staying near the water, with waterfront dining at night.",
      games:["skins","nassau"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Jupiter Beach Resort & Spa", cat:"lodging", ref:"Jupiter Beach Resort & Spa"},
          {time:"1:00 PM", title:"Jupiter Dunes Golf Course", cat:"course"},
          {time:"7:00 PM", title:"Guanabanas (Jupiter)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:30 AM", title:"The Golf Club of Jupiter", cat:"course"},
          {time:"7:00 PM", title:"Guanabanas (Jupiter)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Abacoa Golf Club", cat:"course"},
          {time:"7:00 PM", title:"True Food Kitchen (Rosemary Square)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"North Palm Beach Country Club", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"psl-pga-village", market:"port st lucie", name:"PGA Village Classic", zone:"PGA Village & St. Lucie West", vibe:"Value",
      summary:"All three PGA Golf Club championship courses plus St. Lucie Trail, staying right at PGA Village.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Hilton Garden Inn at PGA Village / Port St. Lucie", cat:"lodging", ref:"Hilton Garden Inn at PGA Village / Port St. Lucie"},
          {time:"4:30 PM", title:"Ryder Course at PGA Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Meating Street Steak & Seafood (Tradition)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Wanamaker Course at PGA Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Fernando's Dockside Grille (Port St. Lucie)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Dye Course at PGA Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Conchy Joe's (Jensen Beach)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"St. Lucie Trail Golf Club", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"psl-treasure-coast", market:"port st lucie", name:"Treasure Coast Variety", zone:"Stuart & Jensen Beach", vibe:"Premium",
      summary:"A mix of public, semi-private and resort golf based south in Stuart, with PGA Village day trips.",
      games:["match play","skins"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Marriott Hutchinson Island Resort & Beach Villas, Golf & Marina", cat:"lodging", ref:"Marriott Hutchinson Island Resort & Beach Villas, Golf & Marina"},
          {time:"4:30 PM", title:"St. James Golf Club (The Champion Turf Club at St. James)", cat:"course"},
          {time:"7:00 PM", title:"Talk House (Stuart)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:30 AM", title:"Wanamaker Course at PGA Golf Club", cat:"course"},
          {time:"7:00 PM", title:"11 Maple Street (Jensen Beach)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Fairwinds Golf Course", cat:"course"},
          {time:"7:00 PM", title:"District Table and Bar (Stuart)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"Ryder Course at PGA Golf Club", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"tucson-foothills", market:"tucson", name:"Foothills & Fazio", zone:"Catalina Foothills & central", vibe:"Premium",
      summary:"Tom Fazio's Ventana Canyon courses plus Omni Tucson National, staying in the Catalina Foothills.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Loews Ventana Canyon Resort", cat:"lodging", ref:"Loews Ventana Canyon Resort"},
          {time:"4:30 PM", title:"Ventana Canyon Golf & Racquet Club – Canyon Course", cat:"course"},
          {time:"7:00 PM", title:"The Coronet", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Ventana Canyon Golf & Racquet Club – Mountain Course", cat:"course"},
          {time:"7:00 PM", title:"Bata", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Omni Tucson National Resort – Catalina Course", cat:"course"},
          {time:"7:00 PM", title:"El Charro Café", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"Arizona National Golf Club", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"tucson-starr-pass", market:"tucson", name:"Starr Pass & Beyond", zone:"West side & Oro Valley", vibe:"Resort",
      summary:"Palmer golf at Starr Pass, Nicklaus golf at La Paloma, and Begay's Sewailo for a desert-variety trip.",
      games:["nassau","wolf"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: JW Marriott Tucson Starr Pass Resort & Spa", cat:"lodging", ref:"JW Marriott Tucson Starr Pass Resort & Spa"},
          {time:"4:30 PM", title:"The Club at Starr Pass", cat:"course"},
          {time:"7:00 PM", title:"The Parish", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Sewailo Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Rollies Mexican Patio", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"La Paloma Country Club", cat:"course"},
          {time:"7:00 PM", title:"Mojo Cuban Kitchen & Rum Bar", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"Randolph North Golf Course", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"wb-golden-horseshoe", market:"williamsburg", name:"Historic Horseshoe", zone:"Colonial Williamsburg & Golden Horseshoe", vibe:"Premium / Historic",
      summary:"All three Golden Horseshoe courses plus public-course variety, staying in the Historic Area and eating in Colonial Williamsburg's taverns.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Williamsburg Lodge", cat:"lodging", ref:"Williamsburg Lodge"},
          {time:"4:30 PM", title:"Spotswood Course at Golden Horseshoe Golf Club", cat:"course"},
          {time:"7:00 PM", title:"King's Arms Tavern", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Gold Course at Golden Horseshoe Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Christiana Campbell's Tavern", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Green Course at Golden Horseshoe Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Shields Tavern", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"Kiskiack Golf Club", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"wb-kingsmill-river", market:"williamsburg", name:"River & Resort", zone:"Kingsmill & the James River corridor", vibe:"Resort",
      summary:"Kingsmill's resort courses plus two of Ford's Colony's Dan Maples layouts, based at Kingsmill Resort.",
      games:["nassau","skins"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Kingsmill Resort", cat:"lodging", ref:"Kingsmill Resort"},
          {time:"4:00 PM", title:"Kingsmill Resort – Plantation Course", cat:"course"},
          {time:"7:00 PM", title:"Second Street American Bistro", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Kingsmill Resort – River Course", cat:"course"},
          {time:"7:00 PM", title:"Fat Canary", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Ford's Colony – Blackheath Course", cat:"course"},
          {time:"7:00 PM", title:"Waypoint Seafood & Grill", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"Ford's Colony – Blue Heron Course", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"gs-kiva-dunes", market:"gulf shores", name:"Fort Morgan Peninsula", zone:"Gulf Shores & Fort Morgan Peninsula", vibe:"Beach + Golf",
      summary:"Kiva Dunes and Peninsula Golf & Racquet Club on the Fort Morgan Peninsula, staying beachfront in Orange Beach.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Perdido Beach Resort", cat:"lodging", ref:"Perdido Beach Resort"},
          {time:"7:00 PM", title:"Fisher's at Orange Beach Marina", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:30 AM", title:"Kiva Dunes Golf Course", cat:"course"},
          {time:"7:00 PM", title:"The Original Oyster House", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Peninsula Golf & Racquet Club", cat:"course"},
          {time:"7:30 PM", title:"LuLu's", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"Craft Farms – Cypress Bend Course", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"gs-grand-hotel", market:"gulf shores", name:"Grand Hotel & Eastern Shore", zone:"Point Clear & Fairhope (Eastern Shore)", vibe:"Historic",
      summary:"Two rounds at the Grand Hotel's Lakewood Golf Club and Rock Creek in Fairhope, then a crossing to the beach for Craft Farms and Kiva Dunes.",
      games:["match play","skins"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: The Grand Hotel Golf Resort & Spa", cat:"lodging", ref:"The Grand Hotel Golf Resort & Spa"},
          {time:"4:30 PM", title:"Rock Creek Golf Club", cat:"course"}]},
        {label:"Day 2", items:[
          {time:"8:00 AM", title:"Lakewood Golf Club – Dogwood Course", cat:"course"},
          {time:"1:00 PM", title:"Lakewood Golf Club – Azalea Course", cat:"course"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Craft Farms – Cotton Creek Course", cat:"course"},
          {time:"3:00 PM", title:"Check in: The Beach Club Resort", cat:"lodging", ref:"The Beach Club Resort"},
          {time:"7:00 PM", title:"Flora-Bama Lounge", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:30 AM", title:"Kiva Dunes Golf Course", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"branson-big-cedar", market:"branson", name:"Big Cedar Classic", zone:"Big Cedar Lodge / Top of the Rock", vibe:"Premium",
      summary:"Tiger Woods, Tom Fazio and Coore & Crenshaw championship golf, staying lakeside at Big Cedar Lodge.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Big Cedar Lodge", cat:"lodging", ref:"Big Cedar Lodge"},
          {time:"5:00 PM", title:"Top of the Rock", cat:"course"},
          {time:"7:00 PM", title:"Devil's Pool", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Payne's Valley", cat:"course"},
          {time:"7:00 PM", title:"Saltgrass Steak House", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Buffalo Ridge Springs", cat:"course"},
          {time:"7:00 PM", title:"White River Fish House", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"Ozarks National", cat:"course"},
          {time:"1:30 PM", title:"Check out and head home"}]}
      ]},
    {id:"branson-value", market:"branson", name:"Ozarks Value Trip", zone:"Branson / Highway 76", vibe:"Value",
      summary:"Short-course golf and local daily-fee courses paired with Branson's theater district, staying at Branson Landing.",
      games:["nassau","skins"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"3:00 PM", title:"Check in: Hilton Branson Landing", cat:"lodging", ref:"Hilton Branson Landing"},
          {time:"7:00 PM", title:"Guy Fieri's Branson Kitchen + Bar", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Pointe Royale Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Cantina Laredo", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Thousand Hills Golf Resort", cat:"course"},
          {time:"2:00 PM", title:"Mountain Top", cat:"course"},
          {time:"7:00 PM", title:"Paula Deen's Family Kitchen", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"9:00 AM", title:"Cliffhangers", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"bermuda-east-end", market:"bermuda", name:"East End Classic", zone:"Tucker's Town & St. George's", vibe:"Premium",
      summary:"Port Royal, Tucker's Point and Five Forts, based at Rosewood Bermuda near Tucker's Town.",
      games:["nassau","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"1:00 PM", title:"Check in: Rosewood Bermuda", cat:"lodging", ref:"Rosewood Bermuda"},
          {time:"3:00 PM", title:"Tucker's Point Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Swizzle Inn (Baileys Bay)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"8:00 AM", title:"Port Royal Golf Course", cat:"course"},
          {time:"7:00 PM", title:"Henry VIII Restaurant & Pub", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Five Forts Golf Club", cat:"course"},
          {time:"7:00 PM", title:"Tempest Bistro", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"Tucker's Point Golf Club", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"bermuda-south-shore", market:"bermuda", name:"South Shore Value Trip", zone:"Warwick, Paget & Devonshire", vibe:"Value",
      summary:"Belmont Hills, Ocean View and Turtle Hill, staying central near Hamilton for easy dinners.",
      games:["skins","nassau"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"2:00 PM", title:"Check in: Newstead Belmont Hills Golf Resort & Spa", cat:"lodging", ref:"Newstead Belmont Hills Golf Resort & Spa"},
          {time:"4:00 PM", title:"Belmont Hills Golf Club", cat:"course"},
          {time:"7:30 PM", title:"Docksider Pub & Restaurant", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Ocean View Golf Course", cat:"course"},
          {time:"7:00 PM", title:"Hog Penny Restaurant & Pub", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Turtle Hill Golf Club", cat:"course"},
          {time:"7:00 PM", title:"North Rock Brewing Company", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"Belmont Hills Golf Club", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"bahamas-cable-beach", market:"bahamas", name:"Baha Mar & Albany", zone:"Cable Beach & southwest New Providence", vibe:"Premium",
      summary:"Royal Blue twice, plus Albany and The Ocean Club, staying at Baha Mar with The Swimming Pig on night one.",
      games:["nassau","skins"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"1:00 PM", title:"Check in: Baha Mar (Grand Hyatt, Rosewood, SLS)", cat:"lodging"},
          {time:"3:00 PM", title:"Royal Blue Golf Course at Baha Mar", cat:"course"},
          {time:"7:30 PM", title:"The Swimming Pig (Baha Mar)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"Albany Golf Course", cat:"course"},
          {time:"7:30 PM", title:"Marcus at Baha Mar Fish + Chop House", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"The Ocean Club Golf Course (Paradise Island)", cat:"course"},
          {time:"7:00 PM", title:"Arawak Cay Fish Fry", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"Royal Blue Golf Course at Baha Mar", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]},
    {id:"bahamas-paradise-island", market:"bahamas", name:"Paradise Island Weekend", zone:"Paradise Island & downtown Nassau", vibe:"Classic",
      summary:"The Ocean Club course twice and Royal Blue, staying at Atlantis with dinners on Paradise Island and downtown.",
      games:["skins","stableford"],
      days:[
        {label:"Day 1 · Arrive", items:[
          {time:"2:00 PM", title:"Check in: Atlantis Paradise Island", cat:"lodging"},
          {time:"7:30 PM", title:"Sip Sip (The Cove, Atlantis)", cat:"restaurant"}]},
        {label:"Day 2", items:[
          {time:"9:00 AM", title:"The Ocean Club Golf Course (Paradise Island)", cat:"course"},
          {time:"7:30 PM", title:"Graycliff (Downtown Nassau)", cat:"restaurant"}]},
        {label:"Day 3", items:[
          {time:"9:00 AM", title:"Royal Blue Golf Course at Baha Mar", cat:"course"},
          {time:"7:30 PM", title:"The Swimming Pig (Baha Mar)", cat:"restaurant"}]},
        {label:"Day 4 · Head home", items:[
          {time:"8:00 AM", title:"The Ocean Club Golf Course (Paradise Island)", cat:"course"},
          {time:"1:00 PM", title:"Check out and head home"}]}
      ]}
  ];
  function tripTemplateById(id){
    return TRIP_TEMPLATES.filter(function(t){ return t.id === id; })[0] || null;
  }
  // Looks a curated place up by exact name in the Myrtle Beach directory so
  // template items carry the same url as a quick-pick would.
  function curatedUrlFor(listKey, name, market){
    var cats = COURSE_DIRECTORIES.filter(function(e){ return e.matches === (market || "myrtle beach"); })[0] || {};
    var list = cats[listKey] || [];
    var hit = list.filter(function(o){ return o.name === name; })[0];
    return hit ? hit.url : "";
  }
  // Builds a fresh itinerary (new ids) from a template. If the trip has a
  // start date, each day gets its real date; otherwise dates stay blank.
  // Lodging items keep the full "Check in: ..." title for readability but
  // carry the property's map location via lat/lng so distances still work.
  function buildTemplateItinerary(t, startDate){
    var base = startDate ? new Date(startDate + "T00:00:00") : null;
    return t.days.map(function(d, i){
      var date = "";
      if(base && !isNaN(base.getTime())){
        var dt = new Date(base.getTime()); dt.setDate(dt.getDate() + i);
        date = dt.getFullYear() + "-" + ("0" + (dt.getMonth() + 1)).slice(-2) + "-" + ("0" + dt.getDate()).slice(-2);
      }
      return {
        id: genId("day"), label: d.label, date: date,
        items: d.items.map(function(it){
          var item = {id: genId("item"), time: it.time || "", title: it.title, done: false};
          if(it.cat) item.category = it.cat;
          var listKey = it.cat === "course" ? "courses" : (it.cat === "restaurant" ? "restaurants" : (it.cat === "lodging" ? "lodging" : null));
          var lookupName = it.ref || it.title;
          var url = listKey ? curatedUrlFor(listKey, lookupName, templateMarket(t)) : "";
          if(url) item.url = url;
          if(it.ref && LOCATION_DATA[it.ref]){
            item.lat = LOCATION_DATA[it.ref].lat; item.lng = LOCATION_DATA[it.ref].lng; item.address = LOCATION_DATA[it.ref].address;
          }
          return item;
        })
      };
    });
  }
  function templateCard(t, opts){
    opts = opts || {};
    var courses = [];
    t.days.forEach(function(d){ d.items.forEach(function(it){ if(it.cat === "course") courses.push(it.title); }); });
    var stay = "";
    t.days.forEach(function(d){ d.items.forEach(function(it){ if(it.cat === "lodging" && !stay) stay = it.ref || it.title; }); });
    var tpKey = TEMPLATE_PHOTO[t.id] || (MARKET_PROFILES[templateMarket(t)] || {}).photo;
    var tp = PHOTOS[tpKey];
    return '<button type="button" class="card tpl-card' + (tp ? " has-img" : "") + (opts.selected ? " selected" : "") + '" onclick="' + opts.onclick + '">' +
      (tp ? '<div class="tpl-img"><img src="' + tp.src + '" alt="" loading="lazy">' + photoCredit(tpKey) + '</div>' : '') +
      '<div class="tpl-head"><div class="tpl-name">' + esc(t.name) + '</div><div class="tag">' + esc(t.vibe) + '</div></div>' +
      '<div class="tpl-sub">' + esc(t.summary) + '</div>' +
      '<div class="tpl-days">' + esc(t.zone) + ' \u00b7 ' + t.days.length + ' days \u00b7 ' + courses.length + ' rounds' + (stay ? ' \u00b7 Stay: ' + esc(stay) : '') + '</div>' +
      '<div class="tpl-days" style="font-weight:500;">' + esc(courses.join(" \u2192 ")) + '</div>' +
      (opts.cta ? '<div class="hcard-more">' + esc(opts.cta) + ' &rsaquo;</div>' : '') +
      '</button>';
  }

  // ---------- market profiles ----------
  // The Myrtle Beach / Grand Strand market overview (W4 market profile in
  // the GolfTripOS Notion project): size, why groups go, the three areas by
  // vibe, who's there, airports, and seasonality. GolfTripOS launches
  // Myrtle Beach-only; future markets get their own entry in this same
  // shape. Figures are the latest published at research time (2024 data
  // unless noted); drive times to alternate airports are approximate.
  var MARKET_PROFILES = {
    "myrtle beach": {
      name: "Myrtle Beach",
      region: "The Grand Strand",
      tagline: "The Golf Capital of the World — 90+ courses on 60 miles of coast",
      coverage: "About 60 miles of coast, from Pawleys Island and Georgetown, SC up through Brunswick County, NC (Calabash, Sunset Beach, Ocean Isle, Holden Beach).",
      stats: [
        {v:"90+", l:"Golf courses"}, {v:"3M+", l:"Rounds per year"},
        {v:"18.2M", l:"Visitors (2024)"}, {v:"$13.2B", l:"Visitor spending (2024)"},
        {v:"~98,500", l:"Rooms, 400+ properties"}, {v:"~413K", l:"Metro population"}
      ],
      highlights: [
        "Known as the \u201cGolf Capital of the World.\u201d The first course opened in 1927, so 2027 is the 100th anniversary of Myrtle Beach golf.",
        "Built for group golf trips: a huge supply of courses, stay-and-play packages, and condos sized for foursomes and bigger groups.",
        "Nearly all lodging has a full kitchen or kitchenette. Multi-bedroom condos and golf villas are the go-to for groups.",
        "Canada is the top international market, celebrated every March during CAN-AM Days."
      ],
      marketNote: "Overall tourism dipped about 3% in 2025 (weather, social media coverage, economic pressure). The city is investing in Ocean Blvd improvements. Golf demand is a separate segment from summer beach tourism.",
      zones: [
        {key:"central", name:"Central Strand", towns:"Myrtle Beach, North Myrtle Beach, Surfside", vibe:"Party",
          text:"The high-energy center with the most tourists: bars, nightlife, Broadway at the Beach, Barefoot Landing and shows. Best for bachelor parties and younger buddy groups."},
        {key:"north", name:"North Strand", towns:"Little River, Calabash, Brunswick County NC", vibe:"Relaxed",
          text:"More laid-back, without the party crowd. Good value and known for Calabash-style seafood. Suits relaxed or older groups."},
        {key:"south", name:"South Strand", towns:"Murrells Inlet, Pawleys Island, Georgetown", vibe:"Premium",
          text:"Upscale and quiet, with many of the championship courses. Suits premium or serious golf groups. Murrells Inlet\u2019s MarshWalk has a lively dinner-and-drinks scene."}
      ],
      crowd: [
        "Local residents skew older: the metro had the fastest-growing 65+ population in the US in 2024 (+6.3%, +22% since 2020), and 65+ residents are over 25% of the population.",
        "Visitors vary by season: families dominate summer; spring and fall bring golf groups, retirees and Canadian snowbirds; bachelor parties and young buddy trips come year-round, mostly to the Central Strand."
      ],
      airports: [
        {code:"MYR", name:"Myrtle Beach International", drive:"~10 min", primary:true,
          text:"Primary airport. Record 3.84M passengers in 2024 (+14%). 59 nonstop destinations, the most in SC. Allegiant, American, Avelo, Breeze, Delta, Frontier, Southwest, Spirit, Sun Country, United."},
        {code:"ILM", name:"Wilmington, NC", drive:"~1.5 hr (~45 min to NC-side courses)", text:"Best alternative for groups staying on the North Strand or NC side."},
        {code:"FLO", name:"Florence, SC", drive:"~1.25 hr", text:"Small regional airport with limited service."},
        {code:"CHS", name:"Charleston, SC", drive:"~2\u20132.5 hr", text:"Bigger hub, sometimes cheaper fares. Closest to the South Strand."},
        {code:"CLT / RDU", name:"Charlotte / Raleigh-Durham", drive:"~3.5 hr", text:"Major hubs for groups willing to fly in cheap and drive the rest."}
      ],
      driveNote: "Historically a drive-in destination (I-95, the Carolinas, Virginia, Ohio Valley and the Northeast). Many groups mix flyers and drivers.",
      seasons: [
        {name:"Spring peak", months:"Late Mar \u2013 Apr", demand:"Highest", pricing:"Top courses ~$150\u2013200, budget ~$70\u201380", text:"Book early; tee times go fast."},
        {name:"Fall peak", months:"Oct \u2013 early Nov", demand:"High", pricing:"Near peak", text:"Great weather and a popular buddies-trip window."},
        {name:"Summer", months:"Jun \u2013 Aug", demand:"Low for golf, high for families", pricing:"Low green fees, high lodging", text:"Humid with afternoon thunderstorms. Play early tee times."},
        {name:"Value season", months:"Late Nov \u2013 early Jan", demand:"Low", pricing:"Cheapest overall; hotels ~$50\u201360/night", text:"Highs in the upper 50s to low 60s; possible frost delays."}
      ],
      sources: [
        {label:"Visit Myrtle Beach \u2014 Industry Research", url:"https://www.myrtlebeachareacvb.com/industry-research"},
        {label:"MYR record passengers 2024", url:"https://www.myrtlebeachareacvb.com/news/myrtle-beach-international-airport-celebrates-record-passenger-numbers-in-2024"},
        {label:"MYR expands to 59 nonstop destinations (Nov 2025)", url:"https://www.myrtlebeachgolftrips.com/news/myr-expands-to-59-nonstop-destinations-with-two-new-allegiant-routes/"},
        {label:"\u201cGolf Capital of the World\u201d (Business Wire, Jan 2025)", url:"https://www.businesswire.com/news/home/20250128170056/en/"},
        {label:"Myrtle Beach tourism down 3% in 2025 (WMBF)", url:"https://www.wmbfnews.com/2026/02/05/myrtle-beach-tourism-down-3-2025-local-businesses-hope-better-2026/"},
        {label:"Fastest-growing senior population (FOX, Jul 2025)", url:"https://www.fox5atlanta.com/news/myrtle-beach-senior-population-growth"},
        {label:"GolfPass \u2014 Beginner\u2019s guide to a Myrtle Beach golf vacation", url:"https://www.golfpass.com/travel-advisor/articles/a-beginners-guide-to-a-myrtle-beach-golf-vacation"}
      ]
    },
    "hilton head": {
      name: "Hilton Head", dest: "Hilton Head Island, SC", photo: "m_hhi",
      region: "South Carolina Lowcountry",
      tagline: "The Golf Island — 26+ championship courses, plus value golf in Bluffton",
      coverage: "Hilton Head Island (Sea Pines, Shipyard, Palmetto Dunes, Port Royal, Indigo Run, Hilton Head Plantation) plus Bluffton along the US 278 corridor.",
      stats: [
        {v:"26+", l:"Championship courses on the island"}, {v:"#10", l:"Golf destination worldwide (Golf Digest readers)"},
        {v:"99", l:"Holes in the Heritage Golf Collection"}, {v:"3–4", l:"Rounds on a typical 3–5 night trip"},
        {v:"~45 min", l:"Savannah airport (SAV) to the island"}, {v:"1962", l:"Golf arrives on the island"}
      ],
      highlights: [
        "A deep bench of name architects: Pete Dye, Jack Nicklaus, Robert Trent Jones, George Fazio, Arthur Hills and Davis Love III.",
        "Harbour Town Golf Links hosts the PGA Tour’s RBC Heritage every April.",
        "Multi-course resorts (Sea Pines, Palmetto Dunes, Port Royal, Shipyard’s 27 holes) make 36-hole days easy.",
        "Off-island Bluffton courses are convenient and better value, with walkable Old Town Bluffton for dinner and drinks."
      ],
      marketNote: "Smaller and quieter than Myrtle Beach: fewer, higher-end courses and a laid-back night scene. Official visitor and spending figures weren’t published in a readable form, so they’re left out for now.",
      zones: [
        {key:"south", name:"Sea Pines & south end", towns:"Sea Pines, Shipyard, South Forest Beach", vibe:"Premium",
          text:"Home of Harbour Town, Heron Point and Atlantic Dunes, with Shipyard’s 27 holes next door. The south end also has the most bars and restaurants."},
        {key:"north", name:"Mid & north island", towns:"Palmetto Dunes, Palmetto Hall, Port Royal, Indigo Run, Hilton Head Plantation", vibe:"Relaxed",
          text:"Palmetto Dunes has three oceanfront-resort courses and Port Royal has two. The north end is an emerging nighttime spot and is closest to the HHH airport."},
        {key:"central", name:"Bluffton & off-island", towns:"Bluffton, Old Town Bluffton, US 278", vibe:"Value",
          text:"Old South, Hilton Head National, Pinecrest and Island West are lower-cost options. Old Town Bluffton is walkable for dinner and a nightcap."}
      ],
      crowd: [
        "Smaller golf groups and couples come for quality courses, relaxed nightlife and easy hops between resorts and courses.",
        "More laid-back than the big golf destinations, with beaches, biking, dining and resort amenities for non-golfers."
      ],
      airports: [
        {code:"SAV", name:"Savannah/Hilton Head International", drive:"~45 min", primary:true,
          text:"The main airport. Nonstops from many East Coast, Midwest and Texas cities, including JetBlue from Boston and New York."},
        {code:"HHH", name:"Hilton Head Island Airport", drive:"On the island (north end)",
          text:"Small airport with American (incl. year-round Charlotte) and Delta via Atlanta. Check current schedules."}
      ],
      driveNote: "The island is about 20 minutes from I-95 Exit 8. Rent a car for the airport transfer and course hops.",
      seasons: [
        {name:"Spring peak", months:"Mar – May", demand:"Highest (RBC Heritage in April)", pricing:"Premium", text:"Book early. March and April run up to 10 degrees warmer than the rest of the state."},
        {name:"Fall", months:"Sep – Nov", demand:"High", pricing:"Good value", text:"Late Sept to early Oct is the best weather window, with highs in the mid-70s to low 80s."},
        {name:"Winter", months:"Dec – Feb", demand:"", pricing:"Good value", text:"Golf is year-round. Some cold days, but plenty of good ones in January and February."},
        {name:"Summer", months:"Jun – Aug", demand:"", pricing:"Value can be found", text:"Hot and humid, though ocean breezes help. Play early."}
      ],
      sources: [
        {label:"Hilton Head Island — Golf courses", url:"https://www.hiltonheadisland.org/golf/golf-courses"},
        {label:"Hilton Head Island — 9 insider tips for a golf trip", url:"https://www.hiltonheadisland.org/island-time/golf/9-insider-tips-how-do-golf-trip-hilton-head-island"},
        {label:"Hilton Head Island — Off-island gems for buddy trips", url:"https://www.hiltonheadisland.org/island-time/golf/hilton-heads-island-gems-offer-ample-golf-buddy-trip-options"},
        {label:"Golfbreaks — Hilton Head golf vacation FAQs (2025)", url:"https://www.golfbreaks.com/en-us/inspiration/articles/hilton-head-golf-vacations-faqs/"},
        {label:"Golfbreaks — Where to stay & play on Hilton Head", url:"https://www.golfbreaks.com/en-us/inspiration/articles/stay-play-hilton-head-golf-trip/"},
        {label:"GolfPass — 10 things to know about Hilton Head", url:"https://www.golfpass.com/travel-advisor/articles/planning-a-lowcountry-golf-getaway-10-things-you-should-know-about-hilton-head-island-south-carolina"}
      ]
    },
    "pinehurst": {
      name: "Pinehurst", dest: "Pinehurst, NC", photo: "m_pine",
      region: "The North Carolina Sandhills",
      tagline: "The Home of American Golf — Donald Ross, Pinehurst No. 2 and 40 courses close by",
      coverage: "Moore County, NC: the Village of Pinehurst, Southern Pines and Aberdeen, out to West End and Sanford (Tobacco Road).",
      stats: [
        {v:"40", l:"Golf courses within 15 miles"}, {v:"1M+", l:"Visitors per year"},
        {v:"$860M", l:"Visitor spending (2024)"}, {v:"4", l:"U.S. Opens at Pinehurst No. 2"},
        {v:"$242.5M", l:"2024 U.S. Open impact to NC"}, {v:"~70 mi", l:"From Raleigh-Durham (RDU)"}
      ],
      highlights: [
        "Pinehurst No. 2 is the USGA’s anchor site, with five more U.S. Opens scheduled through 2047.",
        "About 40 courses within 15 miles, by Ross, Fazio, Hanse, Doak and Coore & Crenshaw.",
        "Pinehurst Resort runs buddy-trip packages with advance and replay rounds included.",
        "Easy off-course stops: the World Golf Hall of Fame, Pinehurst Brewing and The Deuce overlooking No. 2’s 18th green."
      ],
      marketNote: "Guaranteed tee times on Pinehurst Resort courses require staying on property. Sunday to Wednesday has the most tee-time availability.",
      zones: [
        {key:"south", name:"Village of Pinehurst", towns:"Pinehurst Resort, the Village", vibe:"Premium",
          text:"The resort campus holds No. 1 through No. 10, The Cradle short course, the hotels and the Village bars. Stay here to lock in resort tee times."},
        {key:"north", name:"Southern Pines & Aberdeen", towns:"Southern Pines, Aberdeen", vibe:"Relaxed",
          text:"Donald Ross-era Mid Pines and Pine Needles sit across the street from each other, with No. 10 in Aberdeen. Hotels are limited, so rentals fill the gap."},
        {key:"central", name:"Outlying Sandhills", towns:"Sanford, West End, Spring Lake", vibe:"Bold",
          text:"Tobacco Road in Sanford is the bold, scenic change of pace. A good one-day side trip from the Village."}
      ],
      crowd: [
        "Buddy foursomes and bigger groups built around playing No. 2 together.",
        "Mixed groups and families: tennis, croquet, a spa and a food-truck park (Red’s Corner) for non-golfers."
      ],
      airports: [
        {code:"RDU", name:"Raleigh-Durham International", drive:"~70 miles", primary:true, text:"The best air option: fly in and rent a car."},
        {code:"FAY", name:"Fayetteville Regional", drive:"~50 miles", text:"Closest airport, with limited service."},
        {code:"GSO", name:"Piedmont Triad (Greensboro)", drive:"~85 miles", text:"Regional alternative."},
        {code:"CLT", name:"Charlotte Douglas", drive:"~98 miles", text:"Big hub, often cheaper fares."}
      ],
      driveNote: "A drive-in market too: about 9 hours from New York, 10 from Detroit and 12 from Chicago. Amtrak’s Floridian stops in Southern Pines.",
      seasons: [
        {name:"Spring", months:"Mar – May", demand:"Prime time", pricing:"", text:"The most popular window. Book resort packages early."},
        {name:"Fall", months:"Sep – Oct", demand:"Prime time", pricing:"", text:"Great weather. Sunday to Wednesday has the best tee-time availability."},
        {name:"Summer", months:"Jun – Aug", demand:"", pricing:"", text:"Sticky, with afternoon thunderstorms. Play early."},
        {name:"Winter", months:"Dec – Feb", demand:"", pricing:"Lower winter rates, incl. No. 2", text:"Watch for frost delays or the odd snow day. Good for last-minute trips."}
      ],
      sources: [
        {label:"Moore County EDP — Golf & recreation", url:"https://moorecountyedp.org/industries/golf-recreation/"},
        {label:"Moore County 2024 visitor spending report", url:"https://homeofgolf.com/moore-county-2024-visitor-spending-report/"},
        {label:"USGA — 2024 U.S. Open economic impact", url:"https://mediacenter.usga.org/usgausopeneconomicimpact"},
        {label:"Pinehurst Resort — Buddy trip itinerary", url:"https://www.pinehurst.com/itineraries/your-buddy-trip-itinerary/"},
        {label:"Home of Golf — Buddy golf trip itinerary", url:"https://homeofgolf.com/plan-your-visit/itineraries/buddy-golf-trip/"},
        {label:"The Fried Egg — Pinehurst & Southern Pines guide", url:"https://www.thefriedegg.com/guides/pinehurst-southern-pines-north-carolina"},
        {label:"GolfPass — Beginner’s guide to the NC Sandhills", url:"https://www.golfpass.com/travel-advisor/articles/a-beginners-guide-to-golf-in-the-north-carolina-sandhills-home-of-the-back-to-back-u-s-opens-at-pinehurst-no-2"}
      ]
    },
    "scottsdale": {
      name: "Scottsdale", dest: "Scottsdale, AZ", photo: "m_scott",
      region: "Arizona · Valley of the Sun",
      tagline: "Desert golf by day, Old Town by night",
      coverage: "The City of Scottsdale with North Scottsdale, Paradise Valley and Carefree. Mesa and the East Valley have their own guide (Phoenix / Mesa).",
      stats: [
        {v:"51", l:"Golf courses in Scottsdale"}, {v:"200+", l:"More courses across the Valley"},
        {v:"11M+", l:"Visitors (2024)"}, {v:"$3.7B", l:"Tourism impact (2024)"},
        {v:"13,500+", l:"Rooms, 70+ hotels & resorts"}, {v:"330+", l:"Days of sunshine a year"}
      ],
      highlights: [
        "TPC Scottsdale’s Stadium Course hosts the WM Phoenix Open and its famous par-3 16th.",
        "Classic desert golf among saguaros, boulders and mountain views at Troon North, We-Ko-Pa and Grayhawk.",
        "800+ restaurants and 100+ Old Town bars, clubs and lounges.",
        "Stay-and-play resorts with pools and spas for recovery after the round."
      ],
      marketNote: "Fall overseeding: many mid- to high-end courses close or go cart-path-only in October. Carts are usually back on fairways by late November or early December, so check before booking a fall trip.",
      zones: [
        {key:"central", name:"Old Town", towns:"Old Town Scottsdale", vibe:"Party",
          text:"Compact and walkable, with tip-only golf-cart taxis at night. Papago Golf Club is minutes away. Best for bachelor parties and younger groups."},
        {key:"south", name:"North Scottsdale", towns:"Troon North, Grayhawk, Kierland, Pinnacle Peak", vibe:"Premium",
          text:"Most of the top resorts and acclaimed courses. Peak-season green fees at the best courses run $250–400 (2016 figure, likely higher now)."},
        {key:"north", name:"Paradise Valley & Carefree", towns:"Paradise Valley, Carefree", vibe:"Secluded",
          text:"Big-money resorts and private clubs. The Boulders in Carefree has adobe casitas among the granite formations."}
      ],
      crowd: [
        "A classic buddies’ trip: one of the easiest places in the US to reach, with plenty of couples and retirees too.",
        "Younger scene than most golf towns, and packed during WM Phoenix Open / Super Bowl week."
      ],
      airports: [
        {code:"PHX", name:"Phoenix Sky Harbor International", drive:"Minutes to Old Town", primary:true,
          text:"Nonstops to 135+ cities on 18 carriers; a major American Airlines hub."},
        {code:"AZA", name:"Phoenix-Mesa Gateway", drive:"~45 min to Old Town", text:"Regional and low-cost carriers. Best if you’re also playing the East Valley."},
        {code:"SDL", name:"Scottsdale Airport", drive:"In North Scottsdale", text:"Private jets and charters only, with full customs service."}
      ],
      driveNote: "Gold Canyon and the East Valley are about 30–45 minutes east. Rideshares and golf-cart taxis cover Old Town.",
      seasons: [
        {name:"Peak", months:"Jan – Apr", demand:"Highest (WM Phoenix Open, Feb)", pricing:"Top prices; book weekends early", text:"Prime desert golf. Phoenix Open week has almost no bargains."},
        {name:"Spring transition", months:"Apr – May", demand:"Slowing", pricing:"Shoulder rates", text:"Courses switch from winter rye back to Bermuda grass, so conditions are transitional."},
        {name:"Fall overseeding", months:"Oct – early Dec", demand:"", pricing:"", text:"Many courses closed or cart-path-only in October. Carts usually back on fairways by late Nov or early Dec."},
        {name:"Summer", months:"Jun – Sep", demand:"Low", pricing:"Big deals on top courses", text:"Very hot. Tee off at dawn and stay somewhere with a pool."}
      ],
      sources: [
        {label:"City of Scottsdale — 2024 tourism (11M+ visitors, $3.7B)", url:"https://www.scottsdaleaz.gov/news/details/tourism-in-scottsdale-more-than-11-million-visitors-fueled-a-3.7-billion-economic-impact-in-2024"},
        {label:"Experience Scottsdale — Golf fact sheet", url:"https://www.experiencescottsdale.com/media/research/fact-sheets/golf/"},
        {label:"Experience Scottsdale — Scottsdale by the numbers", url:"https://www.experiencescottsdale.com/stories/post/scottsdale-by-the-numbers/"},
        {label:"GolfPass — Beginner’s guide to a Phoenix-Scottsdale golf trip", url:"https://www.golfpass.com/travel-advisor/articles/new-to-the-sonoran-desert-a-beginners-travel-guide-to-planning-a-phoenix-scottsdale-golf-trip"},
        {label:"Golf Digest — Scottsdale for your next buddies’ getaway", url:"https://www.golfdigest.com/story/scottsdale-should-be-your-next-buddies-getaway"},
        {label:"Golf Digest — Best public courses in Scottsdale", url:"https://www.golfdigest.com/places-to-play/collections/best-public-golf-courses-scottsdale"}
      ]
    },
    "orlando": {
      name: "Orlando", dest: "Orlando, FL", photo: "m_orl",
      region: "Central Florida",
      tagline: "100+ courses, from PGA Tour stops to $18 nine-holers",
      coverage: "Greater Orlando: Disney / Lake Buena Vista, International Drive, Kissimmee, ChampionsGate, Reunion, Winter Park, Winter Garden and Lake Nona.",
      stats: [
        {v:"100+", l:"Golf courses"}, {v:"75.3M", l:"Visitors (2024)"},
        {v:"6.5M", l:"International visitors (2024)"}, {v:"$231", l:"Avg hotel rate (Mar 2025)"},
        {v:"76.6%", l:"Hotel occupancy (Mar 2025)"}, {v:"$259", l:"Golf packages from (2 nights, 2 rounds, low season)"}
      ],
      highlights: [
        "Public courses far outnumber private ones, and golf outnumbers the theme parks.",
        "Something for every handicap: Bay Hill and Reunion’s championship courses, plus forgiving resort layouts.",
        "Big golf resorts sit right by the parks: Disney’s courses, ChampionsGate’s two Greg Norman 18s and Reunion’s three.",
        "Cheap rounds too: Winter Park’s historic 9-holer is about $18."
      ],
      marketNote: "Easy to mix with a family trip or a convention. Rental car recommended; courses are spread across the metro.",
      zones: [
        {key:"central", name:"Disney / Lake Buena Vista & I-Drive", towns:"Lake Buena Vista, International Drive, Universal area", vibe:"Iconic",
          text:"Disney’s courses, Grand Cypress, Waldorf Astoria and Four Seasons, plus Shingle Creek, Ritz-Carlton Grande Lakes and Bay Hill on the I-Drive side."},
        {key:"south", name:"Kissimmee, ChampionsGate & Reunion", towns:"Kissimmee, Celebration, ChampionsGate, Reunion", vibe:"Resort",
          text:"Reunion’s Palmer, Nicklaus and Watson courses and Omni ChampionsGate’s two Greg Norman 18s, a straight I-4 shot from Disney."},
        {key:"north", name:"Winter Park, Winter Garden & beyond", towns:"Winter Park, College Park, Winter Garden, Howey-in-the-Hills", vibe:"Historic",
          text:"Classic public golf at Winter Park (1914) and Dubsdread (1924), Orange County National’s 45 holes, and hilly El Campeon at Mission Inn."}
      ],
      crowd: [
        "Buddy groups, couples and families: the park-plus-golf mix suits groups where not everyone plays.",
        "Business and convention travelers too: Rosen Shingle Creek sits behind the Orange County Convention Center."
      ],
      airports: [
        {code:"MCO", name:"Orlando International", drive:"~20–40 min to most golf areas", primary:true,
          text:"Where most golfers fly in. Lake Nona is minutes away; Disney, I-Drive and Kissimmee are a short drive."}
      ],
      driveNote: "Winter Park is about 30 minutes north of I-Drive, Dubsdread about 25, and Mission Inn about 35 minutes northwest of downtown.",
      seasons: [
        {name:"Peak", months:"Jan – Mar", demand:"Highest", pricing:"Highest", text:"Book early for winter trips."},
        {name:"Best golf weather", months:"Nov – Apr", demand:"High", pricing:"", text:"Comfortable temperatures and strong course conditions."},
        {name:"Shoulder", months:"Late spring & fall", demand:"Moderate", pricing:"Strong value", text:"The best mix of price and weather."},
        {name:"Summer", months:"Jun – Sep", demand:"Low", pricing:"", text:"Hot and humid with afternoon rain. Take early tee times."}
      ],
      sources: [
        {label:"Visit Orlando — 75.3M visitors in 2024", url:"https://www.visitorlando.org/about/corporate-blog/post/orlando-welcomed-753-million-visitors-in-2024/"},
        {label:"Visit Orlando — Best golf courses in Orlando", url:"https://www.visitorlando.com/blog/post/best-golf-courses-orlando/"},
        {label:"GOLF.com — Orlando buddies-trip guide (2024)", url:"https://golf.com/travel/orlando-golf-guide-buddies-trip/"},
        {label:"LINKS — The best public golf in Orlando", url:"https://linksmagazine.com/the-best-public-golf-in-orlando/"},
        {label:"GolfPass — Which Orlando golf resort is right for your group?", url:"https://www.golfpass.com/travel-advisor/articles/florida-vacations-which-orlando-golf-resort-is-right-for-your-group"},
        {label:"GolfPass — A local’s guide to golf and food in Orlando", url:"https://www.golfpass.com/travel-advisor/articles/a-florida-locals-guide-to-good-golf-and-great-food-in-orlando"},
        {label:"Golfbreaks — Orlando golf vacation FAQs (2026)", url:"https://www.golfbreaks.com/en-us/inspiration/articles/orlando-golf-vacations-faqs/"}
      ]
    },
    "phoenix": {
      name: "Phoenix / Mesa", dest: "Mesa, AZ", photo: "m_mesa",
      region: "Arizona · East Valley",
      tagline: "Value desert golf under the Superstition Mountains",
      coverage: "Mesa, Gilbert, Chandler and Gold Canyon / Apache Junction, plus central Phoenix. Scottsdale has its own guide.",
      stats: [
        {v:"45 min", l:"Sky Harbor (PHX) to Gold Canyon"}, {v:"27", l:"Holes at Ocotillo (water on 23)"},
        {v:"2 × 18", l:"Courses at Gold Canyon"}, {v:"60 ft", l:"Tee drops at Dinosaur Mountain"}
      ],
      highlights: [
        "Cheaper than North Scottsdale: most East Valley courses are more affordable, some much cheaper.",
        "Variety in one trip: Gold Canyon’s cliff-top par 3s, Longbow’s fast greens and Ocotillo’s Florida-style water.",
        "Craft breweries within about a mile of several courses (Longbow, Kokopelli, San Marcos, Greenfield Lakes).",
        "Close to Scottsdale if the group wants one splurge round at TPC or Troon North."
      ],
      marketNote: "Our sources for the East Valley are thinner (some date to 2012), so check current green fees. Lodging is mostly chain hotels and rentals rather than big golf resorts.",
      zones: [
        {key:"central", name:"Mesa & Gilbert", towns:"Mesa, Gilbert", vibe:"Value",
          text:"Longbow, Las Sendas and Dobson Ranch in Mesa; Kokopelli and Greenfield Lakes in Gilbert, both with breweries nearby."},
        {key:"north", name:"Chandler", towns:"Chandler, south Tempe", vibe:"Lively",
          text:"Ocotillo (27 holes), Whirlwind and San Marcos, next to walkable Downtown Chandler (LOOK Brewing, Pedal Haus)."},
        {key:"south", name:"Gold Canyon & Superstitions", towns:"Gold Canyon, Apache Junction", vibe:"Dramatic",
          text:"Gold Canyon’s Dinosaur Mountain winds through the Superstition Mountains. Superstition Mountain G&CC has two 18s at the base of the range."}
      ],
      crowd: [
        "Value-minded groups who want desert golf without North Scottsdale prices.",
        "Weekend and buddy trips that mix a handful of courses with the brewery scene."
      ],
      airports: [
        {code:"PHX", name:"Phoenix Sky Harbor International", drive:"~25 min to Mesa, ~45 min to Gold Canyon", primary:true,
          text:"The big hub. Papago Golf Club is a good first-in, last-out round near the airport."},
        {code:"AZA", name:"Phoenix-Mesa Gateway", drive:"In southeast Mesa (~20 min to most courses)", text:"Smaller, mostly low-cost carriers. Closest airport to Gilbert, Gold Canyon and east Mesa."}
      ],
      driveNote: "Drive times other than PHX–Gold Canyon are estimates. You’ll want a car; courses are spread out.",
      seasons: [
        {name:"Peak", months:"Jan – Apr", demand:"Highest", pricing:"Top prices", text:"Same desert season as Scottsdale. Book weekends early."},
        {name:"Fall overseeding", months:"Oct – Nov", demand:"", pricing:"", text:"Many courses are closed or cart-path-only while winter grass grows in."},
        {name:"Summer", months:"Jun – Sep", demand:"Low", pricing:"Deep discounts", text:"Very hot. Dawn tee times and a cold beer after."}
      ],
      sources: [
        {label:"Golf Channel — Must-play golf in the East Valley (2012)", url:"https://www.golfchannel.com/news/article-travel-articles-phoenix-scottsdale-must-play-golf-east-valley"},
        {label:"Visit Phoenix — Things to do in the East Valley", url:"https://www.visitphoenix.com/stories/post/things-east-valley/"},
        {label:"Visit Arizona — Weekend buddy golf trips", url:"https://www.visitarizona.com/like-a-local/weekend-buddy-golf-trips"},
        {label:"PHOENIX Magazine — Golf course-adjacent breweries (2024)", url:"https://www.phoenixmag.com/2024/01/18/the-best-golf-course-adjacent-breweries-around-the-phoenix-metro-area/"},
        {label:"GolfPass — Phoenix-Scottsdale golf trip guide (seasons)", url:"https://www.golfpass.com/travel-advisor/articles/new-to-the-sonoran-desert-a-beginners-travel-guide-to-planning-a-phoenix-scottsdale-golf-trip"}
      ]
    },
    "pebble beach": {
      name: "Pebble Beach", dest: "Pebble Beach / Monterey Peninsula, CA", photo: "m_pb",
      region: "California Central Coast",
      tagline: "The bucket-list round — the most famous public golf course on Earth, plus a world-class peninsula around it",
      coverage: "Pebble Beach and the Del Monte Forest (17-Mile Drive), Pacific Grove, Carmel-by-the-Sea, Carmel Valley, and Monterey.",
      stats: [
        {v:"1919", l:"Pebble Beach Golf Links opens (Jack Neville & Douglas Grant)"}, {v:"6", l:"U.S. Opens played at Pebble Beach GL (1972–2019)"},
        {v:"~$675", l:"Walking green fee at Pebble Beach GL, non-guest incl. cart (2025)"}, {v:"$12.25", l:"Per-vehicle toll for 17-Mile Drive"},
        {v:"3", l:"AT&T Pro-Am rotation courses: Pebble Beach, Spyglass Hill, Monterey Peninsula CC"}, {v:"~2 hrs", l:"Drive from San Francisco (SFO) to Pebble Beach"}
      ],
      highlights: [
        "Pebble Beach Golf Links: designed by amateurs Jack Neville and Douglas Grant in 1919, routed along the edge of Carmel Bay, and a six-time U.S. Open host (most recently 2019).",
        "The AT&T Pebble Beach Pro-Am (PGA Tour, every February) rotates among Pebble Beach GL, Spyglass Hill, and Monterey Peninsula Country Club's Shore Course.",
        "Spyglass Hill (Robert Trent Jones Sr., 1966) and The Links at Spanish Bay (Robert Trent Jones Jr., Tom Watson & Sandy Tatum, 1987) round out the Pebble Beach Resorts golf portfolio.",
        "Green fees are extreme by design — Pebble Beach GL runs in the mid-$600s, among the highest in the world — but Poppy Hills, Bayonet/Black Horse, Del Monte, and Pacific Grove Golf Links offer real public golf nearby for a fraction of the price.",
        "17-Mile Drive loops through the Del Monte Forest past the Lone Cypress and the courses themselves; resort guests get in free, everyone else pays a toll."
      ],
      marketNote: "This is a different kind of trip than the other markets: fewer rounds, one or two marquee splurges, and the rest of the budget spent on lodging, wine country, and the coastline. It rewards planning far ahead — resort-guest tee times at Pebble Beach GL are booked many months out — more than it rewards flexibility.",
      zones: [
        {key:"pebble", name:"Pebble Beach / Del Monte Forest", towns:"Pebble Beach, 17-Mile Drive, Del Monte Forest", vibe:"Bucket-list premium",
          text:"Home to Pebble Beach Golf Links, Spyglass Hill, The Links at Spanish Bay, and the three Pebble Beach Resorts hotels. Everything here is gated, scenic, and priced accordingly."},
        {key:"carmel", name:"Carmel-by-the-Sea & Carmel Valley", towns:"Carmel-by-the-Sea, Carmel Valley Village", vibe:"Upscale",
          text:"Walkable village dining and galleries on the coast; inland Carmel Valley is warmer, winery-heavy, and home to Quail Lodge & Golf Club."},
        {key:"monterey", name:"Monterey & Pacific Grove", towns:"Monterey, Pacific Grove, Fisherman's Wharf, Cannery Row", vibe:"Value base",
          text:"The practical base for the trip — the airport, most hotel inventory outside the resort gates, and lower-cost public golf at Pacific Grove Golf Links, Del Monte Golf Course, and Bayonet/Black Horse at the old Fort Ord."}
      ],
      crowd: [
        "Bucket-list groups and couples building a trip around one or two rounds at Pebble Beach GL or Spyglass Hill, not a 4-round-a-day buddy trip.",
        "Mixed golf/non-golf groups work well here: 17-Mile Drive, Carmel's restaurants and galleries, Big Sur, and Monterey Bay Aquarium give non-golfers plenty to do."
      ],
      airports: [
        {code:"MRY", name:"Monterey Regional Airport", drive:"~10–20 min to Pebble Beach/Carmel", primary:true,
          text:"The closest airport, right in Monterey, with limited mainline and regional service. Check current routes before booking."},
        {code:"SJC", name:"San Jose Mineta International", drive:"~1.5–2 hrs", text:"More flight options and often better fares than MRY; a scenic drive down through Gilroy/Highway 101 or over the hills."},
        {code:"SFO", name:"San Francisco International", drive:"~2 hrs (105 miles)", text:"The biggest airport with the most nonstop options; the drive south on US-101 or along Highway 1 is longer but doable as a day-one transfer."}
      ],
      driveNote: "A rental car is effectively required — Pebble Beach, Carmel, and Monterey are spread along the coast and public transit is minimal.",
      seasons: [
        {name:"Fall", months:"Sep – Nov", demand:"High", pricing:"Premium", text:"Widely considered the best weather window — warmer and drier than summer's marine fog, with clear afternoons."},
        {name:"AT&T Pro-Am week", months:"Early-mid Feb", demand:"Highest (course closures)", pricing:"Premium / limited access", text:"Pebble Beach GL, Spyglass Hill, and MPCC host the PGA Tour event; expect closures and a very different kind of crowd."},
        {name:"Spring", months:"Mar – May", demand:"High", pricing:"Premium", text:"Mild and green, though coastal fog and wind can roll in some afternoons."},
        {name:"Summer", months:"Jun – Aug", demand:"Peak tourist season", pricing:"Premium", text:"Cooler than inland California thanks to marine fog ('June gloom'), but the Peninsula's busiest months for lodging and traffic."}
      ],
      sources: [
        {label:"Pebble Beach Resorts — Course Architects (Pebble Beach Golf Links)", url:"https://pebblebeach.com/golf/pebble-beach-golf-links/course-history/course-architects"},
        {label:"Pebble Beach Resorts — How the U.S. Open Has Been Won at Pebble Beach", url:"https://pebblebeach.com/insidepebblebeach/how-the-u-s-open-has-been-won-at-pebble-beach"},
        {label:"GOLF.com — Pebble Beach green fees: how much it costs to play", url:"https://golf.com/travel/pebble-beach-green-fees-how-much-it-costs/"},
        {label:"GOLF.com — Pebble Beach golf-trip planning guide: best places to play, stay, eat", url:"https://golf.com/?p=15557618"},
        {label:"Pebble Beach Resorts — 17-Mile Drive", url:"https://www.pebblebeach.com/17-Mile-Drive"},
        {label:"Monterey County Now — Monterey Peninsula CC joins the AT&T Pro-Am rotation", url:"https://www.montereycountynow.com/news/cover/the-newly-added-monterey-peninsula-country-club-gives-pro-am-fans-another-huge-reason-to/article_a1cad7a2-1d17-5ac5-b104-373c4c2eac62.html"},
        {label:"NCGA — Poppy Hills Golf Course rates", url:"https://poppyhillsgolf.ncga.org/rates"}
      ]
    },
    "bandon dunes": {
      name: "Bandon Dunes", dest: "Bandon, OR", photo: "m_bandon",
      region: "Oregon South Coast",
      tagline: "America's walking-only golf pilgrimage — five Top 100 courses on the dunes above the Pacific",
      coverage: "The Bandon Dunes Golf Resort grounds (The Lodge, Grove, Chrome Lake, Sheep Ranch) plus the small town of Bandon, about 4 miles south.",
      stats: [
        {v:"5", l:"18-hole Top 100 Public courses on property"}, {v:"1999", l:"Bandon Dunes (the original course) opens"},
        {v:"7", l:"Courses open to the public, incl. two par-3 short courses"}, {v:"Walking-only", l:"No motorized carts on the main courses"},
        {v:"~30 min", l:"North Bend (OTH) airport to the resort"}, {v:"#2", l:"Pacific Dunes, Golf Digest's America's 100 Greatest Public Courses"}
      ],
      highlights: [
        "Five architect-driven 18-hole courses on the dunes: Bandon Dunes (David McLay Kidd, 1999), Pacific Dunes (Tom Doak, 2001), Bandon Trails (Bill Coore & Ben Crenshaw, 2005), Old Macdonald (Tom Doak & Jim Urbina, 2010) and Sheep Ranch (Coore & Crenshaw, 2020).",
        "Two par-3 short courses — Bandon Preserve (13 holes, Coore & Crenshaw, 2012) and Shorty's (19 holes, Whitman/Axland/Cutten, 2024) — plus the free, roughly 100,000-sq-ft Punchbowl putting course next to Pacific Dunes' first tee.",
        "Walking is the standard across the main courses; caddies are optional but central to the culture, booked directly through the resort (about $100+ per bag per round, plus gratuity).",
        "No real off-course nightlife scene here — this is a golf pilgrimage. The resort's own clubhouses, pubs and fire pits are basically the whole evening scene."
      ],
      marketNote: "This isn't a buddy-trip value market. Green fees, caddie costs and lodging run well above the typical US golf-trip average, and the whole draw is the golf itself and the remoteness — there's no secondary bar district or non-golf itinerary to speak of. Official visitor/spending figures weren't published in a readable form for Bandon, so they're left out.",
      zones: [
        {key:"resort", name:"The Resort", towns:"Bandon Dunes Golf Resort grounds — The Lodge, Grove, Chrome Lake, Sheep Ranch", vibe:"Golf pilgrimage",
          text:"Golf, lodging and dining all happen inside the resort gates. Courses, clubhouses and lodges connect by resort shuttle and walking paths."},
        {key:"town", name:"Town of Bandon", towns:"Old Town Bandon, Beach Loop Drive", vibe:"Low-key coastal town",
          text:"A small fishing town about 4 miles south of the resort with a handful of real restaurants and a lower-cost hotel option outside the resort's own rates."}
      ],
      crowd: [
        "Groups come specifically to walk the dunes and play through the five 18-hole courses in 3-4 days — closer to a golf pilgrimage than a typical buddies trip built around bars and nightlife.",
        "Expect a serious, often older golfer crowd and caddies who double as local experts; the first tee and the 19th hole are where most socializing happens."
      ],
      airports: [
        {code:"OTH", name:"Southwest Oregon Regional Airport (North Bend)", drive:"~30 min", primary:true,
          text:"The close airport, with limited regional connecting service historically via SkyWest/United Express to/from Portland and San Francisco. Check current routes before booking — small-market service changes often."},
        {code:"EUG", name:"Eugene Airport", drive:"~2.5 hrs",
          text:"A larger airport with more frequent flights and rental-car options than North Bend, traded for a longer drive down to the coast."},
        {code:"PDX", name:"Portland International", drive:"~4-5 hrs", text:"The most-served airport in the state. Worth it mainly for a direct flight in, since it's the longest drive of the three."}
      ],
      driveNote: "There's no public transit to the resort — rent a car or book a private shuttle/charter from whichever airport you fly into. The drive down the coast on US-101 is scenic but long.",
      seasons: [
        {name:"Summer", months:"Jun – Sep", demand:"Highest", pricing:"Premium", text:"The driest, sunniest stretch on the Oregon coast and peak demand — book many months ahead."},
        {name:"Fall", months:"Oct – Nov", demand:"High", pricing:"Premium to good value", text:"Still good weather windows with noticeably fewer crowds than summer."},
        {name:"Spring", months:"Mar – May", demand:"Building", pricing:"Moderate", text:"Weather is variable this time of year, firming up heading into summer."},
        {name:"Winter", months:"Dec – Feb", demand:"Lowest", pricing:"Best value", text:"Rain is common and some days are unplayable, but the courses stay open year-round and rates drop."}
      ],
      sources: [
        {label:"Bandon Dunes Golf Resort — Our Courses", url:"https://bandondunesgolf.com/golf/golf-courses"},
        {label:"Bandon Dunes Golf Resort — Lodging", url:"https://www.bandondunesgolf.com/lodging/"},
        {label:"Bandon Dunes Golf Resort — Restaurants", url:"https://www.bandondunesgolf.com/dining/restaurants/"},
        {label:"GOLF.com — Every course at Bandon Dunes, explained", url:"https://golf.com/travel/every-course-bandon-dunes-explained/"},
        {label:"First Call Golf — Bandon Dunes opens Shorty's (2024)", url:"https://www.firstcallgolf.com/design-notes/feature/2024-05-11/bandon-dunes-opens-shortys-a-whitman-axland-cutten-design"},
        {label:"GOLF.com — Bandon Dunes: what you need to know for your trip", url:"https://golf.com/news/bandon-dunes-what-you-need-to-know-for-your-trip/"},
        {label:"Golf Monthly — How can I play Bandon Dunes?", url:"https://www.golfmonthly.com/travel/usa/how-can-i-play-bandon-dunes"}
      ]
    },
    "palm springs": {
      name: "Palm Springs", dest: "Palm Springs / Coachella Valley, CA", photo: "m_psp",
      region: "Coachella Valley, California",
      tagline: "The desert's golf capital — 100+ courses from Palm Springs to La Quinta, plus a buzzing downtown scene",
      coverage: "Palm Springs and Cathedral City down through Rancho Mirage, Palm Desert, Indian Wells, La Quinta and Indio along the Highway 111 corridor.",
      stats: [
        {v:"100+", l:"Golf courses across the Coachella Valley"}, {v:"9", l:"Courses at PGA WEST alone"},
        {v:"67th", l:"Year of The American Express (formerly the Bob Hope Classic) in 2026"}, {v:"1986", l:"Pete Dye's Stadium Course at PGA WEST opens"},
        {v:"9", l:"Airlines flying nonstop into Palm Springs (PSP)"}, {v:"109°F", l:"Average July high — most golfers book Oct–May instead"}
      ],
      highlights: [
        "PGA WEST in La Quinta carries 9 courses from Pete Dye, Jack Nicklaus, Greg Norman, Tom Weiskopf and Arnold Palmer, headlined by the Stadium Course's par-3 17th, \"Alcatraz,\" one of the most photographed holes in golf.",
        "The American Express (PGA Tour, formerly the Bob Hope Classic) rotates across PGA WEST's Stadium and Nicklaus Tournament courses plus historic La Quinta Country Club every January, with free concerts on the driving range.",
        "Resort golf runs the length of Highway 111: Indian Wells Golf Resort, Desert Willow in Palm Desert, and courses at the Westin Mission Hills, Omni Rancho Las Palmas and JW Marriott Desert Springs.",
        "Downtown Palm Springs itself is a compact, walkable restaurant and nightlife scene, distinct from the quieter golf-resort corridor 25-30 minutes east in La Quinta, Indian Wells and Palm Desert."
      ],
      marketNote: "Pricing swings harder here than almost any U.S. golf market: snowbird season (roughly Nov–Apr) brings the crowds and the highest green fees, while summer highs near 109°F push many resort courses to steep twilight discounts. Don't mix up the events: the PGA Tour's American Express plays golf at PGA WEST and La Quinta Country Club each January, while the BNP Paribas Open at the Indian Wells Tennis Garden in March is tennis, not golf.",
      zones: [
        {key:"springs", name:"Palm Springs proper", towns:"Downtown Palm Springs, Cathedral City", vibe:"Lively",
          text:"The valley's nightlife and dining hub, with a walkable downtown strip, rooftop bars and mid-century tiki lounges. Home to Indian Canyons Golf Resort and Escena Golf Club, both minutes from downtown and the airport."},
        {key:"corridor", name:"La Quinta, Indian Wells & Palm Desert golf corridor", towns:"Rancho Mirage, Palm Desert, Indian Wells, La Quinta", vibe:"Premium",
          text:"The valley's golf center, built around PGA WEST, Indian Wells Golf Resort, Desert Willow and destination resorts (La Quinta Resort & Club, JW Marriott Desert Springs, Westin Mission Hills, Omni Rancho Las Palmas). Quieter at night, with El Paseo in Palm Desert for upscale shopping and dinner."},
        {key:"indio", name:"Indio & east valley", towns:"Indio, Thermal", vibe:"Value",
          text:"Lower-cost public courses like The Golf Club at Terra Lago and Heritage Palms, plus Fantasy Springs Resort Casino. Also home to the Coachella and Stagecoach festival grounds each spring, which can affect lodging rates."}
      ],
      crowd: [
        "Golf buddy trips, couples' getaways and bachelor groups come for warm winter golf, resort pools and Palm Springs' nightlife all in one trip.",
        "Snowbirds and retirees fill the golf-resort corridor November through April; summer becomes a value season for golfers who can handle triple-digit heat and play early."
      ],
      airports: [
        {code:"PSP", name:"Palm Springs International Airport", drive:"In town, minutes from downtown", primary:true,
          text:"The valley's own airport. Nonstop service on Alaska, American, Delta, Southwest, United, Air Canada, WestJet, Allegiant and Sun Country from cities including LA, SF, Seattle, Denver, Dallas, Chicago, Atlanta and New York; several routes are seasonal."}
      ],
      driveNote: "PGA WEST and the La Quinta/Indian Wells/Palm Desert golf corridor sit roughly 25–30 minutes east of the airport via Highway 111. Rent a car — the valley stretches over 20 miles end to end.",
      seasons: [
        {name:"Winter (snowbird peak)", months:"Dec – Mar", demand:"Highest", pricing:"Premium", text:"The most comfortable stretch, with highs in the 70s-80s. The busiest and most expensive season for tee times and hotels; The American Express runs in January."},
        {name:"Spring", months:"Apr – May", demand:"High", pricing:"Good value after April", text:"Still warm and pleasant early on; rates start easing as temperatures climb toward summer."},
        {name:"Fall", months:"Oct – Nov", demand:"Moderate", pricing:"Good value", text:"Course conditions rebound after summer overseed and temperatures cool into the 80s-90s — an underrated shoulder-season window."},
        {name:"Summer", months:"Jun – Sep", demand:"Lowest", pricing:"Steep discounts", text:"Highs regularly top 105°F and average 109°F in July. Many courses open at dawn with cart-path-only or twilight rates; some resort courses close briefly for maintenance."}
      ],
      sources: [
        {label:"PGA WEST — Our History", url:"https://www.pgawest.com/about-us/our-history"},
        {label:"Visit Greater Palm Springs — 2026 American Express Golf Preview", url:"https://www.visitgreaterpalmsprings.com/blog/post/american-express-golf-preview/amp"},
        {label:"PGA Tour — The American Express (2026 overview)", url:"https://www.pgatour.com/tournaments/2026/the-american-express/R2026002/overview"},
        {label:"GolfPass — A city-by-city golf guide to Palm Springs and the Coachella Valley", url:"https://www.golfpass.com/travel-advisor/articles/a-city-by-city-golf-guide-to-palm-springs-california-and-the-entire-coachella-valley"},
        {label:"Visit Palm Springs — Palm Springs Weather", url:"https://visitpalmsprings.com/palm-springs-weather/"},
        {label:"Palm Springs International Airport (PSP) — route map", url:"https://flypsp.com/?p=48"},
        {label:"Lonely Planet — Where to eat and drink in Palm Springs", url:"https://www.lonelyplanet.com/articles/where-to-eat-and-drink-in-palm-springs"}
      ]
    },
    "las vegas": {
      name: "Las Vegas", dest: "Las Vegas, NV", photo: "m_lv",
      region: "Southern Nevada / Mojave Desert",
      tagline: "Golf by day, the Strip by night — big-name desert courses next to the biggest nightlife in America",
      coverage: "The Las Vegas Strip for lodging, dining and nightlife, plus a golf corridor spread around it: Summerlin/northwest (TPC Las Vegas, Bear's Best, Angel Park, Las Vegas Paiute), Henderson/Lake Las Vegas (Rio Secco, Cascata, Reflection Bay, Chimera) and North Las Vegas (Shadow Creek).",
      stats: [
        {v:"58.4M", l:"Passengers through Harry Reid Airport in 2024 (all-time record)"}, {v:"41.7M", l:"Visitors to Las Vegas in 2024"},
        {v:"50+", l:"Golf courses across the Las Vegas valley"}, {v:"$1,000+", l:"Reported green fee at Shadow Creek"},
        {v:"1989", l:"Shadow Creek opens, resetting what a desert course could be"}, {v:"Oct–Apr", l:"Prime golf season; summer brings extreme heat"}
      ],
      highlights: [
        "Shadow Creek (Tom Fazio, 1989) is one of the most exclusive, expensive courses in America — historically bookable only by guests of MGM Resorts hotels, with reported green fees around $1,000, dense forest planted from scratch in the desert, and hosting duties for The Match and the Michael Jordan Celebrity Invitational.",
        "Wynn Golf Club sits right on the Strip behind Wynn Las Vegas — Tom Fazio's original 2005 design, redone with his son Logan and reopened in 2019 — and has hosted a nationally televised edition of The Match.",
        "TPC Las Vegas (Bobby Weed/Raymond Floyd), Bear's Best (18 holes handpicked from Jack Nicklaus's own designs), Cascata (Rees Jones, built into a mountainside around a 418-foot waterfall) and Rio Secco (Rees Jones; home of Butch Harmon's golf school) anchor the rest of the lineup.",
        "Royal Links recreates holes from British Open venues — the Road Hole, the Postage Stamp, the Swilcan Bridge — for a novelty round that's a staple of group trips."
      ],
      marketNote: "This is the classic buddy-trip format: stay and play at night on the Strip, drive 20–40 minutes out to the golf corridor during the day. Summers are brutally hot (well over 100°F), so most golf-focused trips target October–April; course conditions also dip in September during overseeding.",
      zones: [
        {key:"strip", name:"The Strip", towns:"Las Vegas Blvd, Downtown", vibe:"Nightlife & lodging",
          text:"Almost every group books its hotel here for the casinos, shows, sportsbooks and restaurants. Wynn Golf Club is the one course actually on Strip property; everything else is a drive."},
        {key:"northwest", name:"Summerlin / northwest corridor", towns:"Summerlin, Las Vegas Paiute reservation", vibe:"Resort golf",
          text:"TPC Las Vegas, Bear's Best, Angel Park and the three Las Vegas Paiute courses sit 20–30 minutes from the Strip, with Red Rock Canyon as a backdrop."},
        {key:"henderson", name:"Henderson / Lake Las Vegas", towns:"Henderson, Lake Las Vegas, Boulder City", vibe:"Premium & scenic",
          text:"Rio Secco, Cascata, Reflection Bay and Chimera are 25–40 minutes southeast of the Strip; Cascata climbs into the mountains above Boulder City with big elevation change."},
        {key:"northlv", name:"North Las Vegas", towns:"North Las Vegas", vibe:"Ultra-premium",
          text:"Home to Shadow Creek, the valley's most exclusive round — access runs through MGM Resorts hotel stays, not public tee sheets."}
      ],
      crowd: [
        "Bachelor parties and large buddy groups are extremely common — golf by day, Strip nightlife (shows, sportsbooks, clubs, steakhouses) by night is the default itinerary.",
        "Big-ticket, bucket-list rounds (Shadow Creek, Wynn) mix with everyday-priced public courses, so groups can splurge on one round and save on others."
      ],
      airports: [
        {code:"LAS", name:"Harry Reid International Airport", drive:"5–15 min to the Strip", primary:true,
          text:"Right next to the Strip — one of the most convenient major airports to any U.S. golf destination. Set an all-time passenger record (58.4 million) in 2024."}
      ],
      driveNote: "No course is actually walkable from the Strip except Wynn. Rent a car or book transportation for the 20–40 minute drive to the Summerlin or Henderson golf corridors.",
      seasons: [
        {name:"Spring", months:"Mar – May", demand:"Highest", pricing:"Premium", text:"The busiest, priciest stretch; book tee times and hotels well ahead."},
        {name:"Fall", months:"Sep – Nov", demand:"High", pricing:"Premium into Oct/Nov", text:"September courses can be rough during overseeding; October–November weather and conditions are excellent."},
        {name:"Winter", months:"Dec – Feb", demand:"Lower", pricing:"Good value", text:"Mild and sunny most days, with cool mornings and occasional wind; green fees often dip from peak-season rates."},
        {name:"Summer", months:"Jun – Aug", demand:"Lowest for golf", pricing:"Best value", text:"Extreme desert heat, often well past 100°F — many golfers play early-morning or twilight, or skip golf and lean on the Strip itself."}
      ],
      sources: [
        {label:"GOLF.com — Las Vegas golf courses: where to play", url:"https://golf.com/travel/las-vegas-golf-courses-where-to-play/"},
        {label:"GolfPass — Top 10 golf courses in Las Vegas", url:"https://www.golfpass.com/travel-advisor/articles/the-best-of-las-vegas-golf-bet-the-house-on-these-top-10-courses"},
        {label:"GolfPass — Wynn Golf Club's future and the Las Vegas Strip", url:"https://www.golfpass.com/travel-advisor/articles/wynn-golf-clubs-future-remains-uncertain-but-the-path-to-redevelopment-has-always-been-clear-on-the-las-vegas-strip"},
        {label:"GOLF.com — Wynn Las Vegas golf rate reopening", url:"https://golf.com/travel/wynn-las-vegas-golf-rate-550/"},
        {label:"Harry Reid International Airport — 2024 passenger record press release", url:"https://news.harryreidairport.com/?p=4403"},
        {label:"Yogonet/LVCVA — Las Vegas visitation reaches 41.7 million in 2024", url:"https://www.yogonet.com/international/news/2025/04/10/101105-las-vegas-tourism-bounces-back-but-growth-slows-amid-calls-for-more-ambitious-strategy"},
        {label:"GolfPass — Attention golfers: Las Vegas fine dining guide", url:"https://www.golfpass.com/travel-advisor/articles/attention-golfers-las-vegas-provides-plenty-of-food-for-thought-at-its-fine-restaurants"}
      ]
    },
    "kiawah island": {
      name: "Kiawah Island", dest: "Kiawah Island, SC", photo: "m_kiawah",
      region: "South Carolina Lowcountry",
      tagline: "Bucket-list golf on the Atlantic — home of the Ocean Course, with historic Charleston 25-30 minutes away",
      coverage: "Kiawah Island (Kiawah Island Golf Resort and the private Kiawah Island Club), plus day/night trips into downtown Charleston.",
      stats: [
        {v:"155", l:"Ocean Course slope rating from the back tees"}, {v:"2", l:"PGA Championships hosted by the Ocean Course (2012, 2021)"},
        {v:"1991", l:"Ryder Cup — the \"War by the Shore\" — played here"}, {v:"7", l:"18-hole courses: 5 resort + 2 private Kiawah Island Club"},
        {v:"~32 mi", l:"Charleston Int'l Airport (CHS) to the resort, ~40-45 min"}, {v:"10 mi", l:"Uninterrupted Atlantic beach along the island"}
      ],
      highlights: [
        "Pete Dye's Ocean Course hosted the 1991 Ryder Cup (\"War by the Shore\"), the 2012 PGA Championship (won by Rory McIlroy) and the 2021 PGA Championship, where Phil Mickelson became golf's oldest major champion at 50.",
        "Four more resort courses — Turtle Point (Jack Nicklaus), Osprey Point (Tom Fazio), Cougar Point (Gary Player) and Oak Point (Clyde Johnston) — are open to every resort guest, at a fraction of the Ocean Course's price.",
        "The private Kiawah Island Club adds two more layouts, Cassique (Tom Watson's first solo design) and the Tom Fazio-designed River Course, both member- or member-guest-only.",
        "Historic downtown Charleston is a 25-30 minute drive, so most groups pair a quiet, resort-paced island stay with a night of King Street dining and bars."
      ],
      marketNote: "This is a premium, smaller-scale market than Myrtle Beach or Hilton Head: fewer courses, a much higher price ceiling (the Ocean Course is routinely named among the most expensive and physically demanding rounds in the US), and a quiet island vibe rather than a built-up strip. Current green-fee pricing changes year to year and wasn't pinned down for this guide, so specific dollar figures are left out.",
      zones: [
        {key:"resort", name:"Kiawah Island Golf Resort", towns:"East Beach & West Beach, Kiawah Island", vibe:"Bucket-list",
          text:"The Ocean Course plus four other resort-open courses (Turtle Point, Osprey Point, Cougar Point, Oak Point), anchored by The Sanctuary hotel and the resort's villa rentals."},
        {key:"club", name:"Kiawah Island Club (private)", towns:"Cassique & River Course neighborhoods", vibe:"Members & member-guests",
          text:"Cassique and the River Course are part of the private Kiawah Island Club — access generally requires a member host or a qualifying club-affiliated villa rental, so confirm access before planning a round here."},
        {key:"charleston", name:"Downtown Charleston", towns:"King Street, French Quarter, the Battery", vibe:"Lively",
          text:"25-30 minutes from the island, with the restaurant scene and nightlife the resort itself doesn't have. Many groups do dinner in town, or an extra night, between golf days."}
      ],
      crowd: [
        "Serious golfers and bucket-list groups come specifically to play the Ocean Course, usually building a quieter 3-4 night resort stay around that one round.",
        "Couples, families and multi-generational groups use the villas and the four other resort courses, with beach, pools and biking for non-golfers, and Charleston within easy reach for a change of pace."
      ],
      airports: [
        {code:"CHS", name:"Charleston International Airport", drive:"~32 mi / 40-45 min", primary:true,
          text:"The main airport, with nonstops from most major East Coast and Midwest hubs. The resort offers custom airport transportation; renting a car is still the easiest way to reach the island and move between courses and Charleston."},
        {code:"KJZI", name:"Charleston Executive Airport", drive:"Closer to the island, general aviation",
          text:"A smaller regional/GA field south of downtown Charleston, used mainly for private aviation."}
      ],
      driveNote: "There's no highway straight to the island; it's a surface-road drive from CHS or downtown Charleston. Rent a car for the airport transfer, for reaching Charleston, and for hopping between the resort's courses.",
      seasons: [
        {name:"Spring", months:"Mar – May", demand:"Highest", pricing:"Premium", text:"The best-weather, highest-demand stretch; book well ahead, especially around the PGA Championship's spring calendar slot in other years."},
        {name:"Fall", months:"Sep – Nov", demand:"High", pricing:"Premium", text:"Warm days, lower humidity and fewer afternoon storms than summer — widely considered the other prime window."},
        {name:"Winter", months:"Dec – Feb", demand:"Lower", pricing:"Best value", text:"Golf is year-round. Expect some cold, windy days on the exposed Ocean Course, but also plenty of mild, playable ones."},
        {name:"Summer", months:"Jun – Aug", demand:"Lower", pricing:"Value can be found", text:"Hot, humid and prone to afternoon thunderstorms. Early tee times and off-peak rates are the trade-off for the heat."}
      ],
      sources: [
        {label:"Kiawah Island Golf Resort — Golf", url:"https://kiawahresort.com/golf/"},
        {label:"Wikipedia — Kiawah Island Golf Resort", url:"https://en.wikipedia.org/wiki/Kiawah_Island_Golf_Resort"},
        {label:"GOLF.com — Kiawah Island Golf Resort's other four courses", url:"https://golf.com/travel/kiawah-island-golf-resort-other-4-courses/"},
        {label:"GOLF.com — 155: explaining the Ocean Course's fearsome slope rating", url:"https://golf.com/news/tournaments/155-explaining-the-ocean-courses-fearsome-slope-rating/"},
        {label:"PGA Tour — Phil Mickelson wins PGA Championship at Kiawah Island, oldest-ever major winner", url:"https://www.pgatour.com/article/news/latest/2021/05/23/phil-mickelson-wins-pga-championship-kiawah-island-oldest-ever-major-winner"},
        {label:"Kiawah Island Golf Resort — Meetings FAQs (airport distance)", url:"https://kiawahresort.com/meetings/frequently-asked-questions/"},
        {label:"Kiawah Island — A Foodie's Guide to Kiawah Island", url:"https://www.kiawahisland.com/lifestyle/foodies-guide-to-kiawah-island/"}
      ]
    },
    "sea island": {
      name: "Sea Island", dest: "Sea Island, GA", photo: "m_sea_island",
      region: "Georgia's Golden Isles",
      tagline: "Quiet, old-money resort golf on the Georgia coast — home of the PGA Tour's RSM Classic",
      coverage: "Sea Island (The Cloister, The Lodge, Seaside/Plantation/Retreat courses) plus connected St. Simons Island for casual lodging and dining, and Jekyll Island a short drive south for value day-trip golf.",
      stats: [
        {v:"3", l:"Resort courses on Sea Island (Seaside, Plantation, Retreat)"}, {v:"1929", l:"Seaside Course opens as a Scottish-style links"},
        {v:"RSM Classic", l:"PGA Tour event hosted by Davis Love III every November"}, {v:"54", l:"Holes of golf on nearby Jekyll Island (3 courses)"},
        {v:"~20 min", l:"Brunswick Golden Isles Airport (BQK) to Sea Island"}, {v:"Forbes 5-Star", l:"Rating for The Cloister"}
      ],
      highlights: [
        "Seaside (Colt & Alison, 1929; Tom Fazio redesign, 1999) and Plantation (Walter Travis, 1928; Dick Wilson back nine, 1960; Rees Jones, 1998; Davis Love III/Mark Love/Scot Sherman reimagining, 2019) host the PGA Tour's RSM Classic each November, hosted by Davis Love III.",
        "The Cloister (Forbes Five-Star) and the smaller, golf-focused Lodge at Sea Island anchor a resort built around golf, spa and beach, not nightlife.",
        "St. Simons Island next door has more casual, lower-cost lodging and a walkable dinner scene around Pier Village, plus The Club at Sea Palms, the island's one fully public course.",
        "Jekyll Island, about 20-25 minutes south, adds 54 holes across three historic courses — including the Walter Travis-designed Great Dunes — at a noticeably lower price point."
      ],
      marketNote: "This is a refined, laid-back golf market built for couples, families and small groups who want a great round followed by a quiet dinner, not a bar crawl — closer in spirit to a classic Southern golf resort than to a bachelor-party destination. Official visitor and golf-round figures weren't published in a readable form, so they're left out for now.",
      zones: [
        {key:"sea-island", name:"Sea Island", towns:"The Cloister, The Lodge at Sea Island", vibe:"Premium",
          text:"Home of the Seaside, Plantation and Retreat courses and the private, gated Cloister and Lodge. Golf, spa and the Beach Club — the quietest, most upscale corner of the trip."},
        {key:"st-simons", name:"St. Simons Island", towns:"Pier Village, Frederica Road", vibe:"Relaxed",
          text:"Connected to Sea Island by a short causeway. More affordable lodging (including the King and Prince resort and Sea Palms) and the island's main cluster of casual restaurants and bars around Pier Village."},
        {key:"jekyll", name:"Jekyll Island", towns:"Jekyll Island Club Historic District", vibe:"Value",
          text:"A short drive south on the Jekyll Island Causeway. Three historic, lower-cost courses (Great Dunes, Pine Lakes, Indian Mound) make it a good value day trip or budget-friendly alternative."}
      ],
      crowd: [
        "Couples and families playing one of the game's classic old-school resort setups, with a spa, beach club and a relaxed dinner after — not a group looking for nightlife.",
        "Small buddy trips and multi-generational groups often mix a round or two at Sea Island with a lower-cost day at Jekyll Island or casual dining on St. Simons."
      ],
      airports: [
        {code:"BQK", name:"Brunswick Golden Isles Airport", drive:"~20 min", primary:true,
          text:"The closest airport, with Delta Connection regional-jet service to Atlanta (ATL). Smallest and most convenient option if your routing works."},
        {code:"JAX", name:"Jacksonville International Airport", drive:"~1 hr via I-95",
          text:"A larger airport across the Florida line with more nonstop options; most visitors who can't connect through BQK fly here and rent a car."}
      ],
      driveNote: "Sea Island and St. Simons Island sit just off I-95 via the Golden Isles Parkway and the Torras Causeway. Renting a car is the easiest way to move between the islands, courses and dinner.",
      seasons: [
        {name:"Fall", months:"Sep – Nov", demand:"High (RSM Classic in November)", pricing:"Premium around the tournament", text:"The best stretch of weather on the Georgia coast, and tournament week brings PGA Tour energy to the resort."},
        {name:"Spring", months:"Mar – May", demand:"High", pricing:"Premium", text:"Mild, green and popular for golf before the summer humidity sets in."},
        {name:"Winter", months:"Dec – Feb", demand:"Lower", pricing:"Good value", text:"Golf is playable year-round with occasional cool, windy days; a quieter, better-value time to visit."},
        {name:"Summer", months:"Jun – Aug", demand:"", pricing:"Value can be found", text:"Hot, humid and prone to afternoon thunderstorms — mornings are the move."}
      ],
      sources: [
        {label:"Sea Island — Seaside Course", url:"https://www.seaisland.com/golf/seaside-course"},
        {label:"Sea Island — Plantation Course", url:"https://seaisland.com/golf/plantation-course"},
        {label:"GOLF.com — 3 things to know about Sea Island Resort, home of the RSM Classic", url:"https://golf.com/news/tournaments/3-things-to-know-about-sea-island-resort-georgia-home-of-rsm-classic/"},
        {label:"LINKS Magazine — Davis Love III redesigns the Plantation Course at Sea Island", url:"https://linksmagazine.com/dliii-redesigns-plantation-course-at-sea-island"},
        {label:"Golden Isles — Getting Here by Air", url:"https://www.goldenisles.com/getting-here-by-air"},
        {label:"Golden Isles — Top St. Simons Island Restaurants", url:"https://www.goldenisles.com/blog/post/top-st-simons-island-restaurants"},
        {label:"Jekyll Island Golf Club — Indian Mound Course", url:"https://www.jekyllisland.com/activities/golf/courses/indian-mound-course/"}
      ]
    },
    "reynolds lake oconee": {
      name: "Reynolds Lake Oconee", dest: "Reynolds Lake Oconee, GA", photo: "m_reynolds",
      region: "Georgia Lake Country",
      tagline: "Seven courses, 126 holes and one Ritz-Carlton wrapped around Lake Oconee",
      coverage: "The Reynolds Lake Oconee community in Greensboro, GA, on Lake Oconee: the Ritz-Carlton resort plus the National, Oconee, Great Waters, Preserve and Landing golf neighborhoods.",
      stats: [
        {v:"7", l:"Golf courses (8th, Fenmoor, under development)"}, {v:"126", l:"Holes of golf on property"},
        {v:"5", l:"Courses open to resort/cottage guests"}, {v:"~12%", l:"Of tee times open to short-term guests (members play the rest)"},
        {v:"~75-90 min", l:"Drive from Atlanta (ATL) via I-20"}, {v:"1982", l:"Reynolds club and community founded"}
      ],
      highlights: [
        "Great Waters by Jack Nicklaus (1992, renovated 2019) is the flagship, with a back nine that plays along Lake Oconee and routinely lands on Golfweek's and GOLF's best-courses-you-can-play lists.",
        "The Oconee (Rees Jones), The National (Tom Fazio) and The Preserve/The Landing (Bob Cupp) round out the resort-accessible lineup; Creek Club (Jim Engh) and the new Richland (Tom Fazio, 2024) are members-only.",
        "The Ritz-Carlton Reynolds, Lake Oconee anchors the resort side, with 11 restaurants and marinas across the community and a lake-and-woods setting built for relaxing, not bar-hopping.",
        "About an hour from Augusta National, so the week of the Masters is a high-demand, high-price stretch for the whole property."
      ],
      marketNote: "A corporate-retreat, couples and family lake destination rather than a bachelor-party market: resort-guest tee times are limited (members play the large majority of rounds), so book stay-and-play access well ahead and confirm which courses are included before you go. Golf course lineups at member clubs change over time, so always reconfirm current course names/status when booking.",
      zones: [
        {key:"ritz", name:"Ritz-Carlton & the Lake Club", towns:"Ritz-Carlton Reynolds, Lake Club", vibe:"Premium",
          text:"The 251-room Ritz-Carlton Reynolds, Lake Oconee is the main hotel base, with direct stay-and-play access arranged through the resort and its own restaurants, spa and marina."},
        {key:"national", name:"The National Village", towns:"National Club Cottages", vibe:"Golf-focused",
          text:"Newer cottage-style lodging built around The National clubhouse, sold as golf-stay packages with rounds across The Landing, The National, The Oconee, The Preserve and Great Waters."},
        {key:"lakehome", name:"Lake-house rentals", towns:"Great Waters, Oconee, Preserve neighborhoods", vibe:"Value/groups",
          text:"Privately owned cottages and lake houses throughout the community are rented short-term through sites like Vrbo/Expedia, often cheaper per-person for a golf buddy group than the hotel."}
      ],
      crowd: [
        "Corporate retreats, golf-trip groups with spouses along, and multi-generational families come for the lake, the golf and the resort amenities rather than nightlife.",
        "Quieter and more upscale than a classic buddies-trip market: plan on dinner, the marina, the spa and the lake rather than bars."
      ],
      airports: [
        {code:"ATL", name:"Hartsfield-Jackson Atlanta International", drive:"~75-90 min", primary:true,
          text:"The realistic flying option for almost everyone. Reynolds itself cites roughly an hour to 90 minutes via I-20 east, straight down to Greensboro."}
      ],
      driveNote: "There's no commercial airport closer than Atlanta; most groups fly into ATL and rent a car for the drive down I-20. The resort is also about an hour's drive from Augusta National.",
      seasons: [
        {name:"Spring / Masters week", months:"Mar – Apr", demand:"Highest (Masters week in April)", pricing:"Premium, book far ahead", text:"Dogwoods and azaleas peak alongside the best weather window; the week of the Masters (an hour away) sells out resort lodging well in advance."},
        {name:"Fall", months:"Sep – Nov", demand:"High", pricing:"Premium", text:"Cooler, drier days and fall color around the lake make this the other prime stretch."},
        {name:"Summer", months:"Jun – Aug", demand:"Moderate", pricing:"Standard", text:"Hot and humid Georgia summer; lake activities and early/late tee times help."},
        {name:"Winter", months:"Dec – Feb", demand:"Lower", pricing:"Best value", text:"Golf is playable most days; cooler but generally mild, with the occasional cold snap."}
      ],
      sources: [
        {label:"Reynolds Lake Oconee — Golf", url:"https://www.reynoldslakeoconee.com/golf"},
        {label:"Reynolds Lake Oconee — Five highly ranked public courses, but which is best?", url:"https://www.reynoldslakeoconee.com/blog/reynolds-lake-oconee-offers-golf-for-days-with-five-highly-ranked-public-courses-in-georgia-but-which-is-best"},
        {label:"PGA.com — 126 Holes of Heaven: Reynolds Lake Oconee", url:"https://www.pga.com/story/126-holes-of-heaven-why-reynolds-lake-oconee-is-a-must-play-golf-destination"},
        {label:"Rees Jones Inc. — Reynolds Lake Oconee, Oconee Course", url:"https://reesjonesinc.com/courses/reynolds-lake-oconee-oconee-course/"},
        {label:"GolfPass — Richland opens at Reynolds Lake Oconee (Nov. 2024)", url:"https://www.golfpass.com/travel-advisor/articles/reynolds-lake-oconee-new-golf-course-news-notes-november-2024"},
        {label:"Reynolds Lake Oconee — Introducing the eighth course, Fenmoor Golf Club", url:"https://www.reynoldslakeoconee.com/blog/introducing-reynolds-eighth-golf-course-fenmoor-golf-club"},
        {label:"The Ritz-Carlton Reynolds, Lake Oconee — Dining", url:"https://www.ritzcarlton.com/en/hotels/georgia/reynolds/dining"},
        {label:"Reynolds Lake Oconee — Masters Week 2026", url:"https://www.reynoldslakeoconee.com/masters-week-2026"}
      ]
    },
    "san diego": {
      name: "San Diego", dest: "San Diego, CA", photo: "m_sd",
      region: "Southern California",
      tagline: "Torrey Pines and the Pacific — a muni major-championship course plus a full North County resort corridor",
      coverage: "Downtown/La Jolla, the North County resort belt (Carlsbad, Poway, Encinitas, Rancho Santa Fe), and Coronado Island across the bay.",
      stats: [
        {v:"70+", l:"Golf courses in San Diego County"}, {v:"1957", l:"Torrey Pines South Course opens"},
        {v:"2008 & 2021", l:"U.S. Opens hosted at Torrey Pines South"}, {v:"7,765", l:"Yards, Torrey Pines South (championship tees)"},
        {v:"Every Jan", l:"Farmers Insurance Open at Torrey Pines"}, {v:"~15 min", l:"SAN airport to downtown Gaslamp"}
      ],
      highlights: [
        "Torrey Pines South Course is a city-owned municipal track that hosts the PGA Tour's Farmers Insurance Open every January and has staged two U.S. Opens — 2008 (Tiger Woods' playoff win over Rocco Mediate) and 2021 (Jon Rahm).",
        "A deep North County resort corridor — Omni La Costa, Park Hyatt Aviara, Maderas, The Grand Golf Club — puts championship-caliber golf within 30–40 minutes of each other around Carlsbad, Poway and Rancho Santa Fe.",
        "Barona Creek, built on Barona Band of Mission Indians tribal land in Lakeside, pairs a Top-100-caliber public course with a casino resort.",
        "Coronado Golf Course is an oceanview municipal round with closing holes along San Diego Bay and views of the Coronado Bridge, a short ferry or bridge drive from downtown.",
        "Mild year-round climate means golf is realistic in any month, with the coolest/wettest stretch in winter and the most consistent sun July–October."
      ],
      marketNote: "San Diego mixes a big-city downtown (Gaslamp Quarter nightlife, walkable to the airport) with a spread-out North County golf belt that requires a rental car. Torrey Pines' muni tee sheet is famously hard to book for visitors without a resident or Lodge-at-Torrey-Pines rate, so plan ahead.",
      zones: [
        {key:"downtown", name:"Downtown & La Jolla", towns:"Gaslamp Quarter, East Village, La Jolla", vibe:"Lively",
          text:"Gaslamp Quarter is the city's nightlife core — restaurants, rooftop bars and live music within walking distance of hotels, a few minutes from the airport. La Jolla, 15–20 minutes north, is quieter and upscale, with Torrey Pines and ocean-view dining nearby."},
        {key:"north", name:"North County resort corridor", towns:"Carlsbad, Poway, Encinitas, Rancho Santa Fe", vibe:"Resort golf",
          text:"Omni La Costa, Park Hyatt Aviara, Maderas and The Grand Golf Club anchor this stretch, 30–45 minutes north of downtown via I-5 or I-15. Best for groups prioritizing course quality and resort amenities over nightlife."},
        {key:"coronado", name:"Coronado Island", towns:"Coronado, Hotel del Coronado area", vibe:"Quiet beach-resort",
          text:"Across the Coronado Bridge from downtown, with a classic oceanview municipal course, the historic Hotel del Coronado, and a relaxed, beach-town pace that's a change of scenery from the city."}
      ],
      crowd: [
        "Bucket-list groups come specifically to play Torrey Pines South, often pairing it with North County resort rounds and a night or two in the Gaslamp Quarter.",
        "Non-golfers and couples have plenty to do — La Jolla Cove, Coronado's beaches, Gaslamp dining and bars — making San Diego an easy sell for mixed groups."
      ],
      airports: [
        {code:"SAN", name:"San Diego International Airport", drive:"~10–15 min to downtown/Gaslamp", primary:true,
          text:"Unusually close-in airport, just a few miles from downtown and the Gaslamp Quarter. Extensive domestic service plus some international routes."}
      ],
      driveNote: "A rental car is worth it for any trip that includes North County (Carlsbad/Poway/Rancho Santa Fe) golf. Downtown, La Jolla and Coronado are all reachable without one, but courses are spread across the county.",
      seasons: [
        {name:"Winter (tournament season)", months:"Jan – Feb", demand:"Highest around the Farmers Insurance Open", pricing:"Premium at Torrey Pines in late Jan", text:"Mild by national standards, but the wettest months; Torrey Pines tee times spike around the Farmers Insurance Open."},
        {name:"Spring", months:"Mar – May", demand:"High", pricing:"Premium", text:"Warming, drier, consistently good golf weather."},
        {name:"Summer", months:"Jun – Aug", demand:"Highest overall", pricing:"Premium", text:"Peak tourist season; coastal 'June gloom' morning marine layer often clears by midday."},
        {name:"Fall", months:"Sep – Nov", demand:"High", pricing:"Good value relative to summer", text:"Many locals' favorite stretch — warm, sunny and less marine layer than summer."}
      ],
      sources: [
        {label:"City of San Diego — Torrey Pines Golf Course history", url:"https://sandiego.gov/park-and-recreation/golf/torreypines/about/history"},
        {label:"PGA Tour — Nine things about Torrey Pines South Course (2021 U.S. Open)", url:"https://www.pgatour.com/article/news/latest/2021/06/13/nine-things-about-torrey-pines-south-course-us-open"},
        {label:"GOLF.com — Omni La Costa: Tournament of Champions history and renovation", url:"https://golf.com/travel/omni-la-costa-tournament-champions-renovation-resort/"},
        {label:"GOLF.com — Coronado: an oceanfront stunner and one of the best values in golf", url:"https://golf.com/travel/coronado-oceanfront-stunner-games-best-values/"},
        {label:"Wikipedia — Park Hyatt Resort Aviara", url:"https://en.wikipedia.org/wiki/Park_Hyatt_Resort_Aviara"},
        {label:"GolfPass — The Grand Golf Club course profile", url:"https://www.golfpass.com/travel-advisor/courses/15559-the-grand-golf-club"},
        {label:"GolfPass — Barona Creek Golf Club: a casino keeper near San Diego", url:"https://www.golfpass.com/travel-advisor/galleries/barona-creek-golf-club-a-casino-keeper-near-san-diego"}
      ]
    },
    "austin": {
      name: "Austin", dest: "Austin, TX", photo: "m_austin",
      region: "Texas Hill Country",
      tagline: "Live Music Capital of the World meets Hill Country golf — resort courses west, BBQ and bars downtown",
      coverage: "Barton Creek and Lakeway west of downtown, the 6th Street/Rainey Street entertainment district downtown, and the standalone Hyatt Regency Lost Pines resort in Bastrop to the east.",
      stats: [
        {v:"4", l:"Championship courses at Barton Creek Resort"}, {v:"#1 & #2", l:"Ranked public courses in Texas (Fazio Canyons & Foothills, per Golf Magazine)"},
        {v:"~7,200", l:"Yards at Lost Pines Golf Club (Arthur Hills design, Bastrop)"}, {v:"1978", l:"Legends of Golf at Onion Creek Club helps spark the Senior PGA Tour"},
        {v:"1991", l:"City resolution names Austin the Live Music Capital of the World"}, {v:"~15–20 min", l:"AUS airport to downtown"}
      ],
      highlights: [
        "Omni Barton Creek Resort's four courses — Fazio Canyons, Fazio Foothills, Palmer Lakeside and a Coore & Crenshaw design — anchor the west-side Hill Country corridor, with golf access limited to resort guests.",
        "Hyatt Regency Lost Pines Resort & Spa sits on its own riverside property in Bastrop, roughly 30–40 minutes east of downtown, built around Arthur Hills' Lost Pines Golf Club.",
        "Onion Creek Club's 1978 Legends of Golf (Jimmy Demaret's only design, rebuilt by Coore & Crenshaw after a 2014 flood) is credited with helping launch the Senior PGA Tour.",
        "Several of the area's best-regarded courses — Spanish Oaks (Bobby Weed), University of Texas Golf Club, and Great Hills Country Club — are private, so public/resort access runs mainly through Barton Creek, Lost Pines, Falconhead and the city munis."
      ],
      marketNote: "Austin's golf splits in two directions from downtown — Barton Creek/Lakeway to the west, Lost Pines/Bastrop to the east — with the 6th Street and Rainey Street nightlife district in between. A rental car is close to mandatory. Official golf-tourism visitor or spending figures weren't published in a readable form, so they're left out for now.",
      zones: [
        {key:"west", name:"Barton Creek & Lakeway corridor", towns:"Barton Creek, Bee Cave, Lakeway, Spicewood", vibe:"Premium",
          text:"Home to Omni Barton Creek Resort's four courses, private Spanish Oaks, and the public Falconhead Golf Club, plus Lakeway Resort & Spa on Lake Travis. Hill Country terrain means dramatic elevation change between holes."},
        {key:"downtown", name:"6th Street & Rainey Street", towns:"Downtown, Rainey Street, East 6th", vibe:"Nightlife",
          text:"The heart of Austin's Live Music Capital reputation: historic 6th Street bars and venues like Stubb's, plus the converted-bungalow bars of Rainey Street a few blocks south. Walkable from downtown hotels; closest golf is south-side Onion Creek Club or the muni Lions Municipal."},
        {key:"east", name:"Lost Pines (Bastrop)", towns:"Bastrop, Lost Pines", vibe:"Resort",
          text:"A self-contained resort on the Colorado River about 30–40 minutes east of downtown, built around its own Arthur Hills golf course, spa, zipline and river activities — a good single base for a group that doesn't want to shuttle around the city."}
      ],
      crowd: [
        "Groups split between a golf-first west-side trip based at Barton Creek or Lakeway and a trip that pairs a round or two with Austin's live-music and BBQ scene downtown.",
        "Lost Pines suits a self-contained long-weekend trip; 6th Street and Rainey Street draw groups who want nightlife to matter as much as golf."
      ],
      airports: [
        {code:"AUS", name:"Austin-Bergstrom International", drive:"~15–20 min to downtown", primary:true,
          text:"The area's only commercial airport, with nonstops from most major U.S. hub cities. It's closest to downtown and the Onion Creek/south-side courses, roughly 30–40 minutes from both the Barton Creek/Lakeway corridor and Lost Pines."}
      ],
      driveNote: "Rent a car. Barton Creek/Lakeway, downtown, and Lost Pines are each 20–40 minutes apart, and no single shuttle network covers the whole trip.",
      seasons: [
        {name:"Spring", months:"Mar – May", demand:"High (SXSW in March)", pricing:"Premium", text:"Mild, green Hill Country scenery. March overlaps with SXSW downtown, which pushes up hotel rates and traffic."},
        {name:"Fall", months:"Sep – Nov", demand:"High (ACL Fest in Oct)", pricing:"Premium in October", text:"The best golf-weather window, with highs typically in the 70s–80s. Austin City Limits Festival (two weekends in early October) also raises downtown hotel demand."},
        {name:"Summer", months:"Jun – Aug", demand:"", pricing:"Good value", text:"Hot, with highs regularly near 100°F. Book early tee times and build afternoons around the pool, AC or a BBQ line instead of a back nine."},
        {name:"Winter", months:"Dec – Feb", demand:"", pricing:"Best value", text:"Golf is year-round with occasional cold fronts; this is the cheapest, least-crowded stretch for tee times and hotels alike."}
      ],
      sources: [
        {label:"Omni Barton Creek Resort & Spa — Golf", url:"https://www.omnihotels.com/hotels/austin-barton-creek/golf"},
        {label:"GOLF.com — Omni Barton Creek: Top 100 Golf Resorts in the World", url:"https://golf.com/resorts/omni-barton-creek-top-100-golf-resorts-2023/?noamp=mobile"},
        {label:"Hyatt Regency Lost Pines Resort and Spa — Golf", url:"https://www.hyatt.com/hyatt-regency/en-US/auslp-hyatt-regency-lost-pines-resort-and-spa/golf"},
        {label:"Wikipedia — Onion Creek Club", url:"https://en.wikipedia.org/wiki/Onion_Creek_Club"},
        {label:"Bobby Weed Golf Design — Spanish Oaks Golf Club", url:"https://bobbyweed.com/course/spanish-oaks-golf-club/"},
        {label:"Golf Channel — Falconhead Golf Club, Austin's rare public course", url:"https://www.golfchannel.com/news/article-travel-articles-falconhead-golf-club-austin-rare-public-course-prestigious-hill-country-zip-code"},
        {label:"GolfPass — No limits to Austin, Texas as a golf city", url:"https://www.golfpass.com/travel-advisor/articles/no-limits-to-austin-texas-as-a-golf-city"}
      ]
    },
    "san antonio": {
      name: "San Antonio", dest: "San Antonio, TX", photo: "m_sat",
      region: "Texas Hill Country",
      tagline: "PGA Tour golf at TPC San Antonio, Hill Country resort courses, and the River Walk at night",
      coverage: "The Hill Country golf corridor northwest of downtown (TPC San Antonio/Cibolo Canyons, La Cantera, The Quarry) plus downtown's River Walk, Pearl and Southtown districts for dining and nightlife.",
      stats: [
        {v:"1922", l:"Valero Texas Open founded (3rd-oldest PGA Tour event)"}, {v:"#10", l:"Best US city for golfers (Lawnstarter, 2023)"},
        {v:"36", l:"Holes at TPC San Antonio (Oaks + Canyons)"}, {v:"7,435", l:"Yards on the AT&T Oaks Course (tour tees)"},
        {v:"1968", l:"Pecan Valley hosts the PGA Championship"}, {v:"5 mi", l:"River Walk running through downtown"}
      ],
      highlights: [
        "TPC San Antonio's AT&T Oaks Course (Greg Norman) hosts the PGA Tour's Valero Texas Open every spring; the AT&T Canyons Course (Pete Dye) is the resort's second 18.",
        "The Quarry Golf Club routes the back nine through a former limestone quarry, with refurbished smokestacks framing the front nine.",
        "Pecan Valley Golf Club hosted the 1968 PGA Championship (Julius Boros's win at age 48) and the 2001 U.S. Amateur Public Links.",
        "Downtown's River Walk, Pearl District and Southtown give groups a real nightlife and dining scene a short rideshare from the golf corridor."
      ],
      marketNote: "San Antonio pairs big-event golf (Valero Texas Open) with a walkable downtown nightlife district, something few other Texas golf trips offer. La Cantera's resort converted from Westin to Signia by Hilton in October 2025 and now operates one 18-hole course (the Weiskopf/Morrish-designed La Cantera Golf Club); its companion Palmer Course (Arnold Palmer) has been off the public tee sheet in recent years, so it's left out of the course list below pending confirmation it has reopened.",
      zones: [
        {key:"hillcountry", name:"Hill Country golf corridor", towns:"Cibolo Canyons, La Cantera, Six Flags Fiesta Texas area", vibe:"Resort golf",
          text:"TPC San Antonio, the JW Marriott San Antonio Hill Country Resort, Signia by Hilton La Cantera Resort & Spa and The Quarry Golf Club all sit along this northwest stretch, roughly 20-30 minutes from downtown and the airport."},
        {key:"riverwalk", name:"Downtown & River Walk", towns:"Downtown, Pearl District, Southtown", vibe:"Nightlife & dining",
          text:"The River Walk's restaurants, bars and riverside patios, plus the Pearl District's breweries and restaurants and Southtown's live-music scene, make downtown the trip's nighttime base."},
        {key:"south", name:"South side", towns:"Pecan Valley area", vibe:"Value / history",
          text:"Pecan Valley Golf Club, host of the 1968 PGA Championship, anchors the south side with historic, lower-cost golf away from the resort corridor."}
      ],
      crowd: [
        "Groups that want one real PGA Tour-caliber course (TPC San Antonio) mixed with Hill Country resort golf and a legitimate downtown nightlife scene at night.",
        "Works well for a trip that splits time between golf-resort lodging and a downtown hotel near the River Walk for the last night or two."
      ],
      airports: [
        {code:"SAT", name:"San Antonio International Airport", drive:"~15-20 min to downtown, ~20-30 min to the Hill Country golf corridor", primary:true,
          text:"The only airport serving the market, on the north side of the city. Nonstop service from most major US hubs; a rental car is the easiest way to cover downtown and the Hill Country corridor."}
      ],
      driveNote: "Rent a car. SAT is close to the city, but TPC San Antonio, La Cantera and The Quarry are northwest along I-10/Loop 1604, while the River Walk and Pearl District nightlife is downtown.",
      seasons: [
        {name:"Spring", months:"Mar – May", demand:"Highest (Valero Texas Open in late March/April)", pricing:"Premium", text:"Tournament week at TPC San Antonio draws crowds; book well ahead if you want to combine a trip with watching the pros."},
        {name:"Fall", months:"Oct – Nov", demand:"High", pricing:"Good value", text:"Mild temperatures and lower humidity make this the best stretch for 36-hole days."},
        {name:"Winter", months:"Dec – Feb", demand:"Lower", pricing:"Best value", text:"Golf is playable year-round; occasional cool fronts but generally mild, uncrowded golf."},
        {name:"Summer", months:"Jun – Sep", demand:"Lower", pricing:"Discounted", text:"Hot Texas summer heat; play early morning tee times and plan afternoons around the River Walk or pool."}
      ],
      sources: [
        {label:"TPC San Antonio — Golf (Oaks & Canyons courses)", url:"https://tpc.com/sanantonio/golf/"},
        {label:"GolfPass — TPC San Antonio: Oaks and Canyons courses, similarities and differences", url:"https://www.golfpass.com/travel-advisor/articles/golf-at-tpc-san-antonio-at-t-oaks-and-canyons-courses-are-full-of-similarities-differences"},
        {label:"GolfPass — The Quarry Golf Club: former mine turns San Antonio gem", url:"https://www.golfpass.com/travel-advisor/articles/quarry-golf-club-former-mine-turns-metro-san-antonio-gem"},
        {label:"Wikipedia — Pecan Valley Golf Club", url:"https://en.wikipedia.org/wiki/Pecan_Valley_Golf_Club"},
        {label:"Wikipedia — Valero Texas Open", url:"https://en.wikipedia.org/wiki/Valero_Texas_Open"},
        {label:"Hilton — Signia by Hilton La Cantera Resort & Spa opening / golf", url:"https://stories.hilton.com/releases/hilton-expands-texas-hill-country-portfolio-with-opening-of-signia-by-hilton-la-cantera-resort-spa"},
        {label:"GolfPass — San Antonio eateries after golf", url:"https://www.golfpass.com/travel-advisor/articles/barbecue-tex-mex-steaks-and-more-top-off-a-great-round-of-golf-at-these-san-antonio-eateries"}
      ]
    },
    "destin": {
      name: "Destin", dest: "Destin / Emerald Coast, FL", photo: "m_destin",
      region: "Florida Panhandle — Emerald Coast",
      tagline: "The World's Luckiest Fishing Village, plus bay-side resort golf and upscale 30A beach towns next door",
      coverage: "Destin Harbor and Okaloosa Island, the Sandestin / Miramar Beach golf-resort corridor along US 98, and the quieter 30A beach towns (Seaside, Rosemary Beach, Alys Beach) to the east.",
      stats: [
        {v:"4", l:"Courses at Sandestin Golf and Beach Resort alone"}, {v:"7,099 yds", l:"Kelly Plantation from the tips (par 72)"},
        {v:"7,000 yds", l:"Burnt Pine (Rees Jones) from the back tees"}, {v:"2,400 acres", l:"Size of the Sandestin resort"},
        {v:"VPS", l:"Destin-Fort Walton Beach Airport code"}, {v:"1984 / 2000", l:"Baytowne opens / Raven opens at Sandestin"}
      ],
      highlights: [
        "Sandestin Golf and Beach Resort alone has four courses: Raven (Robert Trent Jones Jr., 2000), Burnt Pine (Rees Jones, 1994), Baytowne (Tom Jackson, 1984) and The Links (Tom Jackson, 1973).",
        "Kelly Plantation, co-designed by Fred Couples and Gene Bates on a former turpentine plantation on Choctawhatchee Bay, is widely regarded as the area's top test.",
        "Destin Harbor and the HarborWalk boardwalk give non-golf evenings a fishing-village feel, with the self-proclaimed 'World's Luckiest Fishing Village' charter fleet docking a short walk from dinner.",
        "30A's beach towns (Seaside, Rosemary Beach, Alys Beach) are a scenic 25–40 minute drive east for a change-of-pace dinner away from the golf corridor."
      ],
      marketNote: "A drive-to Gulf Coast market built around resort-course golf (Sandestin, Kelly Plantation, Regatta Bay, Emerald Bay) rather than a single marquee public course. Official county-level visitor and golf-round totals weren't published in a readable form, so detailed figures are left out for now.",
      zones: [
        {key:"harbor", name:"Destin Harbor & Okaloosa Island", towns:"Destin Harbor, HarborWalk Village, Okaloosa Island", vibe:"Lively",
          text:"The 'World's Luckiest Fishing Village' — charter boats, HarborWalk's boardwalk bars and restaurants, and the Destin Bridge/Okaloosa Island stretch. Best for groups who want nightlife and harbor-view dinners within walking distance of lodging."},
        {key:"sandestin", name:"Sandestin & Miramar Beach golf corridor", towns:"Sandestin, Miramar Beach, Grand Boulevard", vibe:"Resort golf",
          text:"The golf engine of the Emerald Coast: Sandestin's four courses, the Hilton Sandestin Beach Golf Resort & Spa, Kelly Plantation and Emerald Bay all sit along this stretch of US 98. Easiest base for a multi-course trip."},
        {key:"30a", name:"30A beach towns", towns:"Seaside, Rosemary Beach, Alys Beach, Santa Rosa Beach", vibe:"Upscale, quieter",
          text:"East of Destin along Scenic Highway 30A. No golf of its own, but a worthwhile dinner or day-trip detour for New Urbanist beach towns, boutique shopping and some of the region's best restaurants."}
      ],
      crowd: [
        "Groups and couples mixing resort-course golf with beach time, often basing at Sandestin or a Miramar Beach condo and day-tripping to the harbor or 30A for dinner.",
        "Families and mixed golf/non-golf groups work well here given the beach, HarborWalk amusements and resort pools alongside the courses."
      ],
      airports: [
        {code:"VPS", name:"Destin-Fort Walton Beach Airport", drive:"~20–30 min to Destin/Sandestin", primary:true,
          text:"The main airport, with nonstop service on American, Delta, United, Southwest and Allegiant from a range of Southeast, Midwest and Northeast cities; schedules vary seasonally, so check current routes."},
        {code:"ECP", name:"Northwest Florida Beaches International (Panama City)", drive:"~50–60 min to Destin",
          text:"A secondary option to the east, useful if fares or schedules work out better; also closer to Hombre Golf Club in Panama City Beach."}
      ],
      driveNote: "US 98 runs the length of the market; Scenic Highway 30A branches off it for the beach towns. A rental car is the easiest way to move between the harbor, the Sandestin corridor and 30A.",
      seasons: [
        {name:"Spring", months:"Mar – May", demand:"High", pricing:"Premium", text:"Warm days, lower humidity than summer, and the start of peak season — book tee times and lodging early."},
        {name:"Summer", months:"Jun – Aug", demand:"Highest", pricing:"Premium", text:"Peak beach season drives up lodging rates; hot and humid with afternoon thunderstorms, so book early tee times."},
        {name:"Fall", months:"Sep – Nov", demand:"Lower", pricing:"Good value", text:"The area's best golf-weather window — warm days, fewer crowds, and softer lodging rates once school is back in session."},
        {name:"Winter", months:"Dec – Feb", demand:"Lowest", pricing:"Best value", text:"Mild by most standards and golfable most days, though cool fronts bring the occasional chilly, windy stretch."}
      ],
      sources: [
        {label:"Sandestin Golf and Beach Resort — Golf", url:"https://www.sandestin.com/golf"},
        {label:"Sandestin Golf and Beach Resort — Wikipedia", url:"https://en.wikipedia.org/wiki/Sandestin_Golf_and_Beach_Resort"},
        {label:"GolfPass — Regatta Bay Golf & Yacht Club", url:"https://www.golfpass.com/travel-advisor/courses/15384-regatta-bay-golf-yacht-club"},
        {label:"GolfPass — Kelly Plantation Golf Club", url:"https://www.golfpass.com/travel-advisor/courses/15419-kelly-plantation-golf-club"},
        {label:"Golf Course Architecture — Cupp renovation of Emerald Bay Golf Club", url:"https://www.golfcoursearchitecture.net/content2/cupp-begins-renovation-of-emerald-bay-golf-club-in-florida"},
        {label:"GolfPass — Indian Bayou Golf Club", url:"https://www.golfpass.com/travel-advisor/courses/2017-indian-bayou-golf-club"},
        {label:"Destin-Fort Walton Beach — Why Destin is the World's Luckiest Fishing Village", url:"https://www.destinfwb.com/blog/why-is-destin-the-worlds-luckiest-fishing-village/"}
      ]
    },
    "naples": {
      name: "Naples", dest: "Naples / Bonita Springs, FL", photo: "m_naples",
      region: "Southwest Florida Gulf Coast",
      tagline: "Refined Gulf Coast golf — Greg Norman at Tiburón, a limestone quarry, and resort courses minutes from Fifth Avenue South",
      coverage: "Naples proper (Tiburón, Naples Grande, The Quarry, Lely Resort, downtown's Fifth Avenue South and Third Street South) plus Bonita Springs to the north (Bonita Bay Club, Hyatt Regency Coconut Point), roughly 30–40 minutes from the Fort Myers airport.",
      stats: [
        {v:"90+", l:"Golf courses across Naples, Marco Island & Collier County"}, {v:"36", l:"Holes at Tiburón Golf Club (Gold + Black, Greg Norman)"},
        {v:"2", l:"Ritz-Carlton properties with access to Tiburón"}, {v:"~40 min", l:"Drive from RSW airport to Naples"},
        {v:"#4", l:"GolfPass-ranked winter golf destination (continental US)"}, {v:"Dec", l:"Grant Thornton Invitational hosted at Tiburón annually"}
      ],
      highlights: [
        "Tiburón Golf Club's Gold and Black courses, both designed by Greg Norman, host the PGA/LPGA Grant Thornton Invitational (the event formerly known as the Shark Shootout) every December.",
        "The Quarry Golf Club is a private Hurdzan/Fry design built into a former limestone quarry, with water in play on 15 of 18 holes; the on-site Golf Lodge offers stay-and-play access for guests.",
        "Lely Resort's Flamingo Island (Robert Trent Jones Sr. & Roger Rulewich) and Mustang (Lee Trevino) courses are open to resort guests and the public, closest to downtown Naples.",
        "Bonita Bay Club in Bonita Springs is a five-course private club (Arthur Hills-designed West courses) with no stay-and-play access — it's a membership draw, not a resort tee time.",
        "Downtown Naples' Fifth Avenue South and Third Street South give the market an upscale, walkable dining and shopping scene more akin to Palm Beach than a typical golf-trip strip."
      ],
      marketNote: "Naples skews quieter and more refined than most golf-trip markets — a retiree and family-vacation destination with white-tablecloth dining rather than a nightlife scene. Naples proper (Tiburón, Naples Grande, The Quarry) is the premium golf core; Bonita Springs to the north is lower-key and closer to the airport, anchored by the private Bonita Bay Club and the Hyatt Regency Coconut Point. Naples has its own small airport (Naples Municipal, APF) but it carries very limited commercial service, so almost everyone flies into Southwest Florida International (RSW) in Fort Myers instead.",
      zones: [
        {key:"downtown", name:"Naples proper / Fifth Ave & Third St", towns:"Olde Naples, Park Shore, Fifth Avenue South, Third Street South", vibe:"Premium",
          text:"Naples Grande, Tiburón and The Quarry sit minutes from downtown's two upscale dining districts, Fifth Avenue South and Third Street South — both walkable, with white-tablecloth seafood and Italian rooms rather than a bar-crawl scene."},
        {key:"north-naples", name:"North Naples", towns:"Pelican Bay, Vanderbilt Beach, Tiburón", vibe:"Resort",
          text:"Home to Tiburón Golf Club and both Ritz-Carlton properties. Quiet, beach-resort feel with easy access back to Fifth Avenue South."},
        {key:"bonita", name:"Bonita Springs & Estero", towns:"Bonita Springs, Estero, Coconut Point", vibe:"Value / Private",
          text:"Bonita Bay Club's five courses are private and member-only with no public or stay-and-play access. The Hyatt Regency Coconut Point anchors the public/resort side of this corridor and sits closest to RSW airport."}
      ],
      crowd: [
        "Retiree couples, multi-generation families and small golf groups who want quality courses without a loud nightlife scene.",
        "Snowbird season (winter/spring) brings the heaviest demand and highest prices; many visitors pair golf with beach time and downtown dining rather than bar-hopping."
      ],
      airports: [
        {code:"RSW", name:"Southwest Florida International Airport (Fort Myers)", drive:"~35–45 min", primary:true,
          text:"The real gateway for nearly all visitors, with broad domestic airline service. Drive time to Naples runs roughly 35–45 minutes via I-75, longer in season traffic."},
        {code:"APF", name:"Naples Municipal Airport", drive:"In Naples",
          text:"A small general-aviation field a couple miles from downtown. Commercial service is very limited (seasonal/charter-style only), so it isn't a practical option for most trip planning."}
      ],
      driveNote: "Rent a car. RSW to Naples is an easy I-75 run, and a car makes it simple to split time between Tiburón/Naples Grande/The Quarry near downtown and Bonita Bay/Hyatt Coconut Point to the north.",
      seasons: [
        {name:"Winter/spring peak", months:"Jan – Apr", demand:"Highest (snowbird season)", pricing:"Premium", text:"Warm, dry and the busiest stretch — book tee times and hotels well ahead."},
        {name:"Grant Thornton Invitational", months:"Dec", demand:"High around the event", pricing:"Premium near Tiburón", text:"The PGA/LPGA team event at Tiburón Golf Club draws extra attention to North Naples in early-to-mid December."},
        {name:"Fall", months:"Oct – Nov", demand:"Moderate", pricing:"Good value", text:"Temperatures ease off summer highs and rates come down before the winter rush."},
        {name:"Summer", months:"May – Sep", demand:"Lowest", pricing:"Best value", text:"Hot, humid and the start of hurricane season, but the deepest discounts on rooms and tee times."}
      ],
      sources: [
        {label:"Tiburón Golf Club — official site", url:"https://tiburonnaples.com/"},
        {label:"Grant Thornton Invitational — official event site", url:"https://grantthorntoninvitational.com/"},
        {label:"GolfDigest — The Quarry Golf Club & Golf Lodge", url:"https://www.golfdigest.com/courses/fl/the-quarry-golf-club-golf-lodge"},
        {label:"Rees Jones, Inc. — Naples Grande Golf Club", url:"https://reesjonesinc.com/courses/naples-grande-golf-club/"},
        {label:"Paradise Coast — Golf on Florida's Paradise Coast", url:"https://www.paradisecoast.com/Articles/Golf-on-Floridas-Paradise-Coast"},
        {label:"Paradise Coast — Fifth Avenue South dining & shopping", url:"https://paradisecoast.com/node/8316"},
        {label:"National Park.com — The closest airport to Naples, FL", url:"https://www.national-park.com/the-closest-airport-to-naples-fl/"}
      ]
    },
    "palm beach gardens": {
      name: "Palm Beach Gardens", dest: "Palm Beach Gardens, FL", photo: "m_pbg",
      region: "Northern Palm Beach County, FL",
      tagline: "Home of PGA National Resort and the PGA Tour's Cognizant Classic, with Jupiter's pro-filled courses a short drive north",
      coverage: "Palm Beach Gardens (PGA National Resort, Sandhill Crane) plus North Palm Beach, Jupiter, and downtown West Palm Beach (Rosemary Square) for nightlife a short drive south.",
      stats: [
        {v:"5", l:"18-hole courses at PGA National Resort"}, {v:"1983", l:"Ryder Cup hosted on the Champion Course"},
        {v:"15–17", l:"The Champion Course's famous \"Bear Trap\" holes"}, {v:"2007", l:"Year the PGA Tour event moved to the Champion Course"},
        {v:"~20 min", l:"Palm Beach International Airport (PBI) to Palm Beach Gardens"}, {v:"339", l:"Guest rooms at PGA National Resort"}
      ],
      highlights: [
        "PGA National Resort's Champion Course (Fazio design, Nicklaus redesign) hosted the 1983 Ryder Cup and the 1987 PGA Championship, and still hosts the PGA Tour's Cognizant Classic (formerly the Honda Classic) every year.",
        "The Champion's 15th–17th holes are the famous \"Bear Trap,\" a stretch of three holes ringed by water that regularly wrecks PGA Tour scorecards.",
        "Jupiter, a short drive north, is where a long list of PGA Tour pros live and practice, and has its own mix of public and private clubs.",
        "North Palm Beach Country Club is a municipal course originally laid out in the 1920s by Seth Raynor and rebuilt by Jack Nicklaus in 2006.",
        "Downtown West Palm Beach's Rosemary Square (formerly CityPlace) is a 20–25 minute drive south for dinner, rooftop bars, and nightlife beyond the golf-resort scene."
      ],
      marketNote: "A golf-resort market built around PGA National rather than a beach-town golf cluster like Hilton Head or Myrtle Beach. Several of the area's best-known clubs — Old Marsh, BallenIsles, Mirasol, Seminole, The Bear's Club, Jupiter Hills — are private and not generally bookable by visiting groups, so this entry focuses on the resort and public courses that a trip can actually book. Winter/spring (the snowbird season) is the area's peak demand and pricing window.",
      zones: [
        {key:"pga-national", name:"PGA National / Palm Beach Gardens", towns:"PGA Blvd corridor, Avenue of the Champions", vibe:"Premium",
          text:"PGA National Resort anchors the market with five courses, nine tennis courts, a large spa, and resort dining, all walkable from the hotel. Sandhill Crane Golf Club is the city's own municipal option nearby."},
        {key:"jupiter", name:"Jupiter & North Palm Beach", towns:"Jupiter, Tequesta, North Palm Beach, Abacoa", vibe:"Value-leaning",
          text:"A short drive north with public courses like Abacoa Golf Club, The Golf Club of Jupiter, and North Palm Beach Country Club, plus waterfront dining along the Loxahatchee River and Jupiter Inlet."},
        {key:"wpb", name:"Downtown West Palm Beach", towns:"Rosemary Square / CityPlace, Clematis Street", vibe:"Nightlife",
          text:"20–25 minutes south of PGA National. Rosemary Square has 30-plus restaurants and bars plus a late-night scene that PGA National itself doesn't really have."}
      ],
      crowd: [
        "Golf-focused groups and corporate outings drawn by PGA Tour history, the Bear Trap, and PGA National's conference/meeting facilities.",
        "Mixed golf-and-beach trips that combine a few PGA National or Jupiter rounds with time in West Palm Beach or on the beach."
      ],
      airports: [
        {code:"PBI", name:"Palm Beach International Airport", drive:"~20 min (about 15 miles)", primary:true,
          text:"The main airport for this market, with a wide range of domestic nonstops. Rent a car; this is a spread-out, drive-everywhere market."}
      ],
      driveNote: "PGA National sits just off I-95 at PGA Boulevard. A car is essential for reaching Jupiter courses to the north or Rosemary Square to the south.",
      seasons: [
        {name:"Winter/spring (snowbird season)", months:"Jan – Apr", demand:"Highest (Cognizant Classic late Feb/early Mar)", pricing:"Premium", text:"Peak demand for South Florida golf; book resort rooms and tee times well ahead, especially around the PGA Tour event."},
        {name:"Fall", months:"Oct – Dec", demand:"Moderate", pricing:"Good value", text:"Warm but less humid than summer, with easing crowds after the snowbird rush ends in spring."},
        {name:"Summer", months:"Jun – Sep", demand:"Lower", pricing:"Best value", text:"Hot, humid, and prone to afternoon thunderstorms; many resorts offer their lowest rates and twilight deals."}
      ],
      sources: [
        {label:"Wikipedia — PGA National Resort", url:"https://en.wikipedia.org/wiki/PGA_National_Resort"},
        {label:"Troon — PGA National Resort courses", url:"https://troon.com/course/pga-national-resort"},
        {label:"PGA National Resort — Dining", url:"https://www.pgaresort.com/dining/"},
        {label:"PGA National Resort — The Bear Trap", url:"https://www.pgaresort.com/golf/bear-trap"},
        {label:"The Palm Beaches — 24 Best Golf Courses in Palm Beach County", url:"https://www.thepalmbeaches.com/blog/24-best-golf-courses-palm-beach-county"},
        {label:"Nicklaus Design — North Palm Beach Country Club", url:"https://nicklausdesign.com/course/npbcc/"},
        {label:"Golf Digest — The Golf Club of Jupiter", url:"https://www.golfdigest.com/courses/fl/the-golf-club-of-jupiter"},
        {label:"CityPlace / Rosemary Square — Dining", url:"https://cityplace.com/dining"}
      ]
    },
    "port st lucie": {
      name: "Port St. Lucie", dest: "Port St. Lucie, FL", photo: "m_psl",
      region: "Florida Treasure Coast",
      tagline: "PGA Golf Club's 54 holes, the Mets' spring home, and value golf an hour north of Palm Beach",
      coverage: "Port St. Lucie (PGA Village, St. Lucie West, Tradition) plus nearby Fort Pierce, Stuart and Jensen Beach along the Treasure Coast.",
      stats: [
        {v:"3", l:"Championship 18-hole courses at PGA Golf Club"}, {v:"54", l:"Holes of golf at PGA Golf Club (plus a 6-hole short course)"},
        {v:"1996", l:"Wanamaker & Ryder Courses open at PGA Golf Club"}, {v:"7,160", l:"Seats at Clover Park, the Mets' spring home since 1988"},
        {v:"~48 mi", l:"Palm Beach Intl (PBI) to Port St. Lucie"}, {v:"2017–18", l:"PGA of America divests St. Lucie Trail GC & its Learning Center"}
      ],
      highlights: [
        "PGA Golf Club at PGA Village still runs as the PGA of America's flagship public facility: three championship courses (Wanamaker and Ryder by Tom Fazio with Jan Bel Jan and Tom Marzolf, 1996; Dye by Pete Dye) plus a renovated TopTracer practice center.",
        "The PGA sold off the adjacent St. Lucie Trail Golf Club and the PGA Center for Golf Learning and Performance in 2017–18 to focus on the core PGA Golf Club property; St. Lucie Trail is now independently run as a semi-private, public-play course.",
        "Tesoro Club, a private gated community, has two courses — one by Arnold Palmer, one named for and tied to Tom Watson.",
        "The New York Mets have trained at Clover Park since 1988, a built-in excuse for a game if a trip lands in February or March.",
        "Stuart and Jensen Beach, 20–30 minutes south, add waterfront dining and more nightlife than Port St. Lucie itself."
      ],
      marketNote: "A smaller, value-oriented market next door to Palm Beach, built mainly around one big public facility (PGA Golf Club) plus a handful of semi-private and private clubs. Official visitor or golf-spend figures specific to Port St. Lucie weren't published in a readable form, so they're left out for now.",
      zones: [
        {key:"pga-village", name:"PGA Village & St. Lucie West", towns:"PGA Village, St. Lucie West, Tradition", vibe:"Value",
          text:"The anchor of the market: PGA Golf Club's three championship courses and St. Lucie Trail Golf Club sit a few minutes apart, with chain hotels and the Tradition retail/dining district just off I-95."},
        {key:"south", name:"Stuart & Jensen Beach", towns:"Stuart, Jensen Beach, Port Salerno", vibe:"Premium / nightlife",
          text:"20–30 minutes south on US-1 or I-95. Home to the Marriott Hutchinson Island resort and most of the area's better waterfront dinner spots and bars."},
        {key:"private", name:"Private clubs", towns:"Tesoro Club, Island Dunes", vibe:"Exclusive",
          text:"Tesoro Club and Island Dunes Country Club in Jensen Beach are member/guest access only — line up a host in the group before counting on these."}
      ],
      crowd: [
        "Snowbirds, retirees and value-seeking groups after reliable winter golf at lower green fees than Palm Beach or the Atlantic resort towns.",
        "Mets spring training (Feb–Mar) at Clover Park brings a baseball-and-golf crowd that can combine both in one trip."
      ],
      airports: [
        {code:"PBI", name:"Palm Beach International", drive:"~50 min (≈48 mi)", primary:true,
          text:"The practical main airport for this market. Most groups fly into PBI and drive north on I-95."},
        {code:"MCO", name:"Orlando International", drive:"~2 hrs",
          text:"More nonstop options and sometimes cheaper fares if the group doesn't mind the longer drive."},
        {code:"FPR", name:"Treasure Coast International (Fort Pierce)", drive:"In St. Lucie County",
          text:"The local field is general aviation today; St. Lucie County has been pursuing scheduled commercial service, so check current status rather than planning around it."}
      ],
      driveNote: "I-95 runs the length of the market; PGA Village/St. Lucie West sits right off I-95, with Stuart and Jensen Beach a quick hop south on I-95 or US-1.",
      seasons: [
        {name:"Winter/spring peak", months:"Jan – Apr", demand:"Highest", pricing:"Premium", text:"Snowbird season plus Mets spring training (Feb–Mar) at Clover Park."},
        {name:"Fall", months:"Oct – Nov", demand:"Moderate", pricing:"Good value", text:"Warm but past the peak of hurricane season; a solid shoulder window."},
        {name:"Summer", months:"Jun – Sep", demand:"Lowest", pricing:"Best value", text:"Hot, humid, and the heart of hurricane season. Green fees drop and early tee times matter."}
      ],
      sources: [
        {label:"PGA Village — Golf (PGA Golf Club courses)", url:"https://www.pgavillage.com/golf"},
        {label:"Geoff Shackelford — PGA of America divesting St. Lucie public course, PGA Learning Center (2017)", url:"https://www.geoffshackelford.com/homepage/2017/4/17/pga-of-america-divesting-st-lucie-public-course-pga-learning.html"},
        {label:"Club + Resort Business — PGA of America puts St. Lucie Trail GC up for sale (2017)", url:"https://clubandresortbusiness.com/pga-america-puts-st-lucie-trail-gc-sale/"},
        {label:"Vero News — Change of course: sale of St. Lucie Trail completed (2018)", url:"https://veronews.info/?p=23403"},
        {label:"Wikipedia — Clover Park (Florida)", url:"https://en.wikipedia.org/wiki/Clover_Park_(Florida)"},
        {label:"Fodor's — Stuart and Jensen Beach restaurants", url:"https://www.fodors.com/world/north-america/usa/florida/palm-beach-and-the-treasure-coast/places/stuart-and-jensen-beach/restaurants"},
        {label:"Culture Trip — Top restaurants in Port St. Lucie, FL", url:"https://theculturetrip.com/north-america/usa/florida/articles/top-10-restaurants-in-port-st-lucie-fl-the-best-local-eats"}
      ]
    },
    "tucson": {
      name: "Tucson", dest: "Tucson, AZ", photo: "m_tus",
      region: "Southern Arizona / Sonoran Desert",
      tagline: "Arizona's other golf capital — dramatic Sonoran Desert courses at a friendlier price than Scottsdale",
      coverage: "Tucson proper and the Catalina Foothills, plus the Oro Valley and Marana/Dove Mountain corridor to the north and Casino Del Sol on the Tohono O'odham Nation to the southwest.",
      stats: [
        {v:"40+", l:"Golf courses across greater Tucson"}, {v:"2,400 ft", l:"Elevation — noticeably cooler than Phoenix/Scottsdale"},
        {v:"1945", l:"Tucson has hosted professional golf since"}, {v:"2015", l:"Named the first UNESCO City of Gastronomy in the U.S."},
        {v:"27", l:"Holes of Jack Nicklaus design at both La Paloma CC and Dove Mountain"}, {v:"March", l:"PGA TOUR Champions' Cologuard Classic at Omni Tucson National"}
      ],
      highlights: [
        "Desert-mountain golf against the Santa Catalina and Tucson Mountains, with designs from Jack Nicklaus (La Paloma, Dove Mountain), Tom Fazio (Ventana Canyon), Arnold Palmer (Starr Pass) and Notah Begay III (Sewailo).",
        "Omni Tucson National's Catalina Course hosts the PGA TOUR Champions' Cologuard Classic every March; Dove Mountain's Nicklaus course was the longtime home of the WGC-Accenture Match Play Championship before that event left town.",
        "Sewailo Golf Club, a Notah Begay III design at Casino Del Sol on Tohono O'odham Nation land, is Tucson's newest resort 18 and consistently rated among the area's best.",
        "Noticeably less expensive than Scottsdale/Phoenix for a similar caliber of desert golf, with a slower, less-crowded feel and Tucson's UNESCO City of Gastronomy dining scene downtown."
      ],
      marketNote: "Tucson plays as the value-and-scenery alternative to Scottsdale: fewer courses overall, but still 40-plus options, generally priced below comparable Phoenix-area resort golf. Sitting around 2,400 feet of elevation keeps it a few degrees cooler than Phoenix, though summers are still extreme. Official visitor-spending figures weren't published in a readable form, so they're left out for now.",
      zones: [
        {key:"foothills", name:"Catalina Foothills & central", towns:"Catalina Foothills, Central Tucson, University area", vibe:"Premium",
          text:"Home to Ventana Canyon's two Fazio courses and Loews Ventana Canyon Resort, tucked against the Santa Catalina Mountains minutes from downtown's restaurants."},
        {key:"northwest", name:"Oro Valley & Marana", towns:"Oro Valley, Marana, Dove Mountain", vibe:"Resort",
          text:"La Paloma, El Conquistador and the Ritz-Carlton's Dove Mountain (Nicklaus-designed, former WGC Match Play host) cluster along the northwest foothills, roughly 25-40 minutes from the airport."},
        {key:"west-south", name:"West side & Tohono O'odham Nation", towns:"Starr Pass, Casino Del Sol, south Tucson", vibe:"Value/Resort",
          text:"Starr Pass's Palmer-designed holes sit against the Tucson Mountains at the JW Marriott; Sewailo Golf Club at Casino Del Sol is a short drive to the southwest."}
      ],
      crowd: [
        "Golf groups and couples drawn to dramatic desert-mountain scenery at a lower price point than Scottsdale, plus a legitimate food scene — Tucson was the first U.S. city named a UNESCO City of Gastronomy.",
        "Smaller and slower-paced than Scottsdale/Phoenix, with fewer crowds and a college-town (University of Arizona) energy around downtown and 4th Avenue."
      ],
      airports: [
        {code:"TUS", name:"Tucson International Airport", drive:"~15-30 min to most resorts", primary:true,
          text:"The area's airport, served by major U.S. carriers with connections through hubs such as Phoenix, Dallas, Denver and Los Angeles. Most golf resorts and courses are a short drive from the terminal."}
      ],
      driveNote: "Tucson's resorts and courses are spread across the metro area (central foothills, Oro Valley/Marana, the west side), so renting a car makes getting between rounds and dinner much easier.",
      seasons: [
        {name:"Winter–Spring peak", months:"Jan – Apr", demand:"Highest (Cologuard Classic in March)", pricing:"Premium", text:"Tucson's prime golf season, with daytime highs typically in the mid-60s to low 80s and courses in peak condition."},
        {name:"Fall", months:"Oct – Dec", demand:"High", pricing:"Good value", text:"Comfortable temperatures return by October, with rates usually a step below the winter-spring peak."},
        {name:"Summer", months:"Jun – Aug", demand:"Lowest", pricing:"Lowest rates of the year", text:"Daytime highs regularly top 100°F. Courses open at dawn and many resorts cut green fees sharply — play early and hydrate."},
        {name:"Shoulder", months:"May, Sep", demand:"Moderate", pricing:"Discounted", text:"Warm but still playable mornings, with rates well below the winter-spring peak."}
      ],
      sources: [
        {label:"Visit Tucson — Golf trip ideas", url:"https://www.visittucson.org/plan-your-visit/trip-ideas-and-itineraries/golf-trip/"},
        {label:"GolfPass — Scottsdale vs. Tucson: which Arizona golf destination is right for you?", url:"https://www.golfpass.com/travel-advisor/articles/scottsdale-vs-tucson-which-arizona-golf-destination-is-right-for-you"},
        {label:"GolfNow — 15 Best Golf Courses in Tucson, AZ", url:"https://blog.golfnow.com/?p=11282"},
        {label:"Ritz-Carlton, Dove Mountain — Golf", url:"https://ritzcarlton.com/en/hotels/tusrz-the-ritz-carlton-dove-mountain/golf"},
        {label:"Omni Tucson National — Catalina Course", url:"https://www.omnihotels.com/hotels/tucson-national/golf/catalina-course"},
        {label:"Fora Travel — 5 Days of Golf in Tucson", url:"https://www.foratravel.com/guides/GMTLDK/5-days-of-golf-in-tucson"},
        {label:"Tucson Foodie — What's a UNESCO City of Gastronomy designation & what does it mean for Tucson?", url:"https://tucsonfoodie.com/2023/11/29/tcog-unesco"}
      ]
    },
    "williamsburg": {
      name: "Williamsburg", dest: "Williamsburg, VA", photo: "m_wb",
      region: "Virginia Historic Triangle",
      tagline: "Colonial history by day, Robert Trent Jones and Mike Strantz by afternoon",
      coverage: "Williamsburg, James City County and the Kingsmill/Ford's Colony corridor along the James River, plus New Kent County courses a short drive northwest toward Richmond.",
      stats: [
        {v:"45", l:"Walkable holes at Golden Horseshoe Golf Club (Gold, Green, Spotswood)"},
        {v:"1963", l:"Gold Course opens, designed by Robert Trent Jones Sr."},
        {v:"38", l:"PGA/LPGA Tour events hosted on Kingsmill's River Course"},
        {v:"54", l:"Holes at semi-private Ford's Colony (Dan Maples design)"},
        {v:"~20–25 min", l:"Newport News/Williamsburg Airport (PHF) to downtown"},
        {v:"2021", l:"Last LPGA Pure Silk Championship played at Kingsmill"}
      ],
      highlights: [
        "Golden Horseshoe Golf Club sits inside Colonial Williamsburg itself: Robert Trent Jones Sr.'s Gold Course and Rees Jones's Green Course, plus the 9-hole Spotswood Course.",
        "Kingsmill Resort's Pete Dye-designed River Course hosted PGA Tour and LPGA events for decades, including the Michelob Championship and the LPGA's Pure Silk Championship (through 2021).",
        "Two Mike Strantz designs — Royal New Kent and Stonehouse — sit a short drive toward Richmond; both closed in 2017 and reopened after new ownership restored them around 2019.",
        "Non-golf days are easy to fill: the Colonial Williamsburg historic area (a living-history museum of taverns, trade shops and the Governor's Palace) and Busch Gardens Williamsburg theme park are both right in town."
      ],
      marketNote: "A mid-Atlantic golf market built around history as much as golf: most trips pair a round or two with Colonial Williamsburg's historic area. It is a value and variety market rather than a marquee-resort one — expect a mix of resort courses (Kingsmill, Golden Horseshoe), semi-private clubs (Ford's Colony), and a couple of cult Mike Strantz designs rather than one dominant destination course.",
      zones: [
        {key:"colonial", name:"Colonial Williamsburg & Golden Horseshoe", towns:"Historic Area, Williamsburg Inn/Lodge", vibe:"Premium / Historic",
          text:"Golden Horseshoe's Gold and Green Courses are steps from the Historic Area's taverns and museums — the best fit for a trip that mixes golf with sightseeing and historic-tavern dinners."},
        {key:"kingsmill", name:"Kingsmill & the James River corridor", towns:"Kingsmill, Ford's Colony, Governor's Land", vibe:"Resort",
          text:"Kingsmill Resort anchors this side with the River and Plantation Courses; Ford's Colony's 54 holes and public tracks like Colonial Heritage and Kiskiack add variety nearby."},
        {key:"newkent", name:"New Kent / Providence Forge", towns:"New Kent, Toano, Providence Forge", vibe:"Value / Destination design",
          text:"Royal New Kent and Stonehouse (both Mike Strantz) and Brickshire (Curtis Strange) sit 25–40 minutes northwest toward Richmond — worth the drive for architecture fans, at lower green fees than the resort courses."}
      ],
      crowd: [
        "Buddy trips and couples looking for a mix of good, varied golf and real sightseeing rather than a single marquee golf resort.",
        "Families often combine a round or two with Busch Gardens and the Colonial Williamsburg historic area, which draw non-golfers as much as golfers."
      ],
      airports: [
        {code:"PHF", name:"Newport News/Williamsburg International", drive:"~20–25 min", primary:true,
          text:"The closest airport, about 20 miles from downtown Williamsburg. Smaller route network than Richmond."},
        {code:"RIC", name:"Richmond International", drive:"~45–55 min",
          text:"About 46 miles from downtown Williamsburg via I-64. Larger airport with more nonstop options; many visitors fly here and rent a car."},
        {code:"ORF", name:"Norfolk International", drive:"~50–60 min",
          text:"About 46 miles away on the other side of Hampton Roads; a secondary option depending on fares."}
      ],
      driveNote: "Williamsburg sits on I-64 between Richmond and Norfolk/Virginia Beach. A car is necessary — golf, lodging and the historic area are spread across several exits, and the New Kent courses are a separate 25–40 minute drive.",
      seasons: [
        {name:"Spring", months:"Apr – May", demand:"High", pricing:"Premium", text:"The best mid-Atlantic golf weather window; also peak season for Colonial Williamsburg sightseeing, so book lodging early."},
        {name:"Fall", months:"Sep – Oct", demand:"High", pricing:"Premium", text:"Cooler, drier weather and fall foliage make this the other peak window."},
        {name:"Summer", months:"Jun – Aug", demand:"Moderate", pricing:"Good value on tee times", text:"Hot and humid Virginia Tidewater summer; play early morning or twilight. Busch Gardens is at its best for non-golfers."},
        {name:"Winter", months:"Dec – Feb", demand:"Low", pricing:"Best value", text:"Golf is playable most days but weather is variable; some courses may have winter rules or reduced hours."}
      ],
      sources: [
        {label:"Colonial Williamsburg — Golden Horseshoe Golf Club", url:"https://colonialwilliamsburg.org/stay-play/recreation-wellness/golden-horseshoe-golf-club/"},
        {label:"Colonial Williamsburg — Our Golf History", url:"https://www.colonialwilliamsburg.org/stay-play/cwresorts-articles/our-golf-history/"},
        {label:"Kingsmill Resort — Championship Golf", url:"https://kingsmill.com/golf/"},
        {label:"Wikipedia — Kingsmill Championship", url:"https://en.wikipedia.org/wiki/Kingsmill_Championship"},
        {label:"ClubCorp — Ford's Colony Country Club", url:"https://club.clubcorp.com/Clubs/Ford-s-Colony-Country-Club/Our-Story"},
        {label:"Visit Williamsburg — Plan your golf trip", url:"https://www.visitwilliamsburg.com/blog/post/plan-your-golf-trip-williamsburg/"},
        {label:"Troon — Brickshire Golf Club", url:"https://www.troon.com/locations/brickshire-golf-club/"},
        {label:"RichmondBizSense — Stonehouse Golf Club reopens", url:"https://richmondbizsense.com/2019/09/09/stonehouse-golf-club-reopens-still-going-round-for-round-with-mother-nature/"},
        {label:"Golf Course Architecture — New owners of Royal New Kent begin restoration", url:"https://www.golfcoursearchitecture.net/content/artmid/574/articleid/13213"},
        {label:"Visit Williamsburg — Airports", url:"https://visitwilliamsburg.com/plan/getting-here/airports/"},
        {label:"Colonial Williamsburg — Historic Taverns", url:"https://colonialwilliamsburg.org/stay-play/dining/historic-taverns"},
        {label:"Visit Williamsburg — Best restaurants in Williamsburg, Virginia", url:"https://www.visitwilliamsburg.com/blog/post/the-best-restaurants-in-williamsburg-virginia/"}
      ]
    },
    "gulf shores": {
      name: "Gulf Shores", dest: "Gulf Shores / Orange Beach, AL", photo: "m_gulfshores",
      region: "Alabama Gulf Coast",
      tagline: "Beach-first golf on the Alabama Gulf Coast — Jerry Pate's Kiva Dunes, Arnold Palmer's Craft Farms, and 32 miles of white-sand beach",
      coverage: "Gulf Shores and Orange Beach on the Fort Morgan Peninsula, plus Point Clear and Fairhope on the Eastern Shore of Mobile Bay.",
      stats: [
        {v:"32 mi", l:"Of white-sand beach along Gulf Shores & Orange Beach"}, {v:"7", l:"18-hole courses in the market, from oceanfront links to bay parkland"},
        {v:"36", l:"Holes at Craft Farms Golf Resort (Cotton Creek & Cypress Bend)"}, {v:"1995", l:"Kiva Dunes opens — Golf Digest's #2 Best New Public Course"},
        {v:"1947", l:"Original Lakewood Club course built at the Grand Hotel (Perry Maxwell)"}, {v:"~50 min", l:"Pensacola Airport (PNS) to Gulf Shores/Orange Beach"}
      ],
      highlights: [
        "Kiva Dunes, a Jerry Pate links design on the Fort Morgan Peninsula with Gulf-front and bay-front holes, is the area's top-ranked course.",
        "Arnold Palmer's Craft Farms Golf Resort has 36 holes (Cotton Creek and Cypress Bend) a short drive from the beach.",
        "Across Mobile Bay in Point Clear, the historic Grand Hotel's Lakewood Golf Club (Dogwood & Azalea) traces to a 1947 Perry Maxwell design and has hosted a USGA championship.",
        "The Wharf in Orange Beach anchors the nightlife, with a 10,000-seat amphitheater, a Ferris wheel and waterfront dining, and the legendary Flora-Bama roadhouse sits nearby on the state line."
      ],
      marketNote: "A small, beach-first market: golf is a complement to a beach trip rather than the main draw, so there are fewer courses than SC/FL destinations but a strong beach and seafood scene. Gulf State Park's public course (later operated as Refuge Golf Club) closed around 2018 and its current status wasn't confirmed, so it's left off the course list. Official visitor and spending figures weren't verified, so they're omitted.",
      zones: [
        {key:"gulf-shores", name:"Gulf Shores & Fort Morgan Peninsula", towns:"Gulf Shores, Fort Morgan, West Beach", vibe:"Beach + value",
          text:"Kiva Dunes and Peninsula Golf & Racquet Club sit out on the Fort Morgan Peninsula, with Craft Farms a short drive inland. The Hangout and West Beach anchor the dining and nightlife here."},
        {key:"orange-beach", name:"Orange Beach", towns:"Orange Beach, near the Perdido Key/FL line", vibe:"Resort",
          text:"Beachfront condo towers like Turquoise Place line the coast, and The Wharf entertainment district has concerts, shopping and dining, with the Flora-Bama roadhouse just down the road."},
        {key:"eastern-shore", name:"Point Clear & Fairhope (Eastern Shore)", towns:"Point Clear, Fairhope, Daphne", vibe:"Historic",
          text:"Across Mobile Bay, the Grand Hotel's Lakewood Golf Club and Rock Creek Golf Club in Fairhope add a quieter, more traditional counterpoint roughly 45–60 minutes from the beach."}
      ],
      crowd: [
        "Golf groups here tend to mix beach-trip buddies and multi-generational families wanting a few rounds plus pool and beach time.",
        "Smaller and more laid-back than SC/FL golf markets — seafood, beach bars and The Wharf's nightlife fill the non-golf hours."
      ],
      airports: [
        {code:"PNS", name:"Pensacola International Airport", drive:"~45–60 min", primary:true,
          text:"The closest major airport, just across the Florida line, with the most regional flight choice."},
        {code:"MOB", name:"Mobile Regional Airport", drive:"~1 hr 15–20 min",
          text:"A secondary option; farther from the beach than PNS but sometimes useful for fares or connections."}
      ],
      driveNote: "Rent a car — courses, lodging and dining are spread across Gulf Shores, Orange Beach and, for the Eastern Shore courses, across Mobile Bay via the Foley Beach Express or I-10.",
      seasons: [
        {name:"Spring", months:"Mar – May", demand:"High (spring break + peak golf)", pricing:"Premium", text:"The best golf weather, but also spring-break beach crowds — book both golf and lodging early."},
        {name:"Fall", months:"Sep – Nov", demand:"High golf demand, lighter beach crowds", pricing:"Good value", text:"Warm Gulf water, fewer families once school is back in session, and comfortable golf temperatures — many consider this the best window."},
        {name:"Summer", months:"Jun – Aug", demand:"Highest (peak beach season)", pricing:"Premium lodging", text:"Hot, humid and the area's busiest, priciest season thanks to the beach crowd, even though golfers tee off early to beat the heat."},
        {name:"Winter", months:"Dec – Feb", demand:"Lowest", pricing:"Best value", text:"Mild winters keep golf playable year-round; occasional cold fronts, and the quietest, cheapest time to visit."}
      ],
      sources: [
        {label:"Wikipedia — Kiva Dunes", url:"https://en.wikipedia.org/wiki/Kiva_Dunes"},
        {label:"Gulf Shores & Orange Beach Tourism — Craft Farms Golf Resort (Arnold Palmer design)", url:"https://www.gulfshores.com/blog/craft-farms-golf-resort-arnold-palmer-design"},
        {label:"Golf Digest — Peninsula Golf & Racquet Club", url:"https://www.golfdigest.com/courses/al/peninsula-golf-and-racquet-club-marshlakes"},
        {label:"GolfPass — Rock Creek Golf Club", url:"https://www.golfpass.com/travel-advisor/courses/16017-rock-creek-golf-club"},
        {label:"Robert Trent Jones Golf Trail — Lakewood Club", url:"https://www.rtjgolf.com/lakewood"},
        {label:"Gulf Shores & Orange Beach Tourism — The Wharf", url:"https://www.gulfshores.com/things-to-do/the-wharf/"},
        {label:"Gulf Shores & Orange Beach Tourism — Seafood restaurants", url:"https://www.gulfshores.com/eatyourway/seafood.aspx"},
        {label:"Gulf Shores & Orange Beach Tourism — 32 miles of white-sand beaches", url:"https://www.gulfshores.com/beach-water-activities/beaches/32-miles-of-white-sand-beaches-video"},
        {label:"Original Oyster House — Gulf Shores location", url:"https://www.originaloysterhouse.com/gulf-shores-restaurant/"},
        {label:"Club & Resort Business — Gulf State Park golf course closure", url:"https://clubandresortbusiness.com/golf-course-at-alabamas-gulf-state-park-to-close-december-2/"}
      ]
    },
    "branson": {
      name: "Branson", dest: "Branson, MO", photo: "m_branson",
      region: "Missouri Ozarks",
      tagline: "Tiger Woods and Gary Player golf at Big Cedar Lodge, plus the Live Entertainment Capital of the World",
      coverage: "Big Cedar Lodge / Top of the Rock complex in Ridgedale and Hollister along Table Rock Lake, plus the city of Branson itself (Highway 76 and Branson Landing).",
      stats: [
        {v:"6", l:"Golf courses at the Big Cedar Lodge / Top of the Rock complex"}, {v:"50+", l:"Live-music and variety theaters in Branson"},
        {v:"#1", l:"Golf resort in the U.S. (Golf Digest readers, Big Cedar Lodge)"}, {v:"19", l:"Holes on Tiger Woods' Payne's Valley (incl. bonus par-3)"},
        {v:"~45–50 mi", l:"Springfield-Branson National Airport (SGF) to Branson"}, {v:"1959", l:"Table Rock Dam completed, creating Table Rock Lake"}
      ],
      highlights: [
        "Payne's Valley, designed by TGR Design (Tiger Woods), is Woods' first public golf course design and a tribute to Ozarks native and friend Payne Stewart.",
        "Buffalo Ridge Springs (Tom Fazio) and Ozarks National (Coore & Crenshaw) round out the championship lineup, with all three ranked among Golf Digest's and Golfweek's top public/resort courses.",
        "Three distinct par-3 courses — Top of the Rock (Jack Nicklaus, 9 holes), Mountain Top (Gary Player, 13-hole walking course, opened 2025) and Cliffhangers (Johnny Morris & JP Morris, 18 holes, opened 2025) — make short-course golf a signature of the trip.",
        "Branson itself is a one-of-a-kind non-golf draw: more than 50 live-music and variety theaters along Highway 76, billed by the city as the 'live music show capital of the world.'",
        "Table Rock Lake provides scenic backdrops for several holes and separate lake recreation (boating, fishing) for a non-golf day."
      ],
      marketNote: "This is a resort-driven market: almost all of the destination-caliber golf sits inside the Big Cedar Lodge / Top of the Rock complex owned by Bass Pro Shops founder Johnny Morris, with a second tier of local daily-fee courses in Branson proper. Branson Airport (BKG) has had no scheduled airline service since Sun Country ended its seasonal Minneapolis flights after the 2024 season, so Springfield-Branson National (SGF), about 45–50 miles north, is the practical airport. Official visitor-spending figures weren't found in a readily citable form, so they're left out for now.",
      zones: [
        {key:"bigcedar", name:"Big Cedar Lodge / Top of the Rock", towns:"Ridgedale, Hollister", vibe:"Premium",
          text:"The resort's own 6-course golf complex (Payne's Valley, Ozarks National, Buffalo Ridge Springs, Top of the Rock, Mountain Top, Cliffhangers), plus lodge rooms, cabins and lakeside dining on Table Rock Lake."},
        {key:"branson", name:"Branson / Highway 76", towns:"Branson, Branson Landing", vibe:"Value / Entertainment",
          text:"The theater strip and Branson Landing waterfront district, with local daily-fee courses (Pointe Royale, Thousand Hills, Holiday Hills) and dozens of restaurants and live shows within a short drive of the golf."}
      ],
      crowd: [
        "Buddy trips and multi-generational family groups drawn by the combination of nationally ranked golf and non-golf entertainment for spouses and kids.",
        "A rare destination where a trip can mix a Tiger Woods and Tom Fazio course with a country or Branson variety show the same night."
      ],
      airports: [
        {code:"SGF", name:"Springfield-Branson National Airport", drive:"~45–50 mi / about 1 hour", primary:true,
          text:"The reliable commercial airport for the market, with year-round service from several major carriers into Springfield, MO."},
        {code:"BKG", name:"Branson Airport", drive:"In Hollister, near Big Cedar Lodge",
          text:"Closer to the golf courses but has no scheduled passenger airline service as of late 2025 — Sun Country's seasonal Minneapolis flights ended after the 2024 season. Check current status before planning around it."}
      ],
      driveNote: "A rental car is effectively required. Big Cedar Lodge / Top of the Rock is in Ridgedale/Hollister, about 10 minutes south of downtown Branson, and Branson Landing and the Highway 76 theater strip are a short drive from the resort.",
      seasons: [
        {name:"Spring", months:"Apr – May", demand:"High", pricing:"Peak", text:"Mild Ozark Mountains weather and green courses; a popular window alongside the start of Branson's show season."},
        {name:"Fall", months:"Sep – Oct", demand:"High", pricing:"Peak", text:"Many consider fall the best golf window, with cooler temperatures and Ozark foliage; also Branson's busiest entertainment season."},
        {name:"Summer", months:"Jun – Aug", demand:"Moderate", pricing:"Standard", text:"Hot and humid typical of the Ozarks; early tee times recommended. Peak season for lake recreation on Table Rock Lake."},
        {name:"Winter", months:"Dec – Feb", demand:"Low", pricing:"Lowest / limited", text:"Golf season is shorter than in southern destinations; some courses reduce hours or close seasonally in cold weather. Check individual course status before booking."}
      ],
      sources: [
        {label:"Big Cedar Lodge — Golf", url:"https://bigcedar.com/golf/"},
        {label:"Big Cedar Lodge — Payne's Valley Course", url:"https://bigcedar.com/golf/paynes-valley-course/"},
        {label:"Big Cedar Lodge — Top of the Rock Course", url:"https://bigcedar.com/golf/top-of-the-rock-course/"},
        {label:"Big Cedar Lodge — Cliffhangers Golf Course", url:"https://bigcedar.com/golf/cliffhangers-golf-course/"},
        {label:"Golf.com — Ozarks National at Big Cedar Lodge", url:"https://golf.com/course/ozarks-national-big-cedar-lodge-golf-top-100-courses-you-can-play/"},
        {label:"Golf Course Architecture — Woods firm to design Stewart tribute course at Big Cedar Lodge", url:"https://www.golfcoursearchitecture.net/topics/renovation2/woods-firm-to-design-stewart-tribute-course-at-big-cedar-lodge"},
        {label:"Sports Business Journal — Gary Player course opens at Top of the Rock", url:"https://sbj.net/stories/gary-player-course-opens-at-top-of-the-rock,55316"},
        {label:"Wikipedia — Branson Airport", url:"https://en.wikipedia.org/wiki/Branson_Airport"},
        {label:"Wikipedia — Branson, Missouri", url:"https://en.wikipedia.org/wiki/Branson,_Missouri"},
        {label:"Westgate Resorts — 10 Golf Courses in Branson MO", url:"https://westgateresorts.com/blog/golf-courses-branson"},
        {label:"Westgate Resorts — Branson Landing Restaurants", url:"https://westgateresorts.com/blog/branson-landing-restaurants"},
        {label:"Big Cedar Lodge — Devil's Pool Restaurant", url:"https://bigcedar.com/dining/devils-pool"}
      ]
    },
    "bermuda": {
      name: "Bermuda", dest: "Bermuda", photo: "m_bermuda",
      region: "North Atlantic (British Overseas Territory)",
      tagline: "A short flight, a small island, and one of the PGA TOUR's most scenic stops",
      coverage: "The whole island by parish: Southampton (Port Royal, Turtle Hill), Tucker's Town/Hamilton Parish (Mid Ocean, Tucker's Point, Grotto Bay), St. George's (Five Forts), Warwick/Paget (Belmont Hills, Newstead), and Devonshire (Ocean View), all connected by a single main road.",
      stats: [
        {v:"7", l:"Golf courses currently operating on the island"}, {v:"~90 min", l:"Nonstop flight from New York (JFK/EWR)"},
        {v:"2019", l:"First year of the PGA TOUR's Bermuda Championship at Port Royal"}, {v:"1921", l:"Mid Ocean Club opens (C.B. Macdonald design)"},
        {v:"18", l:"Par-3 holes at Turtle Hill, Bermuda's executive course"}, {v:"#45", l:"Mid Ocean Club's Golf Digest ranking outside the U.S."}
      ],
      highlights: [
        "Port Royal Golf Course (Robert Trent Jones Sr.) is the island's famous public track and hosts the PGA TOUR's Butterfield Bermuda Championship every fall — a full PGA TOUR event, not a Champions Tour stop.",
        "The Mid Ocean Club, a 1921 Charles Blair Macdonald design later touched by Robert Trent Jones, is a private, members-only course with no public tee sheet — it's a bucket-list request through a member or a resort concierge, never a given.",
        "Five Forts Golf Club at The St. Regis Bermuda Resort (opened 2021, Robert Trent Jones Jr.) replaced the old St. George's Golf Club on the same ocean-view ridge at the island's east end.",
        "Turtle Hill's 18-hole par-3 course keeps playing golf next to the Fairmont Southampton even while the main hotel is mid-renovation ($550M project targeting a spring 2026 relaunch) — good for a quick, low-stakes group round.",
        "The whole island is about 21 square miles, so courses, hotels and dinner are all a short taxi or scooter ride apart."
      ],
      marketNote: "Bermuda is a genuinely small golf market — about seven courses total, not dozens — and one of the most expensive destinations in the world for lodging, dining and rental cars/mopeds. This is a short, scenic, pricey long-weekend trip, not a high-volume 36-holes-a-day buddy trip like the Carolinas or Myrtle Beach. Riddell's Bay Golf and Country Club, once a going concern, closed in 2016 and has not reopened, and the Fairmont Southampton hotel itself is closed for a major renovation until spring 2026 (its Turtle Hill course stays open).",
      zones: [
        {key:"southampton", name:"Southampton", towns:"Port Royal, Turtle Hill, south shore beaches", vibe:"Classic",
          text:"Home to Port Royal Golf Course and the par-3 Turtle Hill course next to the (currently renovating) Fairmont Southampton. Close to the pink-sand south shore beaches."},
        {key:"eastend", name:"Tucker's Town & St. George's", towns:"Tucker's Town, Hamilton Parish, St. George's", vibe:"Premium",
          text:"The Mid Ocean Club and Tucker's Point Golf Club sit around Rosewood Bermuda; Five Forts Golf Club and the historic Town of St. George's are a short drive further east."},
        {key:"central", name:"Warwick, Paget & Devonshire", towns:"Warwick, Paget, Devonshire, Hamilton", vibe:"Value",
          text:"Belmont Hills Golf Club and the 9-hole Ocean View Golf Course are the best-value rounds, both a short ride from Hamilton's restaurants and bars."}
      ],
      crowd: [
        "Small groups of golfers who want a short, scenic international trip rather than a 36-hole-a-day marathon — this is a long weekend, not a week-long golf marathon.",
        "Expect higher per-round and per-night costs than almost any U.S. golf market; budget accordingly and book Port Royal tee times and PGA TOUR week hotel rooms well in advance."
      ],
      airports: [
        {code:"BDA", name:"L.F. Wade International Airport", drive:"Central, ~20-30 min to most courses", primary:true,
          text:"The island's only airport. Nonstop flights of roughly 90 minutes from New York (JFK/EWR/LGA), under 2 hours from Boston, and under 3 hours from Philadelphia, Baltimore, Charlotte, Miami, Atlanta and several other East Coast cities on American, Delta, JetBlue, United and BermudAir."}
      ],
      driveNote: "There's one main road looping the island and taxis/scooters/mopeds are the normal way to get around — most visitors don't rent a car. Budget 20-40 minutes between parishes depending on traffic.",
      seasons: [
        {name:"Fall (PGA TOUR week)", months:"Late Oct – early Nov", demand:"Highest (Butterfield Bermuda Championship at Port Royal)", pricing:"Premium, book months ahead", text:"The PGA TOUR comes to town and hotel rooms/tee times get tight; still warm and pleasant for golf."},
        {name:"Late spring", months:"May – Jun", demand:"High", pricing:"Premium", text:"Warm, dry, and before peak summer humidity — one of the best stretches for golf."},
        {name:"Summer", months:"Jul – Sep", demand:"High (beach season)", pricing:"Premium", text:"Hot, humid, and the start of hurricane season (peak Aug-Oct); book refundable rates."},
        {name:"Winter/early spring", months:"Dec – Apr", demand:"Lower", pricing:"Best value", text:"Cooler and windier (50s-60s°F, can get too cool/windy for comfortable golf some days), with the best hotel rates of the year."}
      ],
      sources: [
        {label:"Bermuda Tourism Authority — Bermuda's award-winning golf courses", url:"https://www.gotobermuda.com/inspiration/article/bermudas-award-winning-golf-courses"},
        {label:"PGA TOUR — Butterfield Bermuda Championship, Port Royal course overview", url:"https://www.pgatour.com/article/news/latest/2026/10/20/butterfield-bermuda-championship-port-royal-golf-course-course-overview-southampton"},
        {label:"Wikipedia — Mid Ocean Club", url:"https://en.wikipedia.org/wiki/Mid_Ocean_Club"},
        {label:"Royal Gazette — Five Forts Golf Club to open in St George's in May (2021)", url:"https://royalgazette.com/golf/sport/article/20210305/five-forts-golf-club-to-open-in-st-georges-in-may"},
        {label:"GolfPass — Riddell's Bay Golf and Country Club closes on Bermuda", url:"https://www.golfpass.com/travel-advisor/articles/popular-riddells-bay-golf-and-country-club-closes-on-bermuda"},
        {label:"Caribbean Journal — Fairmont Southampton $550M redevelopment, spring 2026 reopening", url:"https://www.caribjournal.com/2025/10/29/bermuda-fairmont-550/"},
        {label:"Bermuda Tourism Authority — Getting to Bermuda (flight times/origins)", url:"https://gotobermuda.com/plan/getting-to-bermuda"},
        {label:"Bermuda Tourism Authority — Owning a Vacation Rental in Bermuda (licensing)", url:"https://gotobermuda.com/bta/vacation-rentals"}
      ]
    },
    "bahamas": {
      photo: "m_bahamas",
      name: "The Bahamas", dest: "Nassau & Paradise Island, Bahamas",
      region: "Nassau, Paradise Island & the Out Islands",
      tagline: "Three championship courses on one island, a short flight from the East Coast",
      coverage: "Built around New Providence (Nassau) and Paradise Island, where Albany, Royal Blue at Baha Mar and The Ocean Club course are all within about a half-hour drive. Also lists the golf on Abaco, Grand Bahama and Exuma, which each need a separate flight.",
      stats: [
        {v:"3", l:"Championship courses on New Providence and Paradise Island"}, {v:"7,400 yds", l:"Albany, an Ernie Els design (par 72)"},
        {v:"Par 72", l:"Royal Blue at Baha Mar, a Jack Nicklaus Signature course"}, {v:"7,100+ yds", l:"The Ocean Club course on Paradise Island (Tom Weiskopf)"},
        {v:"60 days", l:"How far ahead The Ocean Club takes tee times"}, {v:"Weekends", l:"Only days Grand Bahama's last course was open (late 2025)"}
      ],
      highlights: [
        "Albany is the Ernie Els course on New Providence's south coast that hosts the PGA TOUR's Hero World Challenge. Most of Albany's villas and residences rent by the night; contact Albany about tee times.",
        "Royal Blue at Baha Mar on Cable Beach is Jack Nicklaus's Signature course in The Bahamas, a par 72 that Baha Mar calls the country's #1-ranked course. Afternoon rates are cheaper.",
        "The Ocean Club Golf Course is Tom Weiskopf's par 72 on the tip of Paradise Island. Atlantis and The Ocean Club guests book through the resort; tee times open 60 days out.",
        "The Swimming Pig at Baha Mar is an upscale English-style pub with burgers, conch and draft beer, open from 7am until 2am on weekdays and 4am on weekends.",
        "For a night out like a local, the Arawak Cay Fish Fry is a row of Bahamian seafood shacks just west of downtown."
      ],
      marketNote: "The Bahamas is a resort-golf trip, not a 36-holes-a-day market: three top courses on New Providence, at resort prices. Confirm tee times and non-guest access directly with each course before you book. Out-island golf has changed a lot: Sandals Emerald Bay on Exuma closed in August 2024 to be rebuilt as Beaches Exuma (target end of 2027), and Grand Bahama was down to one working course on weekends only in late 2025. Lyford Cay and Baker's Bay are private (members and their guests only).",
      zones: [
        {key:"cable", name:"Cable Beach & Baha Mar", towns:"Cable Beach, west of downtown Nassau", vibe:"Premium",
          text:"Baha Mar's three hotels share Royal Blue, a casino and the most restaurants in one place, including The Swimming Pig and Marcus Fish + Chop House."},
        {key:"southwest", name:"Albany & southwest New Providence", towns:"Albany, Adelaide, Lyford Cay", vibe:"Premium",
          text:"Albany's marina, villas and Ernie Els course sit on the quiet south coast near the airport. Lyford Cay next door is private."},
        {key:"paradise", name:"Paradise Island & downtown", towns:"Paradise Island, downtown Nassau", vibe:"Classic",
          text:"Atlantis and The Ocean Club share Paradise Island with The Ocean Club course; downtown Nassau (Graycliff, Café Matisse, Arawak Cay) is just across the bridge."}
      ],
      crowd: [
        "Groups who want a warm-weather long weekend with three strong courses and resort amenities, rather than maximum holes per day.",
        "Budget for resort pricing on rooms, green fees and dinners, and book Royal Blue and The Ocean Club early in winter."
      ],
      airports: [
        {code:"NAS", name:"Lynden Pindling International Airport (Nassau)", drive:"About 15-30 min to Albany, Baha Mar and Paradise Island", primary:true,
          text:"The main gateway, with nonstop flights from many U.S. East Coast cities."},
        {code:"GGT", name:"Exuma International Airport", drive:"Exuma only",
          text:"For Exuma; served from Nassau, Miami, Fort Lauderdale, Atlanta, Charlotte and Toronto."}
      ],
      driveNote: "Albany, Baha Mar and Paradise Island are all on or next to New Providence, so every course is a short taxi ride. Abaco, Grand Bahama and Exuma need a separate flight.",
      seasons: [
        {name:"Winter", months:"Dec – Apr", demand:"Highest", pricing:"Premium", text:"Peak season with the most comfortable golf weather; book courses and rooms early. The Ocean Club course closes in mid-January for a Korn Ferry Tour event."},
        {name:"Late spring", months:"May – early Jun", demand:"Moderate", pricing:"Better value", text:"Warmer, and rates start to come down before summer."},
        {name:"Summer & fall", months:"Jun – Nov", demand:"Lower", pricing:"Best value", text:"Hot and humid, and the Atlantic hurricane season runs June through November; book refundable rates."}
      ],
      sources: [
        {label:"Albany — Golf", url:"https://www.albanybahamas.com/golf/"},
        {label:"Baha Mar — Royal Blue Golf", url:"https://bahamar.com/golf/"},
        {label:"Four Seasons — The Ocean Club golf", url:"https://www.fourseasons.com/oceanclub/services_and_amenities/golf/"},
        {label:"Atlantis — Golf", url:"https://www.atlantisbahamas.com/things-to-do/golf"},
        {label:"Baha Mar — The Swimming Pig", url:"https://bahamar.com/the-swimming-pig/"},
        {label:"Sandals — The 10 best golf courses in The Bahamas", url:"https://www.sandals.com/blog/best-golf-courses-bahamas/"},
        {label:"The Tribune — Grand Bahama golf down to one course on weekends (Nov 2025)", url:"https://tribune242.com/news/2025/nov/28/winter-residents-launch-petition-over-golf-crisis-as-last-gb-course-cuts-hours"},
        {label:"Caribbean Mag — Beaches Exuma (Sandals Emerald Bay closed Aug 2024)", url:"https://caribbeanmag.com/beaches-exuma-everything-we-know-new-family-resort-bahamas/"},
        {label:"The Infatuation — Best restaurants in Nassau", url:"https://www.theinfatuation.com/nassau/guides/best-restaurants-nassau-bahamas"},
        {label:"Nassau Paradise Island — Best restaurants", url:"https://www.nassauparadiseisland.com/best-nassau-paradise-island-restaurants"},
        {label:"GOLF.com — Albany, Top 100 golf resorts", url:"https://golf.com/resorts/albany-resort-top-100-golf-resorts-2023/"}
      ]
    }
  };
  // Other place names that belong to a guide's market (towns inside it,
  // nicknames, airports). Checked after the guide keys themselves.
  var MARKET_ALIASES = {
    "bluffton":"hilton head", "hhi":"hilton head", "sea pines":"hilton head", "daufuskie":"hilton head",
    "southern pines":"pinehurst", "aberdeen":"pinehurst", "sandhills":"pinehurst", "moore county":"pinehurst",
    "paradise valley":"scottsdale", "carefree":"scottsdale", "fountain hills":"scottsdale",
    "kissimmee":"orlando", "lake buena vista":"orlando", "championsgate":"orlando", "champions gate":"orlando", "reunion":"orlando", "celebration":"orlando", "winter park":"orlando", "winter garden":"orlando", "lake nona":"orlando",
    "mesa":"phoenix", "gilbert":"phoenix", "chandler":"phoenix", "tempe":"phoenix", "gold canyon":"phoenix", "apache junction":"phoenix", "east valley":"phoenix",
    "monterey":"pebble beach", "carmel":"pebble beach", "carmel-by-the-sea":"pebble beach", "carmel valley":"pebble beach", "pacific grove":"pebble beach", "17-mile drive":"pebble beach", "monterey peninsula":"pebble beach",
    "bandon":"bandon dunes", "north bend":"bandon dunes", "coos bay":"bandon dunes", "pacific dunes":"bandon dunes", "sheep ranch":"bandon dunes",
    "la quinta":"palm springs", "indian wells":"palm springs", "palm desert":"palm springs", "rancho mirage":"palm springs", "coachella valley":"palm springs", "indio":"palm springs", "pga west":"palm springs", "psp":"palm springs",
    "vegas":"las vegas", "the strip":"las vegas", "las vegas strip":"las vegas", "summerlin":"las vegas", "henderson":"las vegas", "lake las vegas":"las vegas", "boulder city":"las vegas", "paradise nv":"las vegas",
    "kiawah":"kiawah island", "the ocean course":"kiawah island", "johns island":"kiawah island", "seabrook island":"kiawah island", "charleston golf":"kiawah island",
    "st simons":"sea island", "st. simons island":"sea island", "st simons island":"sea island", "jekyll island":"sea island", "golden isles":"sea island", "brunswick":"sea island",
    "reynolds plantation":"reynolds lake oconee", "lake oconee":"reynolds lake oconee", "greensboro ga":"reynolds lake oconee", "ritz-carlton reynolds":"reynolds lake oconee",
    "torrey pines":"san diego", "la jolla":"san diego", "gaslamp":"san diego", "carlsbad":"san diego", "coronado":"san diego", "poway":"san diego", "rancho santa fe":"san diego", "socal":"san diego",
    "barton creek":"austin", "lakeway":"austin", "bee cave":"austin", "bastrop":"austin", "lost pines":"austin", "round rock":"austin", "steiner ranch":"austin", "driftwood":"austin", "hill country":"austin", "6th street":"austin", "rainey street":"austin",
    "san antonio tx":"san antonio", "tpc san antonio":"san antonio", "la cantera":"san antonio", "hill country tx":"san antonio", "alamo city":"san antonio",
    "emerald coast":"destin", "miramar beach":"destin", "sandestin":"destin", "30a":"destin", "seaside":"destin", "rosemary beach":"destin", "fort walton beach":"destin",
    "bonita springs":"naples", "bonita bay":"naples", "tiburon":"naples", "fifth avenue south":"naples", "paradise coast":"naples", "collier county":"naples",
    "pga national":"palm beach gardens", "pga national resort":"palm beach gardens", "jupiter fl":"palm beach gardens", "jupiter florida":"palm beach gardens", "north palm beach":"palm beach gardens", "rosemary square":"palm beach gardens", "cityplace":"palm beach gardens", "abacoa":"palm beach gardens", "pbg":"palm beach gardens",
    "pga village":"port st lucie", "pga golf club":"port st lucie", "st lucie west":"port st lucie", "tradition fl":"port st lucie", "stuart fl":"port st lucie", "jensen beach":"port st lucie", "treasure coast":"port st lucie", "port st. lucie":"port st lucie", "st. lucie west":"port st lucie", "st. lucie county":"port st lucie",
    "oro valley":"tucson", "dove mountain":"tucson", "marana":"tucson", "marana az":"tucson", "starr pass":"tucson", "catalina foothills":"tucson", "casino del sol":"tucson", "tus":"tucson",
    "colonial williamsburg":"williamsburg", "kingsmill":"williamsburg", "james city county":"williamsburg",
    "yorktown va":"williamsburg", "ford's colony":"williamsburg", "fords colony":"williamsburg",
    "golden horseshoe":"williamsburg", "historic triangle":"williamsburg", "new kent va":"williamsburg",
    "royal new kent":"williamsburg", "jamestown va":"williamsburg",
    "orange beach":"gulf shores", "the wharf al":"gulf shores", "fairhope al":"gulf shores", "point clear":"gulf shores", "foley al":"gulf shores", "fort morgan":"gulf shores", "kiva dunes":"gulf shores",
    "big cedar lodge":"branson", "big cedar":"branson", "table rock lake":"branson", "ozark mountains":"branson", "ozarks":"branson", "top of the rock":"branson", "ridgedale":"branson", "hollister mo":"branson",
    "hamilton bermuda":"bermuda", "st georges bermuda":"bermuda", "st. george's bermuda":"bermuda", "southampton bermuda":"bermuda", "tuckers town":"bermuda", "tucker's town":"bermuda", "warwick bermuda":"bermuda", "bda":"bermuda", "l.f. wade international":"bermuda", "nassau, bahamas":"bahamas", "nassau bahamas":"bahamas", "paradise island":"bahamas", "new providence":"bahamas", "baha mar":"bahamas", "cable beach":"bahamas", "albany bahamas":"bahamas", "exuma":"bahamas", "abaco":"bahamas", "grand bahama":"bahamas", "freeport bahamas":"bahamas", "nassau":"bahamas"
  };
  function resolveMarketKey(destination){
    var d = normalizeDestination(destination || "").toLowerCase();
    if(!d) return null;
    for(var k in MARKET_PROFILES){ if(d.indexOf(k) !== -1) return k; }
    for(var a in MARKET_ALIASES){ if(d.indexOf(a) !== -1) return MARKET_ALIASES[a]; }
    return null;
  }
  function templateMarket(t){ return t.market || "myrtle beach"; }
  function templatesForMarket(key){
    return TRIP_TEMPLATES.filter(function(t){ return templateMarket(t) === key; });
  }
  // Template cards for a destination: just that market's when it has a
  // guide, otherwise every market's, grouped under a small heading each.
  function templateListHtml(destination, cardFn){
    var key = resolveMarketKey(destination);
    if(key && templatesForMarket(key).length) return templatesForMarket(key).map(cardFn).join("");
    var html = "";
    for(var k in MARKET_PROFILES){
      var list = templatesForMarket(k);
      if(!list.length) continue;
      html += '<div class="tpl-group">' + esc(MARKET_PROFILES[k].name) + '</div>' + list.map(cardFn).join("");
    }
    return html;
  }
  // Returns the market profile for a destination string (typed, saved or
  // searched), or null. "North Myrtle Beach" etc. still resolve to the
  // Myrtle Beach profile since it covers the whole Grand Strand.
  function marketProfileFor(destination){
    var k = resolveMarketKey(destination);
    return k ? MARKET_PROFILES[k] : null;
  }

  function destinationCategories(destination){
    var k = resolveMarketKey(destination);
    if(k) return COURSE_DIRECTORIES.filter(function(entry){ return entry.matches === k; })[0] || null;
    var d = normalizeDestination(destination || "").toLowerCase();
    if(!d) return null;
    return COURSE_DIRECTORIES.filter(function(entry){ return d.indexOf(entry.matches) !== -1; })[0] || null;
  }
  // The three preset destination-poll questions, each tied to one of the
  // curated COURSE_DIRECTORIES lists so the poll's option-picker can offer
  // real, named places for the trip's destination instead of a blank text
  // box. `plural` is just for the "no list yet" message.
  var POLL_QUESTIONS = [
    {key: "play", question: "Where should we play?", listKey: "courses", plural: "golf courses"},
    {key: "eat", question: "Where should we eat?", listKey: "restaurants", plural: "restaurants"},
    {key: "stay", question: "Where should we stay?", listKey: "lodging", plural: "lodging"}
  ];
  function pollQuestionByKey(key){
    return POLL_QUESTIONS.filter(function(q){ return q.key === key; })[0] || null;
  }
  // Returns the curated {name,url} list for a poll question's category, for
  // this trip's destination — or null if that destination has no curated
  // directory yet (e.g. anywhere outside Myrtle Beach today), so callers can
  // fall back to plain manual entry.
  function pollQuestionOptions(trip, qConf){
    if(!qConf) return null;
    var cats = destinationCategories(trip && trip.destination);
    if(!cats) return null;
    var list = cats[qConf.listKey];
    return (list && list.length) ? list : null;
  }
  // Live search links for short-term rentals (Airbnb / VRBO), built from the
  // trip's own destination — unlike the curated hotel directory above,
  // these work for ANY destination since they're just a deep link to that
  // platform's real, live search, not a fixed list we maintain. Verified
  // URL patterns: both sites accept a plain free-text location query and
  // resolve it correctly; neither reliably honors guessed checkin/checkout
  // query params (tested and silently ignored), so dates aren't pre-filled
  // — the item title says the trip dates instead, and whoever clicks
  // through picks those dates on the real site in one extra step.
  function rentalSearchOptions(trip){
    if(!trip || !trip.destination) return null;
    var dest = normalizeDestination(trip.destination);
    var destEnc = encodeURIComponent(dest);
    var whenSuffix = fmtDateRange(trip.startDate, trip.endDate);
    whenSuffix = (whenSuffix && whenSuffix !== "Dates TBD") ? (" (" + whenSuffix + ")") : "";
    return [
      {name: "Airbnb rentals near " + dest + whenSuffix, url: "https://www.airbnb.com/s/homes?query=" + destEnc},
      {name: "Vrbo rentals near " + dest + whenSuffix, url: "https://www.vrbo.com/search?destination=" + destEnc}
    ];
  }
  // A quick-pick <select> that drops its chosen place straight into the
  // day's "What's happening" title field (and stashes its URL in a hidden
  // field so addItem() can attach it), then resets itself so it can be
  // used again for the next item. Returns "" when there's nothing to offer.
  function quickPickSelect(dayId, idSuffix, label, options, category, prefix){
    if(!options || options.length === 0) return "";
    // prefix "edititem" (with the item's id passed as dayId) points the
    // picker at an existing item's edit form instead of the add form.
    var pf = prefix || "newitem";
    // idSuffix names the DOM element (must be unique per day) and, unless
    // a distinct `category` is passed, also doubles as the item's category
    // tag — used by the Overview tab to tell a golf-course item apart from
    // a restaurant or lodging one (to show that day's game(s) next to the
    // course only). Vacation-rental picks pass idSuffix "rental" (so its
    // <select> doesn't collide with the curated Lodging one) but category
    // "lodging", since a rental is still a place to stay.
    var cat = category || idSuffix;
    return '<select class="field" style="flex:1 1 100%;" id="' + pf + '-' + idSuffix + '-' + dayId + '" ' +
      'onchange="var t=document.getElementById(\'' + pf + '-title-' + dayId + '\'); var u=document.getElementById(\'' + pf + '-url-' + dayId + '\'); var c=document.getElementById(\'' + pf + '-category-' + dayId + '\'); var opt=this.options[this.selectedIndex]; if(t && this.value){ t.value = this.value; if(u){ u.value = opt.getAttribute(\'data-url\') || \'\'; } if(c){ c.value = opt.getAttribute(\'data-category\') || \'\'; } t.focus(); } this.selectedIndex=0;">' +
      '<option value="">' + esc(label) + '</option>' +
      options.map(function(o){
        var opt = function(x){ return '<option value="' + esc(x.name) + '" data-url="' + esc(x.url) + '" data-category="' + esc(cat) + '">' + esc(x.name) + '</option>'; };
        return o.items ? (o.items.length ? '<optgroup label="' + esc(o.groupLabel) + '">' + o.items.map(opt).join("") + '</optgroup>' : '') : opt(o);
      }).join("") +
      '</select>';
  }
  // Lodging = hotels and resorts from the destination guide, plus live
  // Airbnb and Vrbo searches for the trip's dates, in one list.
  function lodgingPickSelect(dayId, destCats, trip, prefix){
    var groups = [];
    if(destCats && destCats.lodging && destCats.lodging.length) groups.push({groupLabel: "Hotels & resorts", items: destCats.lodging});
    var rentals = trip ? rentalSearchOptions(trip) : null;
    if(rentals && rentals.length) groups.push({groupLabel: "Vacation rentals (Airbnb, Vrbo)", items: rentals});
    if(!groups.length) return "";
    return quickPickSelect(dayId, "lodging", "Lodging", groups, "lodging", prefix);
  }
  // "Other": anything that isn't golf, food or a place to stay (a concert,
  // a fishing charter, a game). Picking a type fills in "What's happening"
  // and jumps to Location so they can type the place themselves.
  var OTHER_KINDS = ["Concert / live music", "Show or event", "Sporting event", "Fishing or boat charter", "Bar / nightlife", "Spa", "Sightseeing / tour", "Travel / transportation"];
  function otherPickSelect(dayId, prefix){
    var pf = prefix || "newitem";
    var js = "var w=document.getElementById('" + pf + "-what-" + dayId + "'); var t=document.getElementById('" + pf + "-title-" + dayId + "'); var u=document.getElementById('" + pf + "-url-" + dayId + "'); var c=document.getElementById('" + pf + "-category-" + dayId + "');" +
      " if(u){u.value='';} if(c){c.value='event';}" +
      " if(this.value==='__own'){ if(w){ w.focus(); } } else if(this.value){ if(w){ w.value=this.value; } if(t){ t.placeholder='Type the place, e.g. the venue name'; t.focus(); } }" +
      " this.selectedIndex=0;";
    return '<select class="field" style="flex:1 1 100%;" id="' + pf + '-other-' + dayId + '" onchange="' + js + '">' +
      '<option value="">Other (music, events, anything else)</option>' +
      OTHER_KINDS.map(function(k){ return '<option value="' + esc(k) + '">' + esc(k) + '</option>'; }).join("") +
      '<option value="__own">Something else: type your own</option>' +
      '</select>';
  }

  // ---------- golf gambling games reference ----------
  // Static, curated content — rules for these classic formats are stable
  // and well-known, so this ships as data rather than an AI call. Exact
  // house rules vary by group; the tab says so.
  var GOLF_GAMES = [
    {id:"nassau", name:"Nassau", tag:"Match Play", rules:"Three bets in one: low score wins the front nine, the back nine, and the overall 18 — each settled separately. Groups often add “presses”: a new bet starting when a player or team falls 2 down, running to the end of that nine."},
    {id:"skins", name:"Skins", tag:"Stroke Play", rules:"Every hole is worth a skin (a set dollar amount). The lowest score on the hole wins the skin outright; if two or more players tie for low, the skin carries over and stacks onto the next hole."},
    {id:"wolf", name:"Wolf", tag:"Rotating Team", rules:"Tee order rotates who's the “Wolf” each hole. After watching the other three drives, the Wolf either picks a partner for that hole or goes it alone as a “Lone Wolf” for double points. Best-ball score between the two sides decides the hole."},
    {id:"bbb", name:"Bingo Bango Bongo", tag:"Points", rules:"Three points per hole: first ball on the green (“Bingo”), closest to the pin once everyone's on the green (“Bango”), and first ball in the hole (“Bongo”). Rewards more than just low score, which helps level mixed-skill groups."},
    {id:"vegas", name:"The Brownie Game", tag:"2v2 Team", rules:"Two-person teams. On each hole, partners' scores make a two-digit number with the lower score first (a 4 and a 5 is 45). The lower team number wins the hole by the difference in points (45 vs 56 = 11 points). If either player on a team 3-putts, that team's number flips to the higher score first (45 becomes 54). Usually played for a nickel or a dime a point, and it adds up fast."},
    {id:"stableford", name:"Stableford", tag:"Points", rules:"Points instead of strokes: for example eagle or better = 4, birdie = 3, par = 2, bogey = 1, double bogey or worse = 0 (exact values vary by group). Highest total points wins — a blow-up hole barely hurts, so it rewards aggressive play."},
    {id:"matchplay", name:"Match Play", tag:"Head-to-Head", rules:"Decided hole by hole instead of by total strokes: win, lose, or halve each hole. Whoever gets more holes ahead than there are holes left wins the match outright, sometimes before the 18th."},
    {id:"bestball", name:"Best Ball", tag:"Team", rules:"Teams of two (or more) each play their own ball all the way in, and the team's score for the hole is just the better of the partners' scores. A steady, low-pressure team format."},
    {id:"scramble", name:"Scramble", tag:"Team", rules:"Everyone on the team tees off, the group picks the best shot, and all players hit their next shot from that spot — repeat until it's holed. Great for a mixed-skill foursome since one hot shot can carry the team."},
    {id:"chapman", name:"Chapman (Pinehurst)", tag:"2-Man Team", rules:"Both partners tee off, then each hits the other partner's ball for the second shot. The team picks the better result and plays alternate shot (one ball, taking turns) the rest of the way in."},
    {id:"rabbit", name:"Rabbit", tag:"Running Bet", rules:"A running one-hole bet: whoever wins a hole outright (no tie) “catches the rabbit” and holds it until someone else wins a hole outright. Whoever holds the rabbit at the checkpoint — end of 9, end of 18 — wins that segment's pot."},
    {id:"snake", name:"Snake", tag:"Penalty Bet", rules:"Whoever three-putts (or worse) first is “holdin' the snake.” It passes to the next player who three-putts, and whoever is stuck holding it at the end of the round pays the pot."},
    {id:"hammer", name:"Hammer", tag:"Press / Add-On", rules:"Any player can “throw the hammer” mid-hole to double the bet. The other side can accept and keep playing for double, or duck and concede the hole at its current value — stakes can escalate fast if hammers keep flying."},
    {id:"sixes", name:"Sixes", tag:"Rotating Team", rules:"A foursome splits into new two-man teams every six holes, so across 18 holes everyone partners with everyone once. Points or money are settled separately for each six-hole segment."},
    {id:"quota", name:"Quota", tag:"Points", rules:"Each player gets a personal point quota based on handicap (a common formula is age plus handicap, but groups vary). Earn Stableford-style points each hole and try to beat your own quota — a good leveler for mixed-handicap groups."},
    {id:"trash", name:"Trash (Garbage)", tag:"Side Bets", rules:"A grab bag of small side bets stacked on top of whatever main game you're playing: greenies (closest to the pin on a par 3, must still make par), sandies (up-and-down out of a bunker), barkies (hit a tree and still make par), and similar — each worth a set amount."},
    {id:"umbrella", name:"Umbrella", tag:"4-Man Team", rules:"A four-player team format where only the best two of the four scores count on each hole. Which two scores count can rotate by hole or be chosen after the hole — settle your group's exact version before teeing off."},
    {id:"string", name:"String", tag:"Handicap Aid", rules:"Each player starts the round with a length of string (or a set number of “gimme” inches) to spend on conceded putts, a mulligan off the tee, or nudging the ball out of trouble. Once the string runs out, no more freebies."}
  ];

  // ---------- icons ----------
  var ICONS = {
    back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 21s7-6.2 7-11.5A7 7 0 105 9.5C5 14.8 12 21 12 21z" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round"/><circle cx="12" cy="9.5" r="2.3" stroke="currentColor" stroke-width="1.7" fill="none"/></svg>',
    cal: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="4" y="5.5" width="16" height="14" rx="2" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M4 10h16M8 3.5v3M16 3.5v3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M3.5 19c1-3.2 3-4.8 5.5-4.8s4.5 1.6 5.5 4.8" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="16.5" cy="9" r="2.4" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M15 14.6c1.9.3 3.3 1.7 4 4.4" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>',
    list: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 19V10M12 19V5M19 19v-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    plus: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    trash: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 7h14M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m-9 0l1 12a1 1 0 001 1h6a1 1 0 001-1l1-12" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    edit: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M4 20h4L18.5 9.5a2.121 2.121 0 00-3-3L5 17v3z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.5 8l2.5 2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    check: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M4 12l6 6L20 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    link: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 15l6-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M11 6l1-1a4 4 0 015.7 5.7l-1.4 1.4M13 18l-1 1a4 4 0 01-5.7-5.7l1.4-1.4" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>',
    flag: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 21V4h13l-2.5 4L17 12H4" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/></svg>',
    chat: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 5h16v11H9l-4 4V5z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/></svg>',
    vote: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M8.5 12.5l2.2 2.2L16 9.5" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    dice: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3.5" y="3.5" width="17" height="17" rx="4" stroke="currentColor" stroke-width="1.6" fill="none"/><circle cx="8.2" cy="8.2" r="1.15" fill="currentColor"/><circle cx="15.8" cy="8.2" r="1.15" fill="currentColor"/><circle cx="12" cy="12" r="1.15" fill="currentColor"/><circle cx="8.2" cy="15.8" r="1.15" fill="currentColor"/><circle cx="15.8" cy="15.8" r="1.15" fill="currentColor"/></svg>',
    camera: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 8.5A1.5 1.5 0 015.5 7h2.2l1.5-2h5.6l1.5 2h2.2A1.5 1.5 0 0120 8.5v9a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 014 17.5v-9z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.4" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>',
    shirt: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M8.5 3.5L4 6l-1.5 4.5 3.2 1.2V20.5h12.6V11.7l3.2-1.2L20 6l-4.5-2.5c-.6 1.6-2 2.6-3.5 2.6s-2.9-1-3.5-2.6z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    share: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 15V4M8 7.5L12 3.5l4 4M6 11H5a1.5 1.5 0 00-1.5 1.5v7A1.5 1.5 0 005 21h14a1.5 1.5 0 001.5-1.5v-7A1.5 1.5 0 0019 11h-1" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chevron: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    money: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="2.5" y="6" width="19" height="12" rx="2.2" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="2.8" stroke="currentColor" stroke-width="1.7"/><path d="M6 9.5v5M18 9.5v5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    trophy: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M7 4h10v4.5A5 5 0 0112 13.5 5 5 0 017 8.5V4z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/><path d="M7 5.5H4a1 1 0 00-1 1v1a3.5 3.5 0 003.5 3.5M17 5.5h3a1 1 0 011 1v1a3.5 3.5 0 01-3.5 3.5" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M12 13.5V17m-3 3.5h6M9 20.5c0-2 1-3 3-3s3 1 3 3" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    // Small golf-flag glyph used as the per-hole Caddie Notes toggle in the
    // scorecard grid — same mark as `flag` above, sized down to sit inline
    // in a compact scorecard row instead of the full-size nav/hero usage.
    flagSm: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M4 21V4h13l-2.5 4L17 12H4" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linejoin="round"/></svg>',
    // Folded-map glyph for the Itinerary day's "View map" toggle — kept
    // visually distinct from the single map-`pin` mark above.
    map: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 4l-5 2v14l5-2 6 2 5-2V4l-5 2-6-2z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/><path d="M9 4v14M15 6v14" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>',
    // Medal glyph for the Trip Recap tile/card — a ribboned medal, kept
    // visually distinct from the Leaderboard tile's `trophy` mark.
    medal: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M8 3L5.5 9.5 9 11M16 3l2.5 6.5L15 11" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="15" r="6" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M12 11.8l1.05 2.13 2.35.34-1.7 1.66.4 2.34L12 17.15l-2.1 1.12.4-2.34-1.7-1.66 2.35-.34z" fill="currentColor"/></svg>',
    // Wallet glyph for the Budget tile/card — kept visually distinct from
    // the Settle Up tab's `money` mark (a bill + coin) above.
    wallet: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3.5 7.3A2 2 0 015.5 5.3h13A2 2 0 0120.5 7.3v9.4a2 2 0 01-2 2h-13a2 2 0 01-2-2v-9.4z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/><path d="M3.5 10.6h17" stroke="currentColor" stroke-width="1.6"/><circle cx="16.3" cy="13.8" r="1.3" fill="currentColor"/></svg>'
  };

  // ---------- state ----------
  var state = {
    view: "home",          // home | create | trip | market
    tripId: null,
    tripTab: "overview",   // overview | itinerary | vote | chat | members
    profile: storage_get("golftripos_profile"), // {uid,name}
    trips: [],
    tripsLoaded: false,
    currentTrip: null,
    dbError: null,
    joinPromptFor: null,   // "trip:<id>:<rsvp>" | "chat:<id>" | "create" | "generic" | null
    pendingJoinAfterCreate: false,
    justCopied: false,
    pollDraftQuestion: "",
    pollDraftQuestionKey: "",  // "play" | "eat" | "stay" | "" — picks one of POLL_QUESTIONS
    pollDraftOptions: [],   // strings, composed before the poll is created
    pollError: null,
    messages: [],
    messagesLoaded: false,
    messagesTripId: null,
    chatInput: "",
    exploreDestination: "",
    exploreLoading: false,
    exploreError: null,
    exploreResults: null,  // {destination, courses, lodging, restaurants: [{name,type,note}]}
    explorePlace: null,    // {cat, idx} of the Get Inspired card whose detail sheet is open, or null
    marketKey: null,       // MARKET_PROFILES key shown by the "market" view
    marketBack: null,      // {view, tripId} to return to when leaving the market guide
    createTemplate: "",    // TRIP_TEMPLATES id picked on the Create Trip screen, or ""
    templateApplying: false,
    expandedGameId: null,
    openAddItemFor: null,   // dayId whose "+ Add item" form is open, or null
    editingItem: null,      // {dayId, itemId} of the item being edited inline, or null
    addMemberOpen: false,   // whether the Members tab's "+ Add member" form is open
    editingMember: null,    // uid of the member being edited inline, or null
    openScorecardFor: null, // {dayId, uid} whose 18-hole scorecard panel is expanded, or null
    openNoteForHole: null,  // {dayId, hole} whose "add a caddie note" mini-form is open, or null
    openMapFor: null,       // dayId whose trip map panel is expanded, or null
    placingPinFor: null,    // {dayId, itemId} armed for "tap the map to place this pin", or null
    holeVisTab: storage_get("golftripos_holevis") || "aerial",
    tripsExpanded: !!storage_get("golftripos_trips_open"),
    scoring: storage_get("golftripos_scoring") || "gross" // "gross" | "net" for leaderboards and games
  };

  var unsubTrips = null;
  var unsubTrip = null;
  var unsubMessages = null;

  // The db capability is reached via the async window.claude.use("db")
  // contract (NOT a flat window.claude.db property). use() is memoized
  // by the platform, so resolve it once and cache the result for
  // synchronous callers elsewhere in the app.
  var dbCache; // undefined = not yet resolved, null = unavailable, object = ready
  var dbPromise = null;
  function resolveDb(){
    if(!dbPromise){
      if(window.claude && typeof window.claude.use === "function"){
        dbPromise = window.claude.use("db").then(function(db){
          dbCache = db || null;
          try { applyInviteRedeem(); } catch(e){}
          return dbCache;
        }).catch(function(){
          dbCache = null;
          return null;
        });
      } else {
        dbCache = null;
        dbPromise = Promise.resolve(null);
      }
    }
    return dbPromise;
  }

  // Synchronous accessor for code paths that only run after we already
  // know db resolved successfully once (e.g. acting on an already-loaded
  // trip). Returns null if db hasn't resolved yet or is unavailable.
  function getDb(){
    return dbCache || null;
  }

  // use() resolves null itself after ~10s if the host never answers, so
  // we don't need our own long retry loop — just await it once, with a
  // short safety-net timeout in case something never settles at all.
  function whenDbReady(cb, onTimeout){
    var settled = false;
    resolveDb().then(function(db){
      if(settled) return;
      settled = true;
      if(db){ cb(db); }
      else {
        state.dbError = "no_db";
        if(onTimeout) onTimeout(); else render();
      }
    });
    setTimeout(function(){
      if(settled) return;
      settled = true;
      state.dbError = "no_db";
      if(onTimeout) onTimeout(); else render();
    }, 12000);
  }

  // The `sample` capability is reached the same way as `db`: an async
  // window.claude.use("sample") that resolves the ask-Claude function
  // once, or null if this view can't run it. Memoize like resolveDb.
  var sampleCache;
  var samplePromise = null;
  function resolveSample(){
    if(!samplePromise){
      if(window.claude && typeof window.claude.use === "function"){
        samplePromise = window.claude.use("sample").then(function(fn){
          sampleCache = fn || null;
          return sampleCache;
        }).catch(function(){
          sampleCache = null;
          return null;
        });
      } else {
        sampleCache = null;
        samplePromise = Promise.resolve(null);
      }
    }
    return samplePromise;
  }

  function ensureProfile(uidPrefixName){
    if(state.profile) return state.profile;
    return null;
  }

  // ---------- db wiring ----------
  function subscribeTrips(){
    whenDbReady(function(db){ subscribeTripsWithDb(db); });
  }
  function subscribeTripsWithDb(db){
    if(unsubTrips) unsubTrips();
    unsubTrips = db.collection("trips").orderBy("createdAt","desc").limit(100).onSnapshot(
      function(snap){
        state.dbError = null;
        state.tripsLoaded = true;
        state.trips = snap.docs.map(function(d){ return Object.assign({id:d.id}, d.data()); });
        render();
      },
      function(err){
        state.tripsLoaded = true;
        state.dbError = err.code;
        render();
      }
    );
  }

  function subscribeTrip(id){
    whenDbReady(function(db){ subscribeTripWithDb(db, id); });
  }
  function subscribeTripWithDb(db, id){
    if(unsubTrip) unsubTrip();
    state.currentTrip = null;
    unsubTrip = db.doc("trips/" + id).onSnapshot(
      function(snap){
        if(!snap.exists){
          state.currentTrip = undefined; // signals "not found"
        } else {
          state.currentTrip = Object.assign({id:snap.id}, snap.data());
          maybeAutoJoin();
          ensureMyLinkInUrl(state.currentTrip);
          if(state.autoPlay && state.autoPlay.tripId === snap.id){
            var ap = state.autoPlay; state.autoPlay = null;
            openPlay(ap.dayId); return;
          }
        }
        render();
      },
      function(err){
        state.dbError = err.code;
        render();
      }
    );
  }

  function maybeAutoJoin(){
    // if we already have a name and we're viewing a trip we're not a member of,
    // silently do NOT auto-add — only add when they explicitly hit Join/I'm in,
    // except when arriving fresh via an invite link (handled at boot).
  }

  // ---------- navigation ----------
  function goHome(){
    if(unsubTrip){ unsubTrip(); unsubTrip = null; }
    unsubscribeMessages();
    unsubscribePhotos();
    state.view = "home";
    state.currentTrip = null;
    state.tripId = null;
    setPlayUrl(null);
    updateUrl(null);
    render();
  }
  function openTrip(id, tab){
    state.view = "trip";
    state.tripEdit = null;
    state.tripId = id;
    state.tripTab = tab || "overview";
    updateUrl(id);
    subscribeTrip(id);
    render();
  }
  function showCreate(){
    state.view = "create";
    render();
  }
  function showCreateFresh(){
    state.createTemplate = "";
    showCreate();
  }
  function selectCreateTemplate(id){
    captureCreateDraft();
    state.createTemplate = (state.createTemplate === id) ? "" : id;
    var t = tripTemplateById(state.createTemplate);
    var d = state.createDraft || {};
    if(t){
      var tm = templateMarket(t);
      if(!d.destination || resolveMarketKey(d.destination) !== tm){
        var mp = MARKET_PROFILES[tm];
        d.destination = mp ? (mp.dest || normalizeDestination(mp.name)) : d.destination;
      }
      if(!d.name) d.name = t.name;
    }
    state.createDraft = d;
    render();
  }
  // Fills an existing trip's empty itinerary from a template (only offered
  // when the trip has no days yet, so nothing a group added gets replaced),
  // and adds the template's suggested golf games to the trip.
  function applyTemplateToTrip(id){
    var trip = state.currentTrip;
    var t = tripTemplateById(id);
    var db = getDb();
    if(!trip || !t || !db) return;
    if((trip.itinerary || []).length > 0) return;
    var patch = {itinerary: buildTemplateItinerary(t, trip.startDate)};
    var games = (trip.selectedGames || []).slice();
    (t.games || []).forEach(function(g){ if(games.indexOf(g) === -1) games.push(g); });
    patch.selectedGames = games;
    if(!trip.destination) patch.destination = "Myrtle Beach, SC";
    state.templateApplying = true;
    render();
    db.doc("trips/" + trip.id).update(patch).then(function(){
      state.templateApplying = false; render();
    }).catch(function(){ state.templateApplying = false; render(); });
  }

  // Opens the destination guide (market profile). Remembers where it was
  // opened from — My Trips or a specific trip's Overview — so Back returns
  // there instead of always dropping the person on the home screen.
  function openMarket(key){
    if(!MARKET_PROFILES[key]) return;
    state.marketBack = state.view === "trip" ? {view: "trip", tripId: state.tripId} : {view: "home"};
    state.marketKey = key;
    state.explorePlace = null;
    state.view = "market";
    render();
    try{ window.scrollTo(0, 0); }catch(e){}
  }
  function closeMarket(){
    var back = state.marketBack || {view: "home"};
    state.marketKey = null;
    state.marketBack = null;
    if(back.view === "trip" && back.tripId){
      state.view = "trip";
      render();
    } else {
      state.view = "home";
      render();
    }
  }
  function updateUrl(tripId){
    try{
      var url = new URL(window.location.href);
      if(tripId){ url.searchParams.set("trip", tripId); }
      else { url.searchParams.delete("trip"); }
      ["step", "rsvp", "invite"].forEach(function(k){ url.searchParams.delete(k); });
      window.history.replaceState(null, "", url.toString());
    }catch(e){ /* ignore */ }
  }

  // ---------- actions: profile ----------
  function requireName(afterName){
    state.joinPromptFor = afterName || "generic";
    render();
    setTimeout(function(){
      var el = document.getElementById("nameinput");
      if(el) el.focus();
    }, 30);
  }
  function submitName(e){
    e.preventDefault();
    var input = document.getElementById("nameinput");
    var name = (input && input.value || "").trim().replace(/\s+/g, " ");
    if(!name) return;
    if(!isFullName(name)){ state.nameErr = "Please add your first and last name."; state.nameDraft = name; render(); return; }
    state.nameErr = null; state.nameDraft = null;
    var oldName = state.profile ? state.profile.name : "";
    var profile = state.profile || {uid: window.__GT_AUTH_UID || genId("u"), name: name};
    profile.name = name;
    if(oldName && oldName !== name) renameMeOnTrips(profile.uid, oldName, name);
    state.profile = profile;
    storage_set("golftripos_profile", profile);
    var target = state.joinPromptFor;
    state.joinPromptFor = null;
    if(target === "round"){
      showRoundCreate();
    } else if(target === "create"){
      render();
      doCreateTrip();
    } else if(target && target.indexOf("join:") === 0){
      var joinParts = target.split(":"); // join:<tripId>:<rsvp>
      joinTrip(joinParts[1], joinParts[2] || "going");
    } else if(target && target.indexOf("vote:") === 0){
      var voteParts = target.split(":"); // vote:<tripId>:<optionId>
      render();
      votePoll(voteParts[2]);
    } else if(target && target.indexOf("chat:") === 0){
      render();
      sendMessage(target.slice(5));
    } else {
      render();
    }
  }
  // When someone adds their last name, update their entry on every trip
  // they're on (matched by device id, or by their old name).
  function renameMeOnTrips(uid, oldName, name){
    var db = getDb(); if(!db) return;
    (state.trips || []).forEach(function(t){
      var hit = false;
      var members = (t.members || []).map(function(m){
        if(m.uid === uid || sameName(m.name, oldName)){ hit = true; return Object.assign({}, m, {name: name}); }
        return m;
      });
      if(hit) db.doc("trips/" + t.id).update({members: members}).catch(function(){});
    });
  }
  function cancelNamePrompt(){
    state.joinPromptFor = null; state.nameErr = null; state.nameDraft = null;
    render();
  }

  // ---------- actions: trips ----------
  function captureCreateDraft(){
    var nameEl = document.getElementById("f-tripname");
    var destEl = document.getElementById("f-dest");
    var startEl = document.getElementById("f-start");
    var endEl = document.getElementById("f-end");
    var sizeEl = document.getElementById("f-size");
    state.createDraft = {
      name: (nameEl && nameEl.value) || "",
      destination: (destEl && destEl.value) || "",
      start: (startEl && startEl.value) || "",
      end: (endEl && endEl.value) || "",
      size: (sizeEl && sizeEl.value) || ""
    };
  }
  function doCreateTrip(){
    // Stash whatever the user has typed BEFORE anything re-renders the
    // form (the name prompt, a db error) — renderCreate() reads this
    // back so in-progress input is never silently wiped.
    captureCreateDraft();
    if(!state.profile){ requireName("create"); return; }
    state.creating = true;
    state.createError = null;
    render();
    whenDbReady(function(db){ doCreateTripWithDb(db); }, function(){
      state.creating = false;
      state.createError = "Couldn’t connect to save your trip. Check your connection and try again.";
      render();
    });
  }
  function doCreateTripWithDb(db){
    var d = state.createDraft || {};
    var name = (d.name || "").trim() || "Untitled Trip";
    var dest = normalizeDestination((d.destination || "").trim());
    var start = d.start || "";
    var end = d.end || "";
    var size = d.size ? parseInt(d.size,10) : null;
    var tpl = tripTemplateById(state.createTemplate);
    if(tpl && !dest) dest = "Myrtle Beach, SC";

    var payload = {
      name: name,
      destination: dest,
      startDate: start,
      endDate: end,
      groupSize: size,
      createdAt: nowIso(),
      createdBy: state.profile.uid,
      itinerary: tpl ? buildTemplateItinerary(tpl, start) : [],
      members: [ {uid: state.profile.uid, name: state.profile.name, role: "organizer", rsvp: "going", joinedAt: nowIso()} ]
    };
    if(tpl) payload.selectedGames = (tpl.games || []).slice();
    db.collection("trips").add(payload).then(function(ref){
      state.creating = false;
      state.createDraft = null;
      var hadTemplate = !!tpl;
      state.createTemplate = "";
      openTrip(ref.id, hadTemplate ? "itinerary" : "overview");
    }).catch(function(){
      state.creating = false;
      state.createError = "Couldn’t save your trip. Please try again.";
      render();
    });
  }

  function joinTrip(tripId, rsvp){
    if(!state.profile) return;
    whenDbReady(function(db){ joinTripWithDb(db, tripId, rsvp || "going"); });
  }
  function joinTripWithDb(db, tripId, rsvp){
    var trip = state.currentTrip;
    if(!trip || trip.id !== tripId){
      db.doc("trips/" + tripId).get().then(function(snap){
        if(snap.exists) actuallyJoin(tripId, Object.assign({id:snap.id}, snap.data()), rsvp);
      });
      return;
    }
    actuallyJoin(tripId, trip, rsvp);
  }
  function actuallyJoin(tripId, trip, rsvp){
    var db = getDb();
    var already = (trip.members || []).some(function(m){ return m.uid === state.profile.uid; });
    if(already) { updateMyRsvp(tripId, rsvp); return; }
    var members = (trip.members || []).concat([{uid: state.profile.uid, authUid: window.__GT_AUTH_UID || undefined, name: state.profile.name, role:"member", rsvp: rsvp || "going", joinedAt: nowIso()}]);
    var hidden = (trip.hiddenFor || []).filter(function(u){ return u !== state.profile.uid; });
    db.doc("trips/" + tripId).update({members: members, hiddenFor: hidden}).catch(function(){});
  }
  function updateMyRsvp(tripId, rsvp){
    if(!state.profile) return;
    var db = getDb();
    var trip = state.currentTrip;
    if(!db || !trip || trip.id !== tripId) { render(); return; }
    var members = (trip.members || []).map(function(m){
      if(m.uid !== state.profile.uid) return m;
      return Object.assign({}, m, {rsvp: rsvp});
    });
    db.doc("trips/" + tripId).update({members: members}).catch(function(){});
  }

  // Lets anyone on the trip manually add a placeholder member (someone who
  // is coming but hasn't opened the app themselves yet) or remove a member
  // outright — e.g. a duplicate entry, a typo'd name, or someone who
  // dropped out. Members list is shared trip data, same as RSVPs.
  function toggleAddMemberForm(){
    state.addMemberOpen = !state.addMemberOpen;
    state.editingMember = null; state.memberFormErr = null; state.mfDraft = null;
    render();
    if(state.addMemberOpen){
      setTimeout(function(){
        var el = document.getElementById("mf-name");
        if(el) el.focus();
      }, 30);
    }
  }
  function addMember(){
    var trip = state.currentTrip;
    var db = getDb();
    if(!trip || !db) return;
    var r = readMemberForm(trip, {uid: genId("guest"), role: "member", rsvp: "going", joinedAt: nowIso()});
    if(!r){ render(); return; }
    var patch = Object.assign({members: (trip.members || []).concat([r.rec])}, r.extra);
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
    state.addMemberOpen = false;
    render();
  }
  function removeMember(uid){
    var trip = state.currentTrip;
    var db = getDb();
    if(!trip || !db) return;
    var members = (trip.members || []).filter(function(m){ return m.uid !== uid; });
    db.doc("trips/" + trip.id).update({members: members}).catch(function(){});
    if(state.editingMember === uid) state.editingMember = null;
  }
  function startEditMember(uid){
    state.addMemberOpen = false; // only one inline form open at a time
    state.editingMember = uid; state.memberFormErr = null; state.mfDraft = null;
    render();
    setTimeout(function(){
      var el = document.getElementById("mf-name");
      if(el) el.focus();
    }, 30);
  }
  function cancelEditMember(){
    state.editingMember = null; state.mfDraft = null; state.memberFormErr = null;
    render();
  }
  function saveEditMember(uid){
    var trip = state.currentTrip;
    var db = getDb();
    if(!trip || !db) return;
    var base = (trip.members || []).filter(function(m){ return m.uid === uid; })[0];
    if(!base) return;
    var r = readMemberForm(trip, base);
    if(!r){ render(); return; }
    var patch = Object.assign({members: (trip.members || []).map(function(m){ return m.uid === uid ? r.rec : m; })}, r.extra);
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
    state.editingMember = null;
    render();
  }

  function setTab(tab){
    if(tab === "play"){ openPlay(null); return; }
    if(tab === "vote" && !FEATURES.vote) tab = "overview";
    state.tripTab = tab;
    if(tab === "photos" && state.currentTrip && state.currentTrip.id) subscribePhotos(state.currentTrip.id);
    else unsubscribePhotos();
    if(tab === "chat" && state.currentTrip && state.currentTrip.id){
      subscribeMessages(state.currentTrip.id);
    } else {
      unsubscribeMessages();
    }
    render();
  }

  function copyInviteLink(){
    var url = state.currentTrip ? inviteUrl(state.currentTrip) : window.location.href;
    var done = function(){
      state.justCopied = true;
      render();
      setTimeout(function(){ state.justCopied = false; render(); }, 1800);
    };
    try{
      navigator.clipboard.writeText(url).then(done).catch(function(){ fallbackCopy(url, done); });
    }catch(e){ fallbackCopy(url, done); }
  }
  function fallbackCopy(text, done){
    try{
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position="fixed"; ta.style.opacity="0";
      document.body.appendChild(ta); ta.focus(); ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      done();
    }catch(e){ /* ignore */ }
  }

  // ---------- actions: itinerary ----------
  function currentItinerary(){
    return (state.currentTrip && state.currentTrip.itinerary) || [];
  }
  // ---------- plan-change alerts ----------
  // While a trip is under way (the phone's date is inside the trip dates),
  // any itinerary edit is summarized ("Dinner at Graycliff: 7:00 PM →
  // 7:30 PM"), added to trip.changeLog (shown as a "What changed" banner)
  // and pushed to the other members' phones that turned alerts on.
  function localIso(){ var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function tripIsLive(trip){
    if(!trip || !trip.startDate) return false;
    var t = localIso(); return t >= trip.startDate && t <= (trip.endDate || trip.startDate);
  }
  function tripAlertsWindow(trip){
    // The alerts card shows from a week before through the last day.
    if(!trip || !trip.startDate || isRound(trip)) return false;
    var d = daysUntil(trip.startDate);
    return d !== null && d <= 7 && localIso() <= (trip.endDate || trip.startDate);
  }
  function itemLabel(i){ return i.what ? i.what + (i.title && i.title !== i.what ? " at " + i.title : "") : (i.title || "An event"); }
  function itineraryChanges(oldIt, newIt){
    var before = {}, after = {}, lines = [];
    (oldIt || []).forEach(function(d){ (d.items || []).forEach(function(i){ before[i.id] = {i: i, d: d}; }); });
    (newIt || []).forEach(function(d){ (d.items || []).forEach(function(i){ after[i.id] = {i: i, d: d}; }); });
    var tl = function(t){ return itemTimeLabel(t) || "no time"; };
    Object.keys(after).forEach(function(id){
      var a = after[id], b = before[id];
      if(!b){ lines.push("Added: " + itemLabel(a.i) + (a.i.time ? ", " + tl(a.i.time) : "") + " (" + a.d.label + ")"); return; }
      var bits = [];
      if(itemLabel(b.i) !== itemLabel(a.i)) bits.push("now " + itemLabel(a.i));
      if(parseTimeToMinutes(b.i.time) !== parseTimeToMinutes(a.i.time) || (!b.i.time) !== (!a.i.time)) bits.push(tl(b.i.time) + " → " + tl(a.i.time));
      if(b.d.id !== a.d.id) bits.push("moved to " + a.d.label);
      if((b.i.address || "") !== (a.i.address || "")) bits.push(a.i.address ? "new address: " + a.i.address : "address removed");
      if(bits.length) lines.push(itemLabel(b.i) + ": " + bits.join(", "));
    });
    Object.keys(before).forEach(function(id){
      if(!after[id]) lines.push("Cancelled: " + itemLabel(before[id].i) + (before[id].i.time ? ", " + tl(before[id].i.time) : "") + " (" + before[id].d.label + ")");
    });
    return lines;
  }
  function alertsCard(trip){
    if(!tripAlertsWindow(trip)) return "";
    var P = window.__gtPush;
    var live = tripIsLive(trip);
    var head = '<div class="row" style="gap:10px;align-items:flex-start;"><span style="font-size:20px;line-height:1;">📣</span><div style="flex:1;min-width:0;">' +
      '<div style="font:800 15px Inter;">Trip alerts</div>' +
      '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);">' + (live ? 'The trip is on.' : 'Starting ' + esc(fmtDate(trip.startDate)) + '.') +
      ' Everyone gets a heads-up on their phone if a tee time or dinner changes, plus each day’s recap about 30 minutes after the last group posts its score.</div>';
    var body;
    if(!window.__GT_BETA || !P){
      body = '<div style="font:500 12px Inter;color:var(--text-tertiary);margin-top:6px;">Open the GolfTripOS app on your phone to turn on alerts. Changes also show in a “What changed” box here.</div>';
    } else if(P.isOn()){
      body = '<div class="row" style="gap:8px;margin-top:8px;align-items:center;"><span class="tag" style="color:var(--success);background:var(--success-bg);text-transform:none;letter-spacing:0;">✓ Alerts on for this phone</span>' +
        '<button class="btn-ghost" style="font:600 12px Inter;" onclick="__gt.disableAlerts()">Turn off</button></div>';
    } else if(P.ios() && !P.standalone()){
      body = '<div style="font:500 12.5px/1.5 Inter;color:var(--text-secondary);margin-top:8px;padding:10px 12px;border-radius:10px;background:var(--surface-2, #F1F3F6);">On iPhone, alerts need the app on your Home Screen: tap <b>Share</b> → <b>Add to Home Screen</b>, open GolfTripOS from there, then come back to this card.</div>';
    } else if(!P.supported()){
      body = '<div style="font:500 12px Inter;color:var(--text-tertiary);margin-top:6px;">This browser can’t show alerts. Changes still show in a “What changed” box here.</div>';
    } else if(P.permission() === "denied"){
      body = '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);margin-top:8px;">Alerts are blocked for GolfTripOS. Turn on notifications for it in your phone’s Settings, then tap below.</div>' +
        '<button class="btn btn-secondary btn-sm" style="margin-top:8px;" onclick="__gt.enableAlerts()">Try again</button>';
    } else {
      body = '<button class="btn btn-primary btn-sm" style="margin-top:10px;" onclick="__gt.enableAlerts()"' + (state.alertsBusy ? ' disabled' : '') + '>' + (state.alertsBusy ? 'Turning on…' : 'Turn on alerts') + '</button>';
    }
    if(state.alertsErr) body += '<div class="banner banner-danger" style="margin-top:8px;">' + esc(state.alertsErr) + '</div>';
    return '<div class="card">' + head + body + '</div></div></div>';
  }
  function enableAlerts(){
    var P = window.__gtPush; if(!P) return;
    state.alertsBusy = true; state.alertsErr = null; render();
    P.enable().then(function(){ state.alertsBusy = false; render(); }, function(e){ state.alertsBusy = false; state.alertsErr = (e && e.message) || "Couldn’t turn on alerts."; render(); });
  }
  function disableAlerts(){
    var P = window.__gtPush; if(!P) return;
    P.disable().then(function(){ render(); });
  }
  function changeSeenKey(trip){ return "golftripos_changes_seen_" + trip.id; }
  function changesBanner(trip){
    var log = (trip.changeLog || []).slice();
    if(!log.length || !tripIsLive(trip)) return "";
    var seen = storage_get(changeSeenKey(trip)) || "";
    var me = myUid();
    var fresh = log.filter(function(c){ return c.at > seen && c.uid !== me; });
    if(!fresh.length) return "";
    fresh.sort(function(a, b){ return a.at < b.at ? 1 : -1; });
    var ago = function(iso){ var m = Math.round((Date.now() - new Date(iso).getTime()) / 60000); return m < 1 ? "just now" : m < 60 ? m + " min ago" : Math.round(m / 60) + " hr ago"; };
    return '<div class="card" style="border:1.5px solid var(--warning, #E0A100);background:var(--warning-bg, #FFF8E5);gap:6px;">' +
      '<div class="between"><div style="font:800 14px Inter;">📣 What changed</div><button class="btn-ghost" style="font:600 12px Inter;" onclick="__gt.dismissChanges()">Got it</button></div>' +
      fresh.slice(0, 6).map(function(c){
        return '<div style="font:500 13px/1.45 Inter;">' + esc(c.text) + '<div style="font:500 11px Inter;color:var(--text-tertiary);">' + esc(firstName(c.by || "")) + ' · ' + esc(ago(c.at)) + '</div></div>';
      }).join("") +
      (fresh.length > 6 ? '<div style="font:500 11.5px Inter;color:var(--text-tertiary);">+' + (fresh.length - 6) + ' more</div>' : '') +
      '</div>';
  }
  function dismissChanges(){
    var trip = state.currentTrip; if(!trip) return;
    var log = trip.changeLog || [];
    var latest = log.reduce(function(m, c){ return c.at > m ? c.at : m; }, "");
    storage_set(changeSeenKey(trip), latest || nowIso()); render();
  }
  function saveItinerary(newItinerary){
    var db = getDb();
    if(!db || !state.currentTrip) return;
    var trip = state.currentTrip;
    var patch = {itinerary: newItinerary};
    var lines = tripIsLive(trip) && !isRound(trip) ? itineraryChanges(trip.itinerary || [], newItinerary) : [];
    if(lines.length){
      var at = nowIso(), by = (state.profile && state.profile.name) || "";
      var entries = lines.map(function(t){ return {id: genId("chg"), at: at, by: by, uid: myUid(), text: t.slice(0, 200)}; });
      patch.changeLog = (trip.changeLog || []).concat(entries).slice(-40);
    }
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
    if(lines.length && window.__gtPush) window.__gtPush.notify(trip.id, lines.length > 5 ? lines.slice(0, 4).concat(["+" + (lines.length - 4) + " more changes"]) : lines);
  }

  // ---------- trip map ----------
  // A curated pick (course/restaurant/lodging chosen from the destination's
  // quick-pick dropdown) sets item.title to the exact directory name, so it
  // resolves instantly against LOCATION_DATA with zero network calls. Any
  // other item (freeform-typed, or a destination with no curated directory)
  // has no verified address to look up — published Artifacts run inside a
  // sandboxed iframe with a locked-down CSP, so this app never calls a live
  // geocoding API that might silently fail for viewers. Instead the person
  // planning the trip either taps the map to drop a pin themselves (cached
  // as item.lat/item.lng so it only has to be placed once), or — useful for
  // a lodging item that's a rented house or an AirBnB the app has no listing
  // for — types the real address directly into item.address. A typed
  // address has no lat/lng (never geocoded by this app), but it still
  // drives real "Open in Google/Apple Maps" links below: those are plain
  // outbound links, so handing them raw address text costs no network call
  // here and lets the map app itself resolve it when someone actually taps.
  function locationForItem(item){
    if(!item) return null;
    if(typeof item.lat === "number" && typeof item.lng === "number"){
      return {lat: item.lat, lng: item.lng, address: item.address || null};
    }
    if(item.address) return {address: item.address};
    var loc = LOCATION_DATA[item.title];
    return loc || null;
  }
  // Great-circle ("as the crow flies") distance in miles. Always available,
  // no network call — real driving distance is a job for the native Open
  // in Maps handoff below, not something this in-app number claims to be.
  function haversineMiles(lat1, lng1, lat2, lng2){
    var R = 3958.8;
    var toRad = function(d){ return d * Math.PI / 180; };
    var dLat = toRad(lat2 - lat1), dLng = toRad(lng2 - lng1);
    var a = Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng/2) * Math.sin(dLng/2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }
  function fmtMiles(mi){
    if(mi < 0.1) return "< 0.1 mi";
    return (mi < 10 ? mi.toFixed(1) : Math.round(mi)) + " mi";
  }
  // Universal links, not fetch() calls — <a> navigation isn't subject to
  // the connect-src restrictions that rule out a live routing API, and
  // both open real turn-by-turn navigation in the viewer's own maps app.
  // Works the same whether `loc` has real coordinates (a curated pick or a
  // dropped pin) or just a typed address (no coordinates) — both map apps
  // accept a free-text destination and resolve it themselves on tap.
  function mapsDestParam(loc){
    return (typeof loc.lat === "number" && typeof loc.lng === "number") ? (loc.lat + "," + loc.lng) : encodeURIComponent(loc.address || "");
  }
  function googleMapsUrl(loc){
    return "https://www.google.com/maps/dir/?api=1&destination=" + mapsDestParam(loc);
  }
  function appleMapsUrl(loc){
    return "https://maps.apple.com/?daddr=" + mapsDestParam(loc) + "&dirflg=d";
  }
  function toggleMapFor(dayId){
    state.openMapFor = (state.openMapFor === dayId) ? null : dayId;
    state.placingPinFor = null;
    render();
  }
  // Arms "tap the map to place this pin" mode for one item; the next click
  // on that day's map (wired up in syncMaps()) saves the clicked lat/lng.
  function armPinPlacement(dayId, itemId){
    state.placingPinFor = {dayId: dayId, itemId: itemId};
    render();
  }
  function cancelPinPlacement(){
    state.placingPinFor = null;
    render();
  }
  function dropPin(dayId, itemId, lat, lng){
    var it = currentItinerary().map(function(d){
      if(d.id !== dayId) return d;
      var items = (d.items || []).map(function(i){
        if(i.id !== itemId) return i;
        return Object.assign({}, i, {lat: lat, lng: lng});
      });
      return Object.assign({}, d, {items: items});
    });
    state.placingPinFor = null;
    saveItinerary(it);
  }
  function clearPin(dayId, itemId){
    var it = currentItinerary().map(function(d){
      if(d.id !== dayId) return d;
      var items = (d.items || []).map(function(i){
        if(i.id !== itemId) return i;
        var updated = Object.assign({}, i);
        delete updated.lat;
        delete updated.lng;
        return updated;
      });
      return Object.assign({}, d, {items: items});
    });
    saveItinerary(it);
  }

  function addDay(){
    var it = currentItinerary().slice();
    var n = it.length + 1;
    it.push({id: genId("day"), label: "Day " + n, date: "", items: []});
    saveItinerary(it);
  }
  function renameDay(dayId, newLabel){
    var it = currentItinerary().map(function(d){
      if(d.id !== dayId) return d;
      return Object.assign({}, d, {label: newLabel});
    });
    saveItinerary(it);
  }
  function deleteDay(dayId){
    var it = currentItinerary().filter(function(d){ return d.id !== dayId; });
    saveItinerary(it);
  }
  function addItem(dayId){
    var f = readItemForm("newitem", dayId);
    if(!f.title) { var w = document.getElementById("newitem-what-" + dayId); if(w) w.focus(); return; }
    var time = readTimePicker("newitem", dayId);
    var title = f.title, url = f.url, category = f.category, address = f.address;
    var newItem = {id: genId("item"), time: time, title: title, done:false};
    if(f.what) newItem.what = f.what;
    if(url) newItem.url = url;
    if(category) newItem.category = category;
    if(address) newItem.address = address.slice(0, 160);
    if(f.players.length){ var ngid = syncItemGroup(dayId, newItem, f.players, f.what || title); if(ngid) newItem.groupId = ngid; }
    var it = currentItinerary().map(function(d){
      if(d.id !== dayId) return d;
      var items = (d.items || []).concat([newItem]);
      return Object.assign({}, d, {items: items});
    });
    saveItinerary(it);
    state.openAddItemFor = null;
  }
  function toggleAddItemForm(dayId){
    state.editingItem = null; // only one inline form open at a time
    state.openAddItemFor = (state.openAddItemFor === dayId) ? null : dayId;
    render();
    if(state.openAddItemFor){
      setTimeout(function(){
        var el = document.getElementById("newitem-what-" + dayId);
        if(el) el.focus();
      }, 30);
    }
  }
  function toggleItemDone(dayId, itemId){
    var it = currentItinerary().map(function(d){
      if(d.id !== dayId) return d;
      var items = (d.items || []).map(function(i){
        if(i.id !== itemId) return i;
        return Object.assign({}, i, {done: !i.done});
      });
      return Object.assign({}, d, {items: items});
    });
    saveItinerary(it);
  }
  function deleteItem(dayId, itemId){
    var di = null;
    currentItinerary().forEach(function(d){ if(d.id === dayId) (d.items || []).forEach(function(i){ if(i.id === itemId) di = i; }); });
    if(di && di.groupId) syncItemGroup(dayId, di, [], "");
    var it = currentItinerary().map(function(d){
      if(d.id !== dayId) return d;
      return Object.assign({}, d, {items: (d.items || []).filter(function(i){ return i.id !== itemId; })});
    });
    saveItinerary(it);
    if(state.editingItem && state.editingItem.itemId === itemId) state.editingItem = null;
  }
  function startEditItem(dayId, itemId){
    state.openAddItemFor = null; // only one inline form open at a time
    state.editingItem = {dayId: dayId, itemId: itemId};
    render();
    setTimeout(function(){
      var el = document.getElementById("edititem-title-" + itemId);
      if(el) el.focus();
    }, 30);
  }
  function cancelEditItem(){
    state.editingItem = null;
    render();
  }
  function saveEditItem(dayId, itemId){
    var f = readItemForm("edititem", itemId);
    if(!f.title) { var w = document.getElementById("edititem-what-" + itemId); if(w) w.focus(); return; }
    var time = readTimePicker("edititem", itemId);
    var title = f.title, url = f.url, category = f.category, address = f.address;
    var it = currentItinerary().map(function(d){
      if(d.id !== dayId) return d;
      var items = (d.items || []).map(function(i){
        if(i.id !== itemId) return i;
        var updated = Object.assign({}, i, {time: time, title: title});
        if(f.what) updated.what = f.what; else delete updated.what;
        if(f.hasPlayers){
          var sg = syncItemGroup(dayId, updated, f.players, f.what || (i.groupId ? "" : title));
          if(sg) updated.groupId = sg; else delete updated.groupId;
        }
        if(url) updated.url = url; else delete updated.url;
        if(category) updated.category = category; else delete updated.category;
        if(address) updated.address = address.slice(0, 160); else delete updated.address;
        return updated;
      });
      return Object.assign({}, d, {items: items});
    });
    saveItinerary(it);
    state.editingItem = null;
  }

  // ---------- actions: destination poll ----------
  // poll.votes is an object keyed by uid; poll is a nested object on the
  // trip doc, so `update({poll:{votes:{...}}})` merges recursively and
  // only ever touches the keys we pass — safe against concurrent voters.
  function setPollQuestion(key){
    if(key === state.pollDraftQuestionKey) return;
    var qConf = pollQuestionByKey(key);
    state.pollDraftQuestionKey = key;
    state.pollDraftQuestion = qConf ? qConf.question : "";
    // Options picked so far belong to the old question's category (courses
    // vs. restaurants vs. lodging) — clear them rather than let a switched
    // question end up with mismatched leftover options.
    state.pollDraftOptions = [];
    render();
  }
  // `presetText` is passed when a place is picked from the curated
  // courses/restaurants/lodging quick-pick for the chosen question;
  // otherwise the value is read from the freeform "#poll-opt-input" box.
  // Either way, duplicates are silently ignored.
  function pollDraftAddOption(presetText){
    var text;
    if(presetText){
      text = presetText.trim();
    } else {
      var el = document.getElementById("poll-opt-input");
      text = (el && el.value || "").trim();
    }
    if(!text) return;
    if((state.pollDraftOptions || []).indexOf(text) !== -1) return;
    state.pollDraftOptions = (state.pollDraftOptions || []).concat([text]);
    render();
    setTimeout(function(){
      var i = document.getElementById("poll-opt-input");
      if(i && !presetText) i.focus();
    }, 30);
  }
  function pollDraftRemoveOption(idx){
    state.pollDraftOptions = (state.pollDraftOptions || []).filter(function(_, i){ return i !== idx; });
    render();
  }
  function createPoll(){
    var qConf = pollQuestionByKey(state.pollDraftQuestionKey);
    var question = qConf ? qConf.question : (state.pollDraftQuestion || "").trim() || "Where should we play?";
    var options = (state.pollDraftOptions || []).map(function(label){ return {id: genId("opt"), label: label}; });
    if(options.length < 2){
      state.pollError = "Add at least two options before creating the poll.";
      render();
      return;
    }
    var trip = state.currentTrip;
    if(!trip) return;
    var db = getDb();
    if(!db) { render(); return; }
    var poll = {
      question: question, options: options, votes: {},
      createdBy: state.profile ? state.profile.uid : null,
      createdAt: nowIso(), status: "open"
    };
    db.doc("trips/" + trip.id).update({poll: poll}).then(function(){
      state.pollDraftQuestion = "";
      state.pollDraftQuestionKey = "";
      state.pollDraftOptions = [];
      state.pollError = null;
      render();
    }).catch(function(){
      state.pollError = "Couldn’t create the poll. Please try again.";
      render();
    });
  }
  function votePoll(optionId){
    if(!optionId) return;
    var trip = state.currentTrip;
    if(!state.profile){ requireName("vote:" + (trip ? trip.id : "") + ":" + optionId); return; }
    if(!trip || !trip.poll || trip.poll.status !== "open") return;
    var db = getDb();
    if(!db) return;
    var patch = {}; patch[state.profile.uid] = optionId;
    db.doc("trips/" + trip.id).update({poll: {votes: patch}}).catch(function(){});
  }
  function addPollOptionLive(){
    var el = document.getElementById("poll-add-opt");
    var text = (el && el.value || "").trim();
    if(!text) return;
    var trip = state.currentTrip;
    if(!trip || !trip.poll) return;
    var db = getDb();
    if(!db) return;
    var options = (trip.poll.options || []).concat([{id: genId("opt"), label: text}]);
    db.doc("trips/" + trip.id).update({poll: {options: options}}).catch(function(){});
    if(el) el.value = "";
  }
  function closePoll(){
    var trip = state.currentTrip;
    if(!trip || !trip.poll) return;
    var db = getDb();
    if(!db) return;
    db.doc("trips/" + trip.id).update({poll: {status: "closed"}}).catch(function(){});
  }
  function reopenPoll(){
    var trip = state.currentTrip;
    if(!trip || !trip.poll) return;
    var db = getDb();
    if(!db) return;
    db.doc("trips/" + trip.id).update({poll: {status: "open"}}).catch(function(){});
  }

  // ---------- actions: chat ----------
  function subscribeMessages(tripId){
    if(state.messagesTripId === tripId && unsubMessages) return;
    unsubscribeMessages();
    state.messagesTripId = tripId;
    state.messagesLoaded = false;
    whenDbReady(function(db){ subscribeMessagesWithDb(db, tripId); });
  }
  function subscribeMessagesWithDb(db, tripId){
    if(state.messagesTripId !== tripId) return; // tab changed while connecting
    unsubMessages = db.collection("trips/" + tripId + "/messages").orderBy("createdAt", "asc").limit(200).onSnapshot(
      function(snap){
        state.messagesLoaded = true;
        state.messages = snap.docs.map(function(d){ return Object.assign({id: d.id}, d.data()); });
        render();
        scrollChatToBottom();
      },
      function(err){
        state.messagesLoaded = true;
        state.dbError = err.code;
        render();
      }
    );
  }
  function unsubscribeMessages(){
    if(unsubMessages){ unsubMessages(); unsubMessages = null; }
    state.messagesTripId = null;
    state.messages = [];
    state.messagesLoaded = false;
  }
  function scrollChatToBottom(){
    setTimeout(function(){
      var el = document.getElementById("chat-scroll");
      if(el) el.scrollTop = el.scrollHeight;
    }, 30);
  }
  function sendMessage(tripId){
    var inputEl = document.getElementById("chat-input");
    state.chatInput = (inputEl && inputEl.value) || "";
    var text = state.chatInput.trim();
    if(!text) return;
    if(!state.profile){ requireName("chat:" + tripId); return; }
    var db = getDb();
    if(!db) return;
    db.collection("trips/" + tripId + "/messages").add({
      text: text, uid: state.profile.uid, name: state.profile.name, createdAt: nowIso()
    }).catch(function(){});
    state.chatInput = "";
    if(inputEl) inputEl.value = "";
  }

  // ---------- actions: destination explorer ----------
  function explainSampleError(code){
    if(code === "not_granted" || code === "sampling_disabled" || code === "not_declared" ||
       code === "capability_disabled" || code === "capability_removed"){
      return "AI suggestions aren’t available in this view.";
    }
    if(code === "rate_limited") return "Too many requests right now — try again in a bit.";
    if(code === "refused") return "Couldn’t get suggestions for that one. Try a different destination.";
    return "Couldn’t get suggestions right now. Please try again.";
  }
  function doExplore(){
    var el = document.getElementById("explore-input");
    var dest = normalizeDestination((el && el.value || "").trim());
    if(!dest) return;
    state.exploreDestination = dest;
    state.explorePlace = null;
    state.exploreLoading = true;
    state.exploreError = null;
    state.exploreResults = null;
    render();
    resolveSample().then(function(sample){
      if(!sample){
        state.exploreLoading = false;
        state.exploreError = "AI suggestions aren’t available in this view.";
        render();
        return;
      }
      var prompt = "You help golfers plan buddies trips. For the golf destination \"" + dest + "\", " +
        "suggest well-known, realistic golf courses, nearby lodging, and nearby restaurants a golf trip group might consider. " +
        "Prefer real, well-known places you're confident actually exist near there over invented names.\n\n" +
        "Reply with ONLY a JSON object of this exact shape, no other text:\n" +
        "{\"courses\":[{\"name\":string,\"type\":string,\"note\":string}, ... up to 6], " +
        "\"lodging\":[{\"name\":string,\"type\":string,\"note\":string}, ... up to 6], " +
        "\"restaurants\":[{\"name\":string,\"type\":string,\"note\":string}, ... up to 6]}\n\n" +
        "For courses/lodging, \"type\" is a short 1-3 word tag (e.g. \"Public\", \"Resort\", \"Links\", \"Hotel\", \"Vacation Rental\"). " +
        "For restaurants, \"type\" is a short 1-3 word cuisine or style tag (e.g. \"Steakhouse\", \"Seafood\", \"Sports Bar\", \"BBQ\"). " +
        "\"note\" is one short sentence, under 18 words, on why a golf trip group might like it — for restaurants, mention if it's a good fit for a group after golf.";
      sample.json(prompt, {modelTier: "default", cache: true}).then(function(data){
        state.exploreLoading = false;
        state.exploreResults = {
          destination: dest,
          courses: Array.isArray(data && data.courses) ? data.courses.slice(0, 6) : [],
          lodging: Array.isArray(data && data.lodging) ? data.lodging.slice(0, 6) : [],
          restaurants: Array.isArray(data && data.restaurants) ? data.restaurants.slice(0, 6) : []
        };
        render();
      }).catch(function(err){
        state.exploreLoading = false;
        state.exploreError = explainSampleError(err && err.code);
        render();
      });
    });
  }
  // Tapping a Get Inspired card opens a detail sheet for that place. When
  // the name matches one of our curated Myrtle Beach places, the sheet uses
  // that verified website, address and (for courses) scorecard par; for any
  // other suggestion it falls back to a web search and a map search, since
  // AI suggestions don't come with verified links.
  function curatedMatch(cat, name){
    var cats = destinationCategories(state.exploreResults && state.exploreResults.destination);
    var list = cats && cats[cat];
    if(!list || !name) return null;
    var clean = function(x){ return String(x).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, ""); };
    var n = clean(name);
    if(!n) return null;
    return list.filter(function(o){ var c = clean(o.name); return c === n || c.indexOf(n) !== -1 || n.indexOf(c) !== -1; })[0] || null;
  }
  function openExplorePlace(cat, idx){
    state.explorePlace = {cat: cat, idx: idx};
    render();
  }
  function closeExplorePlace(){
    state.explorePlace = null;
    render();
  }
  function renderPlaceModal(){
    var sel = state.explorePlace;
    var res = state.exploreResults;
    if(!sel || !res || !res[sel.cat] || !res[sel.cat][sel.idx]) return "";
    var o = res[sel.cat][sel.idx];
    var dest = res.destination || "";
    var match = curatedMatch(sel.cat, o.name);
    var displayName = match ? match.name : o.name;
    var loc = LOCATION_DATA[displayName] || null;
    var holes = sel.cat === "courses" ? HOLE_DATA[displayName] : null;
    var catLabel = sel.cat === "courses" ? "Golf course" : (sel.cat === "lodging" ? "Place to stay" : "Restaurant");
    var siteUrl = match ? match.url : ("https://www.google.com/search?q=" + encodeURIComponent(o.name + " " + dest));
    var mapUrl = loc ? googleMapsUrl(loc) : ("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(o.name + " " + dest));
    return '<div class="overlay" onclick="if(event.target===this){__gt.closeExplorePlace()}">' +
      '<div class="modal" role="dialog" aria-modal="true" aria-label="' + esc(displayName) + '">' +
        '<div class="row" style="gap:6px;flex-wrap:wrap;"><div class="tag">' + esc(catLabel) + '</div>' + (o.type ? '<div class="tag" style="color:var(--text-secondary);background:var(--bg-surface-2);">' + esc(o.type) + '</div>' : '') + '</div>' +
        '<div class="modal-title">' + esc(displayName) + '</div>' +
        (o.note ? '<div class="modal-sub">' + esc(o.note) + '</div>' : '') +
        (loc && loc.address ? '<div class="row" style="gap:6px;font:500 12.5px Inter;color:var(--text-secondary);">' + ICONS.pin + '<span>' + esc(loc.address) + '</span></div>' : '') +
        (holes ? '<div style="font:600 12.5px Inter;color:var(--text-secondary);">Par ' + holes.par + ' · hole-by-hole scorecard ready for your trip</div>' : '') +
        (match ? '' : '<div class="note" style="padding:8px 10px;">AI suggestion — confirm details before booking.</div>') +
        '<div class="place-actions">' +
          '<a class="btn btn-primary" href="' + esc(siteUrl) + '" target="_blank" rel="noopener noreferrer">' + (match ? "Visit website" : "Search the web") + '</a>' +
          '<a class="btn btn-secondary" href="' + esc(mapUrl) + '" target="_blank" rel="noopener noreferrer">' + ICONS.pin + ' ' + (loc ? "Directions" : "Find on map") + '</a>' +
          '<button class="btn btn-secondary" onclick="__gt.closeExplorePlace();__gt.startTripFromExplore()">Plan a trip to ' + esc(dest) + '</button>' +
          '<button class="btn-ghost" onclick="__gt.closeExplorePlace()">Close</button>' +
        '</div>' +
      '</div></div>';
  }
  function startTripFromExplore(){
    var dest = state.exploreResults ? state.exploreResults.destination : state.exploreDestination;
    state.createDraft = {name: "", destination: dest || "", start: "", end: "", size: ""};
    state.createError = null;
    state.createTemplate = "";
    showCreate();
  }

  // ---------- actions: golf games ----------
  function toggleGameExpand(id){
    state.expandedGameId = (state.expandedGameId === id) ? null : id;
    render();
  }
  function toggleGameSelected(id){
    var trip = state.currentTrip;
    if(!trip) return;
    var db = getDb();
    if(!db) return;
    var current = trip.selectedGames || [];
    var isRemoving = current.indexOf(id) !== -1;
    var next = isRemoving ? current.filter(function(g){ return g !== id; }) : current.concat([id]);
    var patch = {selectedGames: next};
    if(isRemoving){
      // clear any day/round assignments so stale links don't linger
      patch.gameDayMap = {};
      patch.gameDayMap[id] = [];
    }
    // Show the change right away instead of waiting for the server echo.
    trip.selectedGames = next;
    if(isRemoving){ trip.gameDayMap = Object.assign({}, trip.gameDayMap || {}); trip.gameDayMap[id] = []; }
    render();
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }
  function toggleGameDay(gameId, dayId){
    var trip = state.currentTrip;
    if(!trip) return;
    var db = getDb();
    if(!db) return;
    var map = trip.gameDayMap || {};
    var current = map[gameId] || [];
    var next = current.indexOf(dayId) === -1 ? current.concat([dayId]) : current.filter(function(x){ return x !== dayId; });
    var patch = {gameDayMap: {}};
    patch.gameDayMap[gameId] = next;
    trip.gameDayMap = Object.assign({}, map); trip.gameDayMap[gameId] = next;
    render();
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }
  // Take a game off one round (from the scorecard's Game tab). If it's no
  // longer on any round, it's taken off the trip's game list too.
  function removeGameFromDay(gameId, dayId){
    var trip = state.currentTrip, db = getDb(); if(!trip || !db) return;
    var map = trip.gameDayMap || {};
    var days = (map[gameId] || []).filter(function(x){ return x !== dayId; });
    var patch = {gameDayMap: {}}; patch.gameDayMap[gameId] = days;
    trip.gameDayMap = Object.assign({}, map); trip.gameDayMap[gameId] = days;
    if(!days.length){
      var sel = (trip.selectedGames || []).filter(function(g){ return g !== gameId; });
      patch.selectedGames = sel; trip.selectedGames = sel;
    }
    if(state.play && state.play.gameId === gameId) state.play.gameId = null;
    render();
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }
  function gamesForDay(trip, dayId){
    var map = trip.gameDayMap || {};
    var selected = trip.selectedGames || [];
    return GOLF_GAMES.filter(function(g){
      return selected.indexOf(g.id) !== -1 && (map[g.id] || []).indexOf(dayId) !== -1;
    });
  }
  // The itinerary item (if any) that ties a day to a specific golf course —
  // its title matches a HOLE_DATA key exactly when it was added via the
  // Golf Courses quick-pick (freeform-typed items won't match; the
  // scorecard panel falls back gracefully when there's no HOLE_DATA hit).
  // Items typed in by hand often have no category, so also recognise a
  // known course name (or a name that reads like a course) as the round.
  var COURSE_WORDS = /\b(golf|links|country club|national|plantation|cc|gc|tpc|dunes club)\b/i;
  function looksLikeCourse(i){
    if(!i || !i.title || (i.category && i.category !== "course")) return false;
    var t = String(i.title).trim();
    if(HOLE_DATA[t]) return true;
    for(var k = 0; k < COURSE_DIRECTORIES.length; k++){
      if((COURSE_DIRECTORIES[k].courses || []).some(function(c){ return c.name === t; })) return true;
    }
    return COURSE_WORDS.test(t) && !/\b(dinner|lunch|breakfast|bar|grill|airbnb|hotel|resort stay|rentals?)\b/i.test(t);
  }
  function courseForDay(trip, dayId){
    var day = (trip.itinerary || []).filter(function(d){ return d.id === dayId; })[0];
    if(!day) return null;
    var items = day.items || [];
    return items.filter(function(i){ return i.category === "course"; })[0] || items.filter(looksLikeCourse)[0] || null;
  }
  // trip.scorecardCourse[dayId] is either a plain name (older trips) or
  // {name, over} where `over` is the itinerary course it was chosen over.
  // A pick only sticks while the itinerary still says the same thing, so
  // changing the day's course in the itinerary always wins.
  function scorecardOverride(trip, dayId){
    var o = (trip.scorecardCourse || {})[dayId];
    if(!o) return "";
    var name = typeof o === "string" ? o : (o.name || "");
    if(!name) return "";
    var c = courseForDay(trip, dayId);
    if(!c) return name;
    if(typeof o === "string") return name === c.title ? name : "";
    return (o.over || "") === c.title ? name : "";
  }

  // ---------- actions: leaderboard ----------
  // trip.scores is {dayId: {memberUid: totalStrokes}}; trip.gameResults is
  // {dayId: {gameId: winnerUid}}. Both are nested plain objects, so a
  // minimal patch (just the one dayId/uid or dayId/gameId being touched)
  // merges recursively via update() without disturbing any other day's or
  // member's entry — same pattern as gameDayMap and poll.votes.
  function saveDayScore(dayId, uid, rawValue){
    var trip = state.currentTrip;
    if(trip && !canScore(trip, dayId, uid, true)){ render(); return; }
    var db = getDb();
    if(!trip || !db) return;
    var val = (rawValue || "").toString().trim();
    var num = val === "" ? null : parseInt(val, 10);
    if(val !== "" && (isNaN(num) || num <= 0 || num > 200)) return; // ignore obviously-bad input
    var patch = {scores: {}};
    patch.scores[dayId] = {};
    patch.scores[dayId][uid] = num;
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }
  function saveGameResult(dayId, gameId, winnerUid){
    var trip = state.currentTrip;
    var db = getDb();
    if(!trip || !db) return;
    var patch = {gameResults: {}};
    patch.gameResults[dayId] = {};
    patch.gameResults[dayId][gameId] = winnerUid || "";
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }

  // ---------- actions: digital scorecard + caddie notes ----------
  // trip.holeScores is {dayId: {memberUid: [18 strokes, or null per hole]}}.
  // The inner array is a full array value (not a merge target — db update()
  // only merges plain objects, arrays get wholesale-replaced), so every
  // write here reads the member's current 18-hole array, edits one hole,
  // and sends the whole array back — same read-modify-write shape already
  // used for the members list and itinerary. The round's total (trip.scores,
  // which the Leaderboard's ranked list reads) is recomputed and sent in the
  // same patch so hole-by-hole entry and the quick round-total field always
  // agree, however a member chooses to score their round.
  function toggleScorecard(dayId, uid){
    var cur = state.openScorecardFor;
    state.openScorecardFor = (cur && cur.dayId === dayId && cur.uid === uid) ? null : {dayId: dayId, uid: uid};
    state.openNoteForHole = null;
    render();
  }
  function saveHoleScore(dayId, uid, holeIdx, rawValue){
    var trip = state.currentTrip;
    if(trip && !canScore(trip, dayId, uid, true)){ render(); return; }
    var db = getDb();
    if(!trip || !db) return;
    var val = (rawValue || "").toString().trim();
    var num = val === "" ? null : parseInt(val, 10);
    if(val !== "" && (isNaN(num) || num <= 0 || num > 15)) return; // ignore obviously-bad input
    var existing = ((trip.holeScores || {})[dayId] || {})[uid] || [];
    var holes = existing.slice(0, 18);
    while(holes.length < 18) holes.push(null);
    holes[holeIdx] = num;
    var anyEntered = holes.some(function(h){ return typeof h === "number"; });
    var total = holes.reduce(function(sum, h){ return sum + (typeof h === "number" ? h : 0); }, 0);
    var patch = {holeScores: {}, scores: {}};
    patch.holeScores[dayId] = {}; patch.holeScores[dayId][uid] = holes;
    patch.scores[dayId] = {}; patch.scores[dayId][uid] = anyEntered ? total : null;
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }
  // trip.teamScores is {dayId: [18 strokes, or null]} — one shared array per
  // day (no uid), for a team-format round (scramble, best ball) where the
  // group plays one ball and everyone's panel should show the same number.
  // Full-array write, same read-modify-write shape as saveHoleScore.
  function saveTeamScore(dayId, holeIdx, rawValue){
    var trip = state.currentTrip;
    var db = getDb();
    if(!trip || !db) return;
    var val = (rawValue || "").toString().trim();
    var num = val === "" ? null : parseInt(val, 10);
    if(val !== "" && (isNaN(num) || num <= 0 || num > 15)) return;
    var existing = (trip.teamScores || {})[dayId] || [];
    var holes = existing.slice(0, 18);
    while(holes.length < 18) holes.push(null);
    holes[holeIdx] = num;
    var patch = {teamScores: {}};
    patch.teamScores[dayId] = holes;
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }
  function toggleAddNote(dayId, hole){
    var cur = state.openNoteForHole;
    state.openNoteForHole = (cur && cur.dayId === dayId && cur.hole === hole) ? null : {dayId: dayId, hole: hole};
    render();
    setTimeout(function(){
      var el = document.getElementById("caddienote-input-" + dayId + "-" + hole);
      if(el) el.focus();
    }, 30);
  }
  function addCaddieNote(dayId, hole){
    var el = document.getElementById("caddienote-input-" + dayId + "-" + hole);
    var text = (el && el.value || "").trim();
    if(!text) return;
    if(!state.profile){ requireName("generic"); return; }
    var trip = state.currentTrip;
    var db = getDb();
    if(!trip || !db) return;
    var existing = ((trip.caddieNotes || {})[dayId] || {})[hole] || [];
    var notes = existing.concat([{
      id: genId("note"), uid: state.profile.uid, name: state.profile.name,
      text: text, createdAt: nowIso()
    }]);
    var patch = {caddieNotes: {}};
    patch.caddieNotes[dayId] = {};
    patch.caddieNotes[dayId][hole] = notes;
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
    state.openNoteForHole = null;
  }
  function removeCaddieNote(dayId, hole, noteId){
    var trip = state.currentTrip;
    var db = getDb();
    if(!trip || !db) return;
    var existing = ((trip.caddieNotes || {})[dayId] || {})[hole] || [];
    var notes = existing.filter(function(n){ return n.id !== noteId; });
    var patch = {caddieNotes: {}};
    patch.caddieNotes[dayId] = {};
    patch.caddieNotes[dayId][hole] = notes;
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }
  // Which course a day's rounds are scored against normally comes from an
  // itinerary item tagged category:"course" (courseForDay above) — but that
  // link is silent and easy to miss (a freeform-typed item, or one added
  // before this trip's itinerary had a course attached, never gets tagged).
  // trip.scorecardCourse lets anyone fix or set that link directly from the
  // Leaderboard, per day, without touching the itinerary; "" clears the
  // override back to auto-detect rather than forcing "no course".
  function setScorecardCourse(dayId, courseName){
    var trip = state.currentTrip;
    var db = getDb();
    if(!trip || !db) return;
    var cur = courseForDay(trip, dayId);
    var patch = {scorecardCourse: {}};
    patch.scorecardCourse[dayId] = courseName ? {name: courseName, over: cur ? cur.title : ""} : "";
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }



  // ---------- handicaps + stroke dots ----------
  // trip.handicaps is {memberUid: number} — a nested object, so each save
  // is a one-key merge that can't clobber anyone else's. Plus handicaps are
  // stored negative ("+2" -> -2). Strokes are allocated by the course's
  // stroke index (HOLE_DATA[course].strokeIndex): a 12 gets one stroke on
  // the 12 hardest holes; a 22 gets one everywhere plus a second on the 4
  // hardest; a +2 gives a stroke back on the 2 easiest.
  function getHcp(trip, uid){
    var v = (trip.handicaps || {})[uid];
    return typeof v === "number" ? v : null;
  }
  function fmtHcp(v){ return v === null ? "–" : (v < 0 ? "+" + (-v) : String(v)); }
  // "Play off the low man": when trip.playOffLow isn't switched off, the
  // lowest handicap in the pool (the foursome on this card, or the whole
  // field for the trip leaderboard) plays at scratch and everyone else gets
  // the difference — low 5 → the 10 gets 5 strokes, the 15 gets 10. A plus
  // low man works the same way (low +2 → a 10 gets 12).
  function playOffLow(trip){ return trip.playOffLow !== false; }
  function strokeHcp(trip, uid, pool){
    var h = getHcp(trip, uid);
    if(h === null || !playOffLow(trip)) return h;
    var uids = pool || golfers(trip).map(function(m){ return m.uid; });
    var hs = uids.map(function(u){ return getHcp(trip, u); }).filter(function(v){ return v !== null; });
    if(!hs.length) return h;
    var low = Math.min.apply(null, hs.map(function(v){ return Math.round(v); }));
    return Math.round(h) - low;
  }
  function setPlayOffLow(on){
    var trip = state.currentTrip; if(!trip) return;
    trip.playOffLow = !!on; render();
    var db = getDb(); if(db) db.doc("trips/" + trip.id).update({playOffLow: !!on}).catch(function(){});
  }
  function strokeModeToggle(trip){
    var on = playOffLow(trip);
    return '<div class="miniseg"><button class="' + (on ? "on" : "") + '" onclick="__gt.setPlayOffLow(true)">Off the low man</button><button class="' + (!on ? "on" : "") + '" onclick="__gt.setPlayOffLow(false)">Full handicaps</button></div>' +
      '<div style="font:500 11.5px/1.45 Inter;color:var(--text-tertiary);">' + (on ? 'Lowest handicap in each group gets 0 strokes; everyone else gets the difference (low 5 → a 15 gets 10).' : 'Everyone gets their full handicap in strokes.') + ' Applies to the whole trip.</div>';
  }
  function strokesOnHole(hcp, si){
    if(hcp === null || !si) return 0;
    var ph = Math.round(hcp);
    if(ph >= 0) return Math.floor(ph / 18) + (si <= ph % 18 ? 1 : 0);
    return si > 18 + ph ? -1 : 0;
  }
  function strokeDots(n){
    if(!n) return "";
    if(n < 0) return '<span class="sdots plus" title="Gives a stroke back">+</span>';
    var d = ""; for(var i = 0; i < n; i++) d += "<i></i>";
    return '<span class="sdots" title="' + n + ' handicap stroke' + (n > 1 ? "s" : "") + '">' + d + '</span>';
  }
  // Net = gross minus the handicap strokes on that hole (a plus handicap
  // adds one back). Only meaningful when the course has hole ratings;
  // otherwise net equals gross.
  function netArray(trip, dayId, uid, pool){
    var info = holeInfoFor(trip, dayId);
    var hcp = strokeHcp(trip, uid, pool);
    return playHoles(trip, dayId, uid).map(function(g, i){
      if(typeof g !== "number") return null;
      return g - (info && info.strokeIndex ? strokesOnHole(hcp, info.strokeIndex[i]) : 0);
    });
  }
  function scoringMode(){ return state.scoring === "net" ? "net" : "gross"; }
  function setScoring(mode){ state.scoring = mode; storage_set("golftripos_scoring", mode); render(); }
  function gameHoles(trip, dayId, uid){ return scoringMode() === "net" ? netArray(trip, dayId, uid, playGroup(trip, dayId)) : playHoles(trip, dayId, uid); }
  function scoringToggle(){
    var m = scoringMode();
    return '<div class="miniseg"><button class="' + (m === "gross" ? "on" : "") + '" onclick="__gt.setScoring(\'gross\')">Gross</button><button class="' + (m === "net" ? "on" : "") + '" onclick="__gt.setScoring(\'net\')">Net (with strokes)</button></div>';
  }
  // Handicap lock: each player sets their own. The organizer can fill one in
  // only for someone who hasn't joined the app yet (they can't do it
  // themselves); once that person joins, it's theirs to change.
  function memberJoined(m){ return !!(m && (m.authUid || /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(m.uid || "") || /^u_/.test(m.uid || ""))); }
  function canEditHcp(trip, uid){
    var me = myUid(); if(!trip || !me) return false;
    if(uid === me) return true;
    var m = memberByUid(trip, uid);
    return !!(m && !memberJoined(m) && isTripOrganizer(trip));
  }
  // Official (club / GHIN) vs estimated handicaps. trip.hcpKind[uid] is
  // "official" or "estimate" (unset = not said); trip.ghin[uid] is the
  // player's GHIN number. Both follow the same lock as the handicap itself.
  var GHIN_URL = "https://www.ghin.com/";
  function hcpKind(trip, uid){ var k = (trip.hcpKind || {})[uid]; return k === "official" || k === "estimate" ? k : ""; }
  function ghinNum(trip, uid){ var g = (trip.ghin || {})[uid]; return g ? String(g) : ""; }
  function hcpBadge(trip, uid){
    var k = hcpKind(trip, uid);
    return k === "official" ? '<span class="hcpk off" title="Official handicap' + (ghinNum(trip, uid) ? ' · GHIN ' + esc(ghinNum(trip, uid)) : '') + '">GHIN</span>'
      : k === "estimate" ? '<span class="hcpk est" title="Estimated handicap">Est.</span>' : '';
  }
  function setHcpKind(uid, kind){
    var trip = state.currentTrip; if(!trip || !canEditHcp(trip, uid)) return;
    var v = kind === "official" || kind === "estimate" ? kind : null;
    trip.hcpKind = trip.hcpKind || {}; trip.hcpKind[uid] = v; render();
    var db = getDb(); if(db){ var patch = {hcpKind: {}}; patch.hcpKind[uid] = v; db.doc("trips/" + trip.id).update(patch).catch(function(){}); }
  }
  function setGhin(uid, raw){
    var trip = state.currentTrip; if(!trip || !canEditHcp(trip, uid)) return;
    var v = String(raw || "").replace(/[^0-9]/g, "").slice(0, 10) || null;
    trip.ghin = trip.ghin || {}; trip.ghin[uid] = v; render();
    var db = getDb(); if(db){ var patch = {ghin: {}}; patch.ghin[uid] = v; db.doc("trips/" + trip.id).update(patch).catch(function(){}); }
  }
  // The "Official or estimate?" choice (and GHIN number) under a player's row.
  function hcpKindControls(trip, uid){
    if(!canEditHcp(trip, uid)) return "";
    var k = hcpKind(trip, uid);
    return '<div class="hcpk-ctl">' +
      '<div class="miniseg"><button class="' + (k === "official" ? "on" : "") + '" onclick="__gt.setHcpKind(\'' + uid + '\',\'official\')">Official (club / GHIN)</button><button class="' + (k === "estimate" ? "on" : "") + '" onclick="__gt.setHcpKind(\'' + uid + '\',\'estimate\')">My estimate</button></div>' +
      (k === "official" ? '<div class="row" style="gap:8px;margin-top:6px;"><input class="field" style="flex:1;min-width:0;padding:7px 9px;" inputmode="numeric" maxlength="10" placeholder="GHIN number (optional)" value="' + esc(ghinNum(trip, uid)) + '" onchange="__gt.setGhin(\'' + uid + '\',this.value)" onkeydown="if(event.key===\'Enter\'){this.blur()}">' +
        '<a class="btn btn-secondary btn-sm" href="' + GHIN_URL + '" target="_blank" rel="noopener">Check GHIN</a></div>' +
        '<div style="font:500 11.5px/1.4 Inter;color:var(--text-tertiary);margin-top:4px;">Before each round, check GHIN and update your handicap above to your current index.</div>' : '') +
      '</div>';
  }
  // ---------- post a finished round to GHIN ----------
  // For players with an official handicap: a card after their round that
  // opens GHIN with the hole-by-hole score laid out to copy in. The golfer
  // posts it themselves; the app only remembers they did
  // (trip.ghinPosted[dayId][uid] = true).
  function ghinPostCard(trip, dayId){
    var me = myUid(); if(!me || !dayId || hcpKind(trip, me) !== "official") return "";
    var r = dayStandings(trip, dayId).rows.filter(function(x){ return x.uid === me; })[0];
    if(!r || r.thru < 18) return "";
    var posted = !!(((trip.ghinPosted || {})[dayId] || {})[me]);
    return '<button type="button" class="card recap-card ghin-card' + (posted ? ' done' : '') + '" onclick="__gt.openGhinPost(\'' + esc(dayId) + '\')">' +
      '<span class="tile-ic" style="flex-shrink:0;">' + (posted ? '✓' : '⛳') + '</span>' +
      '<div style="flex:1;min-width:0;text-align:left;"><div style="font:800 14.5px Inter;">' + (posted ? 'Posted to GHIN' : 'Post your ' + r.strokes + ' to GHIN') + '</div>' +
        '<div style="font:500 12.5px/1.4 Inter;color:var(--text-secondary);">' + (posted ? 'Nice. Tap to see the card again.' : 'Keeps your official handicap current. Your hole-by-hole is ready to copy in.') + '</div></div>' +
      '<div style="color:var(--text-tertiary);transform:rotate(-90deg);">' + ICONS.chevron + '</div></button>';
  }
  function openGhinPost(dayId){ state.ghinPost = dayId; render(); }
  function closeGhinPost(){ state.ghinPost = null; render(); }
  function markGhinPosted(dayId){
    var trip = state.currentTrip, me = myUid(); if(!trip || !me) return;
    var cur = !!(((trip.ghinPosted || {})[dayId] || {})[me]);
    trip.ghinPosted = trip.ghinPosted || {}; trip.ghinPosted[dayId] = trip.ghinPosted[dayId] || {}; trip.ghinPosted[dayId][me] = !cur;
    render();
    var db = getDb(); if(db){ var patch = {ghinPosted: {}}; patch.ghinPosted[dayId] = {}; patch.ghinPosted[dayId][me] = !cur; db.doc("trips/" + trip.id).update(patch).catch(function(){}); }
  }
  function renderGhinPostModal(){
    var trip = state.currentTrip, dayId = state.ghinPost, me = myUid();
    if(!trip || !dayId || !me) return "";
    var info = holeInfoFor(trip, dayId), h = playHoles(trip, dayId, me);
    var day = (trip.itinerary || []).filter(function(d){ return d.id === dayId; })[0] || {};
    var idx = dayIndex(trip, dayId), date = day.date || (trip.startDate ? addDaysIso(trip.startDate, idx) : "");
    var total = h.reduce(function(a, x){ return a + (typeof x === "number" ? x : 0); }, 0);
    var posted = !!(((trip.ghinPosted || {})[dayId] || {})[me]);
    var cells = function(a, b){ var out = ""; for(var i = a; i < b; i++) out += '<td>' + (typeof h[i] === "number" ? h[i] : "–") + '</td>'; return out; };
    var head = function(a, b){ var out = ""; for(var i = a; i < b; i++) out += '<th>' + (i + 1) + '</th>'; return out; };
    var pars = function(a, b){ var out = ""; for(var i = a; i < b; i++) out += '<td>' + (info ? info.pars[i] : "") + '</td>'; return out; };
    var sum = function(a, b){ var t = 0; for(var i = a; i < b; i++) t += typeof h[i] === "number" ? h[i] : 0; return t; };
    var tbl = function(a, b, lab){ return '<table class="ghin-tbl"><tr><th></th>' + head(a, b) + '<th>' + lab + '</th></tr>' + (info ? '<tr class="par"><td>Par</td>' + pars(a, b) + '<td></td></tr>' : '') + '<tr><td>You</td>' + cells(a, b) + '<td><b>' + sum(a, b) + '</b></td></tr></table>'; };
    return '<div class="overlay" onclick="if(event.target===this)__gt.closeGhinPost()"><div class="modal" role="dialog" aria-modal="true">' +
      '<div class="between"><div class="modal-title">Post to GHIN</div><button class="iconbtn" onclick="__gt.closeGhinPost()" aria-label="Close">✕</button></div>' +
      '<div class="modal-sub"><b>' + esc(courseNameForDay(trip, dayId) || "Your round") + '</b>' + (date ? ' · ' + esc(fmtDate(date)) : '') + ' · <b>' + total + '</b>' + (ghinNum(trip, me) ? ' · GHIN ' + esc(ghinNum(trip, me)) : '') + '</div>' +
      '<div class="ghin-wrap">' + tbl(0, 9, "Out") + tbl(9, 18, "In") + '</div>' +
      '<div style="font:500 12px/1.45 Inter;color:var(--text-secondary);">In GHIN, choose <b>Post Score</b>, pick this course and your tees, and enter hole by hole. Post on the day you play.</div>' +
      '<a class="btn btn-primary btn-block" href="' + GHIN_URL + '" target="_blank" rel="noopener">Open GHIN</a>' +
      '<button class="btn btn-secondary btn-block" onclick="__gt.markGhinPosted(\'' + esc(dayId) + '\')">' + (posted ? '✓ Posted (tap to undo)' : 'I posted it') + '</button>' +
      '</div></div>';
  }
  function addDaysIso(d, n){ var p = String(d).split("-").map(Number); return new Date(Date.UTC(p[0], p[1] - 1, p[2] + n)).toISOString().slice(0, 10); }
  function saveHandicap(uid, raw){
    var trip = state.currentTrip; if(!trip) return;
    if(!canEditHcp(trip, uid)){ render(); return; }
    var t = String(raw == null ? "" : raw).trim();
    var val = null;
    if(t !== ""){
      var plus = t.charAt(0) === "+";
      var n = parseFloat(t.replace(/^\+/, ""));
      if(isNaN(n) || n < 0 || n > 54) { render(); return; }
      val = Math.round((plus ? -n : n) * 10) / 10;
    }
    trip.handicaps = trip.handicaps || {};
    trip.handicaps[uid] = val;
    render();
    var db = getDb(); if(!db) return;
    var patch = {handicaps: {}}; patch.handicaps[uid] = val;
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }
  function hcpInput(trip, uid, extraStyle){
    var v = getHcp(trip, uid);
    if(!canEditHcp(trip, uid)){
      var m = memberByUid(trip, uid);
      return '<div class="hcp-locked" style="' + (extraStyle || "") + '" title="Only ' + esc(m ? firstName(m.name) : "this player") + ' can change their handicap">' +
        '<span>' + (v === null ? "–" : esc(fmtHcp(v))) + '</span><svg viewBox="0 0 24 24" width="11" height="11" fill="none" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" stroke-width="2"/><path d="M8 11V8a4 4 0 018 0v3" stroke="currentColor" stroke-width="2"/></svg></div>';
    }
    return '<input class="field hcp-input" type="text" inputmode="decimal" maxlength="5" placeholder="HCP" aria-label="Handicap" ' +
      'style="' + (extraStyle || "") + '" value="' + (v === null ? "" : esc(fmtHcp(v))) + '" ' +
      'oninput="this.value=this.value.replace(/[^0-9.+]/g,\'\')" ' +
      'onchange="__gt.saveHandicap(\'' + uid + '\',this.value)" onkeydown="if(event.key===\'Enter\'){this.blur()}">';
  }
  function renderHandicapCard(trip, intro){
    var members = golfers(trip);
    if(!members.length) return "";
    return '<div class="card col" style="gap:6px;">' +
      '<div class="section-label">Handicaps</div>' +
      '<div style="font:500 12px/1.45 Inter;color:var(--text-secondary);">' + intro + '</div>' +
      members.map(function(m){
        return '<div class="row" style="gap:10px;padding:4px 0;">' +
          '<div class="avatar" style="width:28px;height:28px;font-size:10.5px;">' + esc(initials(m.name)) + '</div>' +
          '<div style="flex:1;min-width:0;font:600 13.5px Inter;">' + esc(m.name) + ' ' + hcpBadge(trip, m.uid) + '</div>' +
          hcpInput(trip, m.uid, "width:72px;flex:0 0 72px;text-align:center;padding:8px 4px;") +
          '</div>' + hcpKindControls(trip, m.uid);
      }).join("") +
      strokeModeToggle(trip) +
      '</div>';
  }


  // ---------- shared playing groups per round ----------
  // trip.dayGroups is {dayId: {groupId: {name, order, uids:[...]}}} — who
  // actually played together that day, shared by the whole trip. Names are
  // optional ("Team 1", "Team 2"... until someone names it). A deleted group
  // is stored as null. A player can be in only one group per day.
  function dayGroups(trip, dayId){
    var raw = (trip.dayGroups || {})[dayId] || {};
    var uids = golfers(trip).map(function(m){ return m.uid; });
    return Object.keys(raw).filter(function(k){ return raw[k]; }).map(function(k){
      var g = raw[k];
      return {id: k, name: g.name || "", order: g.order || 0, uids: (g.uids || []).filter(function(u){ return uids.indexOf(u) !== -1; })};
    }).sort(function(a, b){ return a.order - b.order; });
  }
  function groupLabel(trip, dayId, g){
    if(g.name) return g.name;
    var idx = dayGroups(trip, dayId).map(function(x){ return x.id; }).indexOf(g.id);
    return "Team " + (idx + 1);
  }
  function groupOf(trip, dayId, uid){
    return dayGroups(trip, dayId).filter(function(g){ return g.uids.indexOf(uid) !== -1; })[0] || null;
  }
  // Scoring lock: once a day has groups, each player keeps score only for
  // their own group that day, and the scorecard shows just that group. The
  // organizer can still fix any score from the Leaderboard tab. Days with
  // no groups stay open to everyone. Once scores are in, only the organizer
  // can change that day's groups (so nobody can move into another card).
  // Groups only take effect once EVERY golfer playing is in one. A half-set
  // day (say, one player dropped into "1st Tee Time") would otherwise hide
  // everyone else's card, so until it's complete the day stays open.
  function ungroupedGolfers(trip, dayId){
    var gs = dayGroups(trip, dayId);
    return golfers(trip).filter(function(m){ return !gs.some(function(g){ return g.uids.indexOf(m.uid) !== -1; }); });
  }
  function groupsLocked(trip, dayId){
    var gs = dayGroups(trip, dayId);
    return gs.some(function(g){ return g.uids.length; }) && !ungroupedGolfers(trip, dayId).length;
  }
  function myDayGroup(trip, dayId){ var me = myUid(); return me && groupsLocked(trip, dayId) ? groupOf(trip, dayId, me) : null; }
  function canScore(trip, dayId, uid, viaBoard){
    if(!trip || !groupsLocked(trip, dayId)) return true;
    if(viaBoard && isTripOrganizer(trip)) return true;
    var g = myDayGroup(trip, dayId);
    return !!(g && g.uids.indexOf(uid) !== -1);
  }
  function dayHasScores(trip, dayId){
    var hs = (trip.holeScores || {})[dayId] || {}, sc = (trip.scores || {})[dayId] || {};
    return Object.keys(hs).some(function(u){ return (hs[u] || []).some(function(x){ return typeof x === "number"; }); }) ||
      Object.keys(sc).some(function(u){ return typeof sc[u] === "number"; });
  }
  function canEditGroups(trip, dayId){ return !dayHasScores(trip, dayId) || isTripOrganizer(trip); }
  function writeGroups(dayId, changes){
    var trip = state.currentTrip; if(!trip) return;
    if(!canEditGroups(trip, dayId)){ render(); return; }
    trip.dayGroups = trip.dayGroups || {}; trip.dayGroups[dayId] = trip.dayGroups[dayId] || {};
    Object.keys(changes).forEach(function(gid){
      if(changes[gid] === null) trip.dayGroups[dayId][gid] = null;
      else trip.dayGroups[dayId][gid] = Object.assign({}, trip.dayGroups[dayId][gid] || {}, changes[gid]);
    });
    render();
    var db = getDb(); if(!db) return;
    var patch = {dayGroups: {}}; patch.dayGroups[dayId] = changes;
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }
  function addDayGroup(dayId){
    var trip = state.currentTrip; if(!trip) return;
    var gs = dayGroups(trip, dayId);
    var ch = {}; ch[genId("grp")] = {name: "", order: (gs.length ? gs[gs.length - 1].order + 1 : 0), uids: []};
    writeGroups(dayId, ch);
  }
  function renameDayGroup(dayId, gid, name){
    var ch = {}; ch[gid] = {name: String(name || "").trim().slice(0, 30)}; writeGroups(dayId, ch);
  }
  function deleteDayGroup(dayId, gid){
    var ch = {}; ch[gid] = null; writeGroups(dayId, ch);
  }
  function addToGroup(dayId, gid, uid){
    var trip = state.currentTrip; if(!trip || !uid) return;
    var ch = {};
    dayGroups(trip, dayId).forEach(function(g){
      if(g.id === gid){ if(g.uids.indexOf(uid) === -1) ch[g.id] = {uids: g.uids.concat([uid])}; }
      else if(g.uids.indexOf(uid) !== -1) ch[g.id] = {uids: g.uids.filter(function(u){ return u !== uid; })};
    });
    writeGroups(dayId, ch);
  }
  function removeFromGroup(dayId, gid, uid){
    var trip = state.currentTrip; if(!trip) return;
    var g = dayGroups(trip, dayId).filter(function(x){ return x.id === gid; })[0]; if(!g) return;
    var ch = {}; ch[gid] = {uids: g.uids.filter(function(u){ return u !== uid; })}; writeGroups(dayId, ch);
  }
  function copyGroups(dayId, fromDayId){
    var trip = state.currentTrip; if(!trip) return;
    var ch = {};
    dayGroups(trip, fromDayId).forEach(function(g, i){ ch[genId("grp")] = {name: g.name, order: i, uids: g.uids.slice()}; });
    writeGroups(dayId, ch);
  }
  function toggleGroupsFor(dayId){
    state.openGroupsFor = state.openGroupsFor === dayId ? null : dayId; render();
  }
  function setPlayViewGroup(gid){ state.play.groupId = gid || null; state.play.hole = null; render(); }
  function setBoardGroup(gid){ state.play.boardGroup = gid || null; render(); }

  // Editor used on the Leaderboard tab and inside play mode.
  function renderGroupsEditor(trip, dayId){
    var gs = dayGroups(trip, dayId);
    if(gs.length && !canEditGroups(trip, dayId)){
      return '<div class="col" style="gap:8px;"><div style="font:500 12px/1.45 Inter;color:var(--text-secondary);">Scores are in for this round, so only the organizer can change the groups now. Each player keeps score for their own group.</div>' +
        gs.map(function(g){ return '<div class="gcard"><div style="font:700 13.5px Inter;">' + esc(groupLabel(trip, dayId, g)) + '</div><div style="font:500 13px/1.5 Inter;color:var(--text-secondary);">' +
          esc(g.uids.map(function(u){ return (memberByUid(trip, u) || {}).name || "?"; }).join(", ")) + '</div></div>'; }).join("") + '</div>';
    }
    var members = golfers(trip);
    var assigned = {};
    gs.forEach(function(g){ g.uids.forEach(function(u){ assigned[u] = g; }); });
    var unassigned = members.filter(function(m){ return !assigned[m.uid]; });
    var otherDay = (trip.itinerary || []).filter(function(d){ return d.id !== dayId && dayGroups(trip, d.id).length; })[0];
    var cards = gs.map(function(g, idx){
      var players = g.uids.map(function(u){
        var m = memberByUid(trip, u);
        return '<div class="gplayer"><div class="avatar" style="width:26px;height:26px;font-size:10px;">' + esc(initials(m.name)) + '</div>' +
          '<div style="flex:1;min-width:0;font:600 13px Inter;">' + esc(m.name) + '<span class="hcp-tag" style="margin-left:6px;">HCP ' + esc(fmtHcp(getHcp(trip, u))) + '</span></div>' +
          '<button class="item-icon-btn danger" onclick="__gt.removeFromGroup(\'' + dayId + '\',\'' + g.id + '\',\'' + u + '\')" aria-label="Remove ' + esc(m.name) + ' from group">✕</button></div>';
      }).join("");
      var opts = '<option value="">+ Add player…</option>' + members.filter(function(m){ return g.uids.indexOf(m.uid) === -1; }).map(function(m){
        var other = assigned[m.uid];
        return '<option value="' + esc(m.uid) + '">' + esc(m.name) + (other ? ' (move from ' + esc(groupLabel(trip, dayId, other)) + ')' : '') + '</option>';
      }).join("");
      return '<div class="gcard">' +
        '<div class="row" style="gap:8px;">' +
          '<input class="field" style="flex:1;padding:8px 10px;font-weight:700;" maxlength="30" placeholder="Team ' + (idx + 1) + ' — tap to name it" value="' + esc(g.name) + '" ' +
            'onchange="__gt.renameDayGroup(\'' + dayId + '\',\'' + g.id + '\',this.value)" onkeydown="if(event.key===\'Enter\'){this.blur()}">' +
          '<button class="item-icon-btn danger" onclick="__gt.deleteDayGroup(\'' + dayId + '\',\'' + g.id + '\')" aria-label="Delete group">' + ICONS.trash + '</button>' +
        '</div>' +
        (players || '<div class="emptylist" style="padding:4px 2px;">No players yet</div>') +
        (g.uids.length >= members.length ? '' : '<select class="field" style="padding:8px 10px;" onchange="__gt.addToGroup(\'' + dayId + '\',\'' + g.id + '\',this.value)">' + opts + '</select>') +
        '</div>';
    }).join("");
    return '<div class="col" style="gap:8px;">' +
      '<div style="font:500 12px/1.45 Inter;color:var(--text-secondary);">Who played together this round. The leaderboard shows each player’s group, games are scored within a group, and handicap strokes come off each group’s low man.</div>' +
      cards +
      (gs.length === 0 && otherDay ? '<button class="btn btn-secondary btn-sm" onclick="__gt.copyGroups(\'' + dayId + '\',\'' + otherDay.id + '\')">Same groups as ' + esc(otherDay.label) + '</button>' : '') +
      '<button class="btn btn-secondary btn-sm" onclick="__gt.addDayGroup(\'' + dayId + '\')">' + ICONS.plus + ' Add group</button>' +
      (gs.length && unassigned.length ? '<div style="font:500 11.5px Inter;color:var(--text-tertiary);">Not in a group yet: ' + esc(unassigned.map(function(m){ return m.name; }).join(", ")) + '</div>' : '') +
      '</div>';
  }



  // ---------- brand illustrations ----------
  // Original, hand-drawn SVG scenes used behind hero cards (no stock or
  // licensed artwork). Each fills its card; text sits on the dark fade.
  function scene(kind){
    var fade = '<linearGradient id="sf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1f14" stop-opacity=".28"/><stop offset=".45" stop-color="#0b1f14" stop-opacity=".22"/><stop offset="1" stop-color="#0b1f14" stop-opacity=".78"/></linearGradient>';
    var palm = function(x, y, s, c){
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + c + '">' +
        '<path d="M0 0 C 4 -40 2 -80 10 -120 L 14 -120 C 8 -80 10 -40 6 0 Z"/>' +
        '<path d="M12 -120 C -10 -132 -34 -128 -48 -112 C -30 -122 -12 -120 12 -116 Z"/>' +
        '<path d="M12 -120 C 34 -134 58 -128 70 -110 C 52 -122 34 -120 12 -115 Z"/>' +
        '<path d="M12 -121 C 0 -146 -22 -152 -38 -146 C -18 -142 -2 -134 11 -117 Z"/>' +
        '<path d="M12 -121 C 26 -146 48 -150 62 -142 C 44 -140 28 -132 13 -117 Z"/>' +
        '<path d="M12 -121 C 8 -150 16 -164 26 -170 C 20 -156 18 -140 14 -118 Z"/></g>';
    };
    var flag = function(x, y){
      return '<ellipse cx="' + x + '" cy="' + (y + 2) + '" rx="34" ry="7" fill="#7FC77F" opacity=".9"/>' +
        '<line x1="' + x + '" y1="' + (y + 2) + '" x2="' + x + '" y2="' + (y - 46) + '" stroke="#FFFCF7" stroke-width="2"/>' +
        '<path d="M' + x + ' ' + (y - 46) + ' l 22 7 l -22 7 z" fill="#E8504A"/>';
    };
    var body;
    if(kind === "beach"){
      body = '<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7EC8E3"/><stop offset="1" stop-color="#D9F0F4"/></linearGradient>' + fade + '</defs>' +
        '<rect width="400" height="220" fill="url(#sk)"/>' +
        '<circle cx="320" cy="62" r="26" fill="#FFF3C9"/>' +
        '<rect y="118" width="400" height="44" fill="#2E8FB0"/><path d="M0 128 Q 50 124 100 128 T 200 128 T 300 128 T 400 128" stroke="#BFE6F0" stroke-width="2" fill="none" opacity=".7"/>' +
        '<path d="M0 156 Q 120 140 260 150 T 400 146 V220 H0Z" fill="#F1DDB8"/>' +
        '<g stroke="#6B4F36" stroke-width="3"><line x1="210" y1="122" x2="400" y2="122"/></g>' +
        '<g stroke="#6B4F36" stroke-width="2">' + [220,250,280,310,340,370].map(function(x){ return '<line x1="' + x + '" y1="122" x2="' + x + '" y2="140"/>'; }).join("") + '</g>' +
        palm(48, 200, 0.95, "#1F3D2B") + palm(92, 206, 0.72, "#2A5038") + '<rect width="400" height="220" fill="url(#sf)"/>';
    } else if(kind === "day"){
      body = '<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ED3EA"/><stop offset="1" stop-color="#EAF6F2"/></linearGradient>' + fade + '</defs>' +
        '<rect width="400" height="220" fill="url(#sk)"/>' +
        '<g fill="#fff" opacity=".9"><ellipse cx="90" cy="48" rx="34" ry="10"/><ellipse cx="112" cy="42" rx="22" ry="10"/><ellipse cx="290" cy="34" rx="28" ry="8"/></g>' +
        '<path d="M0 120 Q 100 92 210 112 T 400 100 V220 H0Z" fill="#9CC98E"/>' +
        '<path d="M0 150 Q 140 116 260 138 T 400 128 V220 H0Z" fill="#5FA56A"/>' +
        '<path d="M-10 220 C 80 170 180 160 300 150 C 340 147 380 150 410 156 V220Z" fill="#3E8A55"/>' +
        flag(300, 152) + palm(30, 208, 0.9, "#24533A") + palm(372, 196, 0.62, "#2E6145") +
        '<ellipse cx="160" cy="196" rx="26" ry="7" fill="#EAD9B4"/>' +
        '<rect width="400" height="220" fill="url(#sf)"/>';
    } else {
      body = '<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7B267"/><stop offset=".55" stop-color="#F79D65"/><stop offset="1" stop-color="#F4845F"/></linearGradient>' + fade + '</defs>' +
        '<rect width="400" height="220" fill="url(#sk)"/>' +
        '<circle cx="292" cy="104" r="40" fill="#FFE3A8"/>' +
        '<g stroke="#7A3E2E" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M110 46 l6 4 l6 -4"/><path d="M128 36 l5 3 l5 -3"/></g>' +
        '<path d="M0 128 Q 110 98 220 120 T 400 108 V220 H0Z" fill="#C9875B" opacity=".55"/>' +
        '<path d="M0 150 Q 150 118 270 140 T 400 132 V220 H0Z" fill="#4E8A57"/>' +
        '<path d="M-10 220 C 90 172 200 164 300 156 C 340 153 380 156 410 160 V220Z" fill="#2F6B45"/>' +
        flag(268, 158) + palm(40, 214, 1, "#1D3A28") + palm(86, 216, 0.74, "#24452F") + palm(366, 208, 0.7, "#1D3A28") +
        '<rect width="400" height="220" fill="url(#sf)"/>';
    }
    return '<svg class="scene" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + body + '</svg>';
  }


  // ---------- brand photos ----------
  // Unsplash photos (Unsplash License: free to use, credit the
  // photographer). Embedded as data URIs because the published page can't
  // load images from other sites. Each one shows a small photographer
  // credit linking back to Unsplash.
  var PHOTOS = {"home": {"src": "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app/photos/home.jpg", "by": "Sugar Golf", "user": "sugargolf"}, "trip": {"src": "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app/photos/trip.jpg", "by": "Gene Gallin", "user": "genefoto"}, "guide": {"src": "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app/photos/guide.jpg", "by": "High Tide Content", "user": "hightidecontent"}, "budget": {"src": "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app/photos/budget.jpg", "by": "Kenan Kitchen", "user": "kitchen"}, "bachelor": {"src": "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app/photos/bachelor.jpg", "by": "Wil Stewart", "user": "wilstewart3"}, "premium": {"src": "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app/photos/premium.jpg", "by": "Bryce Wendler", "user": "bgwendler"}, "relaxed": {"src": "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app/photos/relaxed.jpg", "by": "Kirk Van Nort", "user": "jamespatrick"}, "m_bahamas": {"src": "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app/photos/m_bahamas.jpg", "by": "Kedar Gadge", "user": "kedar9"}, "m_hhi": {"src": "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app/photos/m_hhi.jpg", "by": "Nikhil Mistry", "user": "nikhil_m7"}, "m_pine": {"src": "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app/photos/m_pine.jpg", "by": "Eric Hooper", "user": "svengeiss"}, "m_scott": {"src": "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app/photos/m_scott.jpg", "by": "Brice Cooper", "user": "brice_cooper18"}, "m_orl": {"src": "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app/photos/m_orl.jpg", "by": "Philip Arambula", "user": "philiparambula"}, "m_mesa": {"src": "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app/photos/m_mesa.jpg", "by": "Andrew Ruiz", "user": "andrewruiz"}};
  var TEMPLATE_PHOTO = {"mb-budget":"budget","mb-bachelor":"bachelor","mb-premium":"premium","mb-relaxed":"relaxed"};
  function photoCredit(key){
    var ph = PHOTOS[key]; if(!ph) return "";
    var utm = "?utm_source=golftripos&utm_medium=referral";
    return '<a class="credit" href="https://unsplash.com/@' + ph.user + utm + '" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">Photo: ' + esc(ph.by) + ' / Unsplash</a>';
  }
  function heroPhoto(key){
    var ph = PHOTOS[key]; if(!ph) return scene("day");
    return '<img class="scene photo" src="' + ph.src + '" alt="">' + '<div class="scene-fade"></div>' + photoCredit(key);
  }


  // ---------- trip cover photo ----------
  // trip.cover = {type:"preset", key} (one of COVER_CHOICES) or
  // {type:"upload", thumb, by, at}. An uploaded photo's full-size image
  // lives in trips/<id>/media/cover (kept out of the trip doc's 256 KB
  // budget); a small thumbnail rides on the trip doc so trip lists can
  // show it without an extra read.
  var COVER_CHOICES = [
    {key:"trip", label:"The foursome"}, {key:"home", label:"Cheers on the course"}, {key:"budget", label:"Cart on the fairway"},
    {key:"premium", label:"Golden hour green"}, {key:"bachelor", label:"Sunset beers"}, {key:"relaxed", label:"Pier at sunrise"},
    {key:"guide", label:"Myrtle Beach shoreline"}
  ];
  var coverFull = {};
  function tripCover(trip){
    var c = trip.cover || {};
    if(c.type === "upload" && c.thumb) return {src: coverFull[trip.id] || c.thumb, thumb: c.thumb, key: null, by: c.by || "",
      fit: c.fit === "whole" ? "whole" : "fill", posY: typeof c.posY === "number" ? Math.max(0, Math.min(100, c.posY)) : 50};
    var key = (c.type === "preset" && PHOTOS[c.key]) ? c.key : "trip";
    return {src: PHOTOS[key].src, thumb: PHOTOS[key].src, key: key};
  }
  function loadTripCover(trip){
    var c = trip.cover || {};
    if(c.type !== "upload" || coverFull[trip.id] !== undefined) return;
    coverFull[trip.id] = null;
    var db = getDb(); if(!db) { delete coverFull[trip.id]; return; }
    db.doc("trips/" + trip.id + "/media/cover").get().then(function(snap){
      if(snap.exists && snap.data().data){ coverFull[trip.id] = snap.data().data; render(); }
    }).catch(function(){ delete coverFull[trip.id]; });
  }
  function tripCoverHero(trip){
    var cv = tripCover(trip);
    loadTripCover(trip);
    // Uploaded photos can "Show the whole photo" (fitted, with a blurred copy
    // filling the sides, so a tall group selfie keeps everyone's face) or
    // fill the banner with a chosen up/down position.
    var img = cv.key ? '<img class="scene photo" src="' + cv.src + '" alt="">'
      : cv.fit === "whole"
        ? '<img class="scene photo cover-blur" src="' + cv.src + '" alt=""><img class="scene photo cover-whole" src="' + cv.src + '" alt="">'
        : '<img class="scene photo" src="' + cv.src + '" alt="" style="object-position:50% ' + cv.posY + '%;">';
    return img + '<div class="scene-fade"></div>' +
      (cv.key ? photoCredit(cv.key) : (cv.by ? '<span class="credit">Photo: ' + esc(firstName(cv.by)) + '</span>' : '')) +
      '<button class="cover-btn" onclick="__gt.openCoverPicker()" aria-label="Change cover photo">' + ICONS.camera + '<span>Change cover</span></button>';
  }
  function openCoverPicker(){
    if(!state.profile){ requireName("generic"); return; }
    state.coverPicker = true; state.coverError = null; render();
  }
  function closeCoverPicker(){ state.coverPicker = false; render(); }
  function setCoverPreset(key){
    var trip = state.currentTrip, db = getDb(); if(!trip || !PHOTOS[key]) return;
    var c = {type: "preset", key: key, thumb: null, by: null, at: nowIso()};
    trip.cover = c; state.coverPicker = false; render();
    if(db) db.doc("trips/" + trip.id).update({cover: c}).catch(function(){});
  }
  function saveCoverAdjust(patch){
    var trip = state.currentTrip, db = getDb(); if(!trip || !trip.cover || trip.cover.type !== "upload") return;
    Object.assign(trip.cover, patch); render();
    if(db) db.doc("trips/" + trip.id).update({cover: patch}).catch(function(){});
  }
  function setCoverFit(fit){ saveCoverAdjust({fit: fit === "whole" ? "whole" : "fill"}); }
  function setCoverPos(v){ var n = Math.max(0, Math.min(100, parseInt(v, 10) || 0)); saveCoverAdjust({posY: n, fit: "fill"}); }
  function previewCoverPos(v){ var el = document.querySelector(".hero img.scene.photo"); if(el) el.style.objectPosition = "50% " + (parseInt(v, 10) || 0) + "%"; }
  function pickCoverUpload(){ var el = document.getElementById("cover-input"); if(el) el.click(); }
  function uploadCover(fileList){
    var trip = state.currentTrip, db = getDb(), file = fileList && fileList[0];
    if(!trip || !db || !file) return;
    state.coverBusy = true; state.coverError = null; render();
    loadImage(file).then(function(r){
      var full = encodeImage(r.img, 1400, 240000, 0.82), thumb = encodeImage(r.img, 360, 24000, 0.7);
      URL.revokeObjectURL(r.url);
      return db.doc("trips/" + trip.id + "/media/cover").set({data: full.data, at: nowIso()}).then(function(){
        coverFull[trip.id] = full.data;
        var c = {type: "upload", key: null, thumb: thumb.data, by: state.profile ? state.profile.name : "", at: nowIso(), fit: "fill", posY: 50};
        trip.cover = c;
        return db.doc("trips/" + trip.id).update({cover: c});
      });
    }).then(function(){ state.coverBusy = false; state.coverPicker = false; render(); },
      function(){ state.coverBusy = false; state.coverError = "That photo couldn’t be used — try a different one."; render(); });
    var input = document.getElementById("cover-input"); if(input) input.value = "";
  }
  function renderCoverPicker(){
    var trip = state.currentTrip;
    if(!state.coverPicker || !trip) return "";
    var cur = tripCover(trip);
    return '<div class="overlay" onclick="if(event.target===this)__gt.closeCoverPicker()"><div class="modal cover-modal">' +
      '<div class="between"><div class="modal-title">Trip cover photo</div><button class="iconbtn" onclick="__gt.closeCoverPicker()" aria-label="Close">✕</button></div>' +
      '<input type="file" id="cover-input" accept="image/*" style="display:none" onchange="__gt.uploadCover(this.files)">' +
      '<button class="btn btn-primary btn-block" onclick="__gt.pickCoverUpload()"' + (state.coverBusy ? ' disabled' : '') + '>' + ICONS.camera + (state.coverBusy ? ' Uploading…' : ' Upload your own photo') + '</button>' +
      (state.coverError ? '<div class="banner banner-danger">' + esc(state.coverError) + '</div>' : '') +
      (cur.key ? '' : '<div class="card col cover-adjust" style="gap:8px;">' +
        '<div class="section-label">Adjust your photo</div>' +
        '<div class="miniseg"><button class="' + (cur.fit === "whole" ? "on" : "") + '" onclick="__gt.setCoverFit(\'whole\')">Show the whole photo</button><button class="' + (cur.fit !== "whole" ? "on" : "") + '" onclick="__gt.setCoverFit(\'fill\')">Fill the banner</button></div>' +
        (cur.fit === "whole" ? '<div style="font:500 12px/1.45 Inter;color:var(--text-secondary);">Best for tall photos like group selfies: everyone stays in the picture.</div>'
          : '<label style="font:600 12.5px Inter;color:var(--text-secondary);">Move the photo up or down<input type="range" min="0" max="100" step="5" value="' + cur.posY + '" style="width:100%;margin-top:6px;" oninput="__gt.previewCoverPos(this.value)" onchange="__gt.setCoverPos(this.value)"></label>' +
            '<div style="font:500 11.5px Inter;color:var(--text-tertiary);">Left shows the top of the photo, right the bottom.</div>') +
        '</div>') +
      '<div class="section-label">Or pick one</div>' +
      '<div class="cover-grid">' + COVER_CHOICES.map(function(c){
        return '<button class="cover-opt' + (cur.key === c.key ? ' on' : '') + '" onclick="__gt.setCoverPreset(\'' + c.key + '\')"><img src="' + PHOTOS[c.key].src + '" alt=""><span>' + esc(c.label) + '</span>' + photoCredit(c.key).replace('Photo: ', '') + '</button>';
      }).join("") + '</div>' +
      '<div style="font:500 11.5px Inter;color:var(--text-tertiary);">Everyone on the trip sees the cover. Uploaded photos are resized for sharing.</div>' +
      '</div></div>';
  }


  // ---------- beta feedback (standalone web build only) ----------
  // window.__gtFeedback is provided by the beta build's data adapter; the
  // claude.ai version has no feedback button.
  function feedbackLink(){
    if(typeof window.__gtFeedback !== "function") return "";
    return '<button class="btn btn-secondary btn-block" onclick="__gt.openFeedback()">Send feedback on the beta</button>';
  }
  // Small "Send feedback" link at the bottom of every trip and scorecard
  // screen, so testers can report a problem right where it happens. The
  // screen they were on (trip, section, day, hole) goes along with it.
  function feedbackFooter(){
    if(typeof window.__gtFeedback !== "function") return "";
    return '<button type="button" class="fb-footer" onclick="__gt.openFeedback()">' +
      '<span class="fb-ic" aria-hidden="true">💬</span>' +
      '<span class="fb-txt"><span class="fb-t">Something off?</span><span class="fb-s">Tell us about the beta from right here</span></span>' +
      '<span class="fb-go">Send feedback</span></button>';
  }
  function feedbackWhere(){
    var trip = state.currentTrip, bits = [];
    var TAB = {itinerary:"Itinerary", vote:"Vote", chat:"Chat", photos:"Photos", games:"Golf Games", leaderboard:"Leaderboard", members:"Members", swag:"Swag", cup:"Ryder Cup", arrivals:"Arrivals board", settle:"Settle Up", recap:"Trip Recap", dayrecap:"Day Recap", budget:"Budget"};
    if(state.view === "play"){
      var p = state.play || {};
      bits.push(p.tab === "board" ? "Scorecard · Leaderboard" : p.tab === "game" ? "Scorecard · Games" : "Scorecard");
      if(trip && p.dayId){ var d = (trip.itinerary || []).filter(function(x){ return x.id === p.dayId; })[0]; if(d) bits.push(d.label || ""); }
      if(typeof p.hole === "number") bits.push("Hole " + (p.hole + 1));
    } else if(state.view === "trip") bits.push(TAB[state.tripTab] || "Trip overview");
    else bits.push({home:"Home", create:"New trip", join:"Joining a trip", round:"New round", market:"Destination guide"}[state.view] || state.view || "Home");
    if(trip && trip.name && (state.view === "trip" || state.view === "play")) bits.push(trip.name);
    return bits.filter(Boolean).join(" · ");
  }
  // ---------- use on another device (beta web build only) ----------
  // Phone: "Show a code" makes a one-time 8-character code (10 minutes).
  // iPad/computer: "I have a code" links that device to the same trips,
  // with the same name and role, so it doesn't join as a second person.
  // Put the player's own personal link in the home-screen manifest, so
  // "Add to Home Screen" on any phone saves an icon that opens already
  // signed in as them. Browser tabs only.
  var myLinkAsked = {};
  function setManifestFor(tripId, code){
    try {
      var href = code ? "/api/manifest?trip=" + encodeURIComponent(tripId || "") + "&i=" + encodeURIComponent(code) : "/manifest.webmanifest";
      var l = document.querySelector('link[rel="manifest"]');
      if(!l){ l = document.createElement("link"); l.rel = "manifest"; document.head.appendChild(l); }
      if(l.getAttribute("href") !== href) l.setAttribute("href", href);
    } catch(e){}
  }
  function ensureMyLinkInUrl(trip){
    if(!trip || !trip.id || isStandaloneApp() || !window.__gtMemberInvite || !window.__gtMemberInvite.mine) return;
    var params; try { params = new URLSearchParams(window.location.search); } catch(e){ return; }
    if(params.get("i")){ storage_set("golftripos_homelink", {trip: params.get("trip") || trip.id, i: params.get("i")}); return; }
    var hl = storage_get("golftripos_homelink");
    if(hl && hl.trip === trip.id && hl.i){ setManifestFor(hl.trip, hl.i); return; }
    if(!myMemberRecord(trip) || myLinkAsked[trip.id]) return;
    myLinkAsked[trip.id] = true;
    window.__gtMemberInvite.mine(trip.id).then(function(r){
      if(!r || !r.code || !state.currentTrip || state.currentTrip.id !== trip.id) return;
      // Not put in the address bar (people share that); only in the manifest
      // the phone reads when it saves the icon, and remembered for next load.
      storage_set("golftripos_homelink", {trip: trip.id, i: r.code});
      setManifestFor(trip.id, r.code);
    }, function(){});
  }
  // ---------- "paste your invite link" (Home Screen app safety net) ----------
  // On iPhone the Home Screen app has its own sign-in. If someone added the
  // app from the plain address, they land here with no trips: pasting their
  // personal invite link (or just its code) signs this app in as them.
  function pasteInviteCard(){
    if(!window.__gtMemberInvite || !window.__gtMemberInvite.redeem) return "";
    var f = state.pasteInv || {};
    return '<div class="card col paste-inv" style="gap:10px;">' +
      '<div style="font:800 15px Inter;">Got an invite link?</div>' +
      '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);">If your trip isn’t showing, copy the personal link you were texted or emailed (press and hold it, then Copy) and paste it here.</div>' +
      '<div class="row" style="gap:8px;"><input class="field" style="flex:1;min-width:0;" id="paste-inv" placeholder="Paste your invite link" autocomplete="off" autocapitalize="off" value="' + esc(f.typed || "") + '" onkeydown="if(event.key===\'Enter\'){__gt.redeemPastedInvite()}">' +
      '<button class="btn btn-primary btn-sm" onclick="__gt.redeemPastedInvite()"' + (f.busy ? ' disabled' : '') + '>' + (f.busy ? 'Opening…' : 'Open my trip') + '</button></div>' +
      (f.err ? '<div class="banner banner-danger">' + esc(f.err) + '</div>' : '') +
      '</div>';
  }
  function inviteCodeFrom(text){
    text = String(text || "").trim();
    var m = text.match(/[?&]i=([A-Za-z0-9]+)/);
    if(m) return m[1].toUpperCase();
    var c = text.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
    return c.length === 12 ? c : "";
  }
  function redeemPastedInvite(){
    var el = document.getElementById("paste-inv");
    var typed = el ? el.value : "";
    var code = inviteCodeFrom(typed);
    state.pasteInv = {typed: typed};
    if(!code){ state.pasteInv.err = "That doesn’t look like an invite link. Paste the whole link from your text or email."; render(); return; }
    state.pasteInv.busy = true; render();
    window.__gtMemberInvite.redeem(code).then(function(res){
      if(!res || res.bad || !res.uid || !res.trip){
        state.pasteInv = {typed: typed, err: res && res.gone ? "That link was for someone who’s no longer on the trip. Ask the organizer for your own link." : "That link didn’t work. Ask the organizer to send you a new one."};
        render(); return;
      }
      window.__GT_INVITE = res;
      applyInviteRedeem();
      state.pasteInv = null;
      try { var u = new URL(window.location.href); u.search = "?trip=" + encodeURIComponent(res.trip) + "&i=" + encodeURIComponent(code); window.history.replaceState(null, "", u.toString()); } catch(e){}
      subscribeTrips();
      openTrip(res.trip, "overview");
    }, function(e){ state.pasteInv = {typed: typed, err: (e && e.message) || "Couldn’t open that link. Try again."}; render(); });
  }
  function deviceLinkCard(){
    if(!window.__gtDeviceLink) return "";
    var hasMe = !!(state.profile && state.profile.uid && state.profile.name);
    return '<div class="card col devlink-card" style="gap:8px;">' +
      '<div class="row" style="gap:10px;align-items:flex-start;"><span style="font-size:20px;line-height:1;">📱</span><div style="flex:1;min-width:0;">' +
        '<div style="font:800 15px Inter;">Use on another device</div>' +
        '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);">' + (hasMe
          ? 'See your trips on an iPad or computer. Show a code here, then type it on the other device.'
          : 'Already using GolfTripOS on your phone? Show a code there and type it here to see your trips.') + '</div></div></div>' +
      '<div class="row" style="gap:8px;flex-wrap:wrap;">' +
        (hasMe ? '<button class="btn btn-primary btn-sm" onclick="__gt.openDevLink(\'show\')">Show a code</button>' : '') +
        '<button class="btn btn-secondary btn-sm" onclick="__gt.openDevLink(\'enter\')">I have a code</button>' +
      '</div></div>';
  }
  function openDevLink(mode){
    state.devLink = {mode: mode, code: null, busy: mode === "show", err: null};
    render();
    if(mode === "show"){
      window.__gtDeviceLink.create(state.profile).then(function(code){
        if(!state.devLink) return;
        state.devLink.busy = false; state.devLink.code = code; state.devLink.until = Date.now() + 10 * 60000; render();
      }, function(e){ if(!state.devLink) return; state.devLink.busy = false; state.devLink.err = (e && e.message) || "Couldn’t make a code. Try again."; render(); });
    } else setTimeout(function(){ var el = document.getElementById("devlink-code"); if(el) el.focus(); }, 30);
  }
  function closeDevLink(){ state.devLink = null; render(); }
  function redeemDevLink(){
    var el = document.getElementById("devlink-code");
    var code = (el && el.value || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
    if(code.length !== 8){ state.devLink.err = "The code is 8 letters and numbers."; state.devLink.typed = el ? el.value : ""; render(); return; }
    state.devLink.busy = true; state.devLink.err = null; state.devLink.typed = el.value; render();
    window.__gtDeviceLink.redeem(code).then(function(res){
      if(!res || !res.uid){ state.devLink.busy = false; state.devLink.err = "That code didn’t work. It may have expired: show a new one on your phone."; render(); return; }
      storage_set("golftripos_profile", {uid: res.uid, name: res.name});
      state.devLink.busy = false; state.devLink.done = res; render();
      setTimeout(function(){ try { window.location.href = window.location.origin + "/"; } catch(e){ window.location.reload(); } }, 1500);
    }, function(e){ state.devLink.busy = false; state.devLink.err = (e && e.message) || "Couldn’t link this device. Try again."; render(); });
  }
  function renderDevLinkModal(){
    var d = state.devLink; if(!d) return "";
    var body;
    if(d.mode === "show"){
      body = '<div class="modal-title">Use on another device</div>' +
        (d.busy ? '<div class="modal-sub">Making your code…</div>'
          : d.err ? '<div class="banner banner-danger">' + esc(d.err) + '</div>'
          : '<div class="modal-sub">On your iPad or computer, open GolfTripOS, tap <b>I have a code</b> under “Use on another device”, and type:</div>' +
            '<div class="devlink-code">' + esc(d.code.slice(0, 4)) + '&nbsp;' + esc(d.code.slice(4)) + '</div>' +
            '<div style="font:500 12px/1.45 Inter;color:var(--text-tertiary);text-align:center;">Works once, for the next 10 minutes. Don’t share it: whoever types it sees your trips as you.</div>' +
            '<div class="banner" style="font-size:12.5px;line-height:1.45;">On an iPad, add GolfTripOS to the Home Screen <b>first</b> (Safari → Share → Add to Home Screen), open it from that icon, and type the code there. The Home Screen app keeps its own sign-in, separate from Safari.</div>') +
        '<button class="btn btn-secondary" onclick="__gt.closeDevLink()">Done</button>';
    } else if(d.done){
      body = '<div class="modal-title">You’re linked</div><div class="modal-sub">Welcome, ' + esc(firstName(d.done.name)) + '. Loading your trips…</div>';
    } else {
      var iosSafari = /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent || "") && ("ontouchend" in document) && !isStandaloneApp();
      body = '<div class="modal-title">Enter your code</div>' +
        (iosSafari ? '<div class="banner" style="font-size:12.5px;line-height:1.45;">Want GolfTripOS on this Home Screen? Add it <b>before</b> you enter a code (Share → Add to Home Screen), then open it from the icon and enter the code there. Safari and the Home Screen app keep separate sign-ins.</div>' : '') +
        '<div class="modal-sub">On your phone, open GolfTripOS, scroll to “Use on another device” on the home screen and tap <b>Show a code</b>.</div>' +
        '<input class="field devlink-input" id="devlink-code" maxlength="10" autocapitalize="characters" autocomplete="one-time-code" placeholder="ABCD 2345" value="' + esc(d.typed || "") + '" onkeydown="if(event.key===\'Enter\'){__gt.redeemDevLink()}">' +
        (d.err ? '<div class="banner banner-danger">' + esc(d.err) + '</div>' : '') +
        '<div class="row" style="gap:8px;"><button class="btn btn-secondary" style="flex:1;" onclick="__gt.closeDevLink()">Cancel</button>' +
        '<button class="btn btn-primary" style="flex:1;" onclick="__gt.redeemDevLink()"' + (d.busy ? ' disabled' : '') + '>' + (d.busy ? 'Linking…' : 'Link this device') + '</button></div>';
    }
    return '<div class="overlay" onclick="if(event.target===this)__gt.closeDevLink()"><div class="modal" role="dialog" aria-modal="true">' + body + '</div></div>';
  }
  function openFeedback(){ state.feedbackOpen = true; state.feedbackSent = false; state.feedbackErr = null; render(); setTimeout(function(){ var el = document.getElementById("fb-text"); if(el) el.focus(); }, 30); }
  function closeFeedback(){ state.feedbackOpen = false; render(); }
  function sendFeedback(){
    var el = document.getElementById("fb-text");
    var msg = (el && el.value || "").trim();
    if(!msg) return;
    state.feedbackBusy = true; render();
    window.__gtFeedback({name: state.profile ? state.profile.name : "", message: msg.slice(0, 4000),
      page: (feedbackWhere() + (state.currentTrip && state.currentTrip.id && (state.view === "trip" || state.view === "play") ? " [trip " + state.currentTrip.id + "]" : "")).slice(0, 300)}).then(function(){
      state.feedbackBusy = false; state.feedbackSent = true; render();
    }, function(){ state.feedbackBusy = false; state.feedbackErr = "Couldn’t send — check your connection and try again."; render(); });
  }
  function renderFeedbackModal(){
    if(!state.feedbackOpen) return "";
    return '<div class="overlay" onclick="if(event.target===this)__gt.closeFeedback()"><div class="modal">' +
      (state.feedbackSent
        ? '<div class="modal-title">Thanks!</div><div class="modal-sub">Got it — this goes straight to the GolfTripOS team.</div><button class="btn btn-primary" onclick="__gt.closeFeedback()">Done</button>'
        : '<div class="modal-title">Send feedback</div><div class="modal-sub">What’s working, what’s confusing, what’s missing?</div>' +
          '<div style="font:500 12px/1.45 Inter;color:var(--text-tertiary);margin-top:-4px;">We’ll know you were on: <b>' + esc(feedbackWhere()) + '</b></div>' +
          '<textarea id="fb-text" class="field" rows="5" maxlength="4000" placeholder="Type here…"></textarea>' +
          (state.feedbackErr ? '<div class="banner banner-danger">' + esc(state.feedbackErr) + '</div>' : '') +
          '<div class="row" style="gap:8px;"><button class="btn btn-secondary" style="flex:1;" onclick="__gt.closeFeedback()">Cancel</button>' +
          '<button class="btn btn-primary" style="flex:1;" onclick="__gt.sendFeedback()"' + (state.feedbackBusy ? ' disabled' : '') + '>' + (state.feedbackBusy ? 'Sending…' : 'Send') + '</button></div>') +
      '</div></div>';
  }

  // ---------- feature switches ----------
  // Archived features stay in the code (and any data already saved stays
  // in the db) — flip a switch back to true to bring one back.
  var FEATURES = {
    vote: false,       // Vote / polls tab — archived Nov 2026, kept for later
    holePhotos: false, // golfer-added per-hole photos — turned off Nov 2026 (too much work for players)
    holeVisual: false  // whole Aerial/Photos panel under the hole number — removed Nov 2026, kept for later
  };

  // ---------- trip photos ----------
  // Photos live in the trip's shared db (no extra permission, so the
  // public invite link keeps working for everyone): each photo is a small
  // card doc in trips/<id>/photos (thumbnail + who/when/which day) and the
  // full-size image (downscaled to fit the store's 256 KB-per-document
  // limit) in trips/<id>/photoFull/<same id>, loaded only when opened.
  var unsubPhotos = null;
  var photoFullCache = {};
  function subscribePhotos(tripId){
    if(state.photosTripId === tripId && unsubPhotos) return;
    unsubscribePhotos();
    state.photosTripId = tripId;
    state.photosLoaded = false;
    whenDbReady(function(db){
      if(state.photosTripId !== tripId) return;
      unsubPhotos = db.collection("trips/" + tripId + "/photos").orderBy("createdAt", "desc").limit(500).onSnapshot(
        function(snap){
          state.photosLoaded = true;
          state.photos = snap.docs.map(function(d){ return Object.assign({id: d.id}, d.data()); });
          render();
        },
        function(err){ state.photosLoaded = true; state.dbError = err.code; render(); }
      );
    });
  }
  function unsubscribePhotos(){
    if(unsubPhotos){ unsubPhotos(); unsubPhotos = null; }
    state.photosTripId = null; state.photos = []; state.photosLoaded = false; state.photoOpen = null;
  }
  function loadImage(file){
    return new Promise(function(resolve, reject){
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function(){ resolve({img: img, url: url}); };
      img.onerror = function(){ URL.revokeObjectURL(url); reject(new Error("unreadable")); };
      img.src = url;
    });
  }
  function encodeImage(img, maxDim, maxChars, quality){
    var w = img.naturalWidth, h = img.naturalHeight;
    var dim = maxDim, q = quality, out = "";
    for(var tries = 0; tries < 8; tries++){
      var scale = Math.min(1, dim / Math.max(w, h));
      var cw = Math.max(1, Math.round(w * scale)), ch = Math.max(1, Math.round(h * scale));
      var c = document.createElement("canvas"); c.width = cw; c.height = ch;
      var ctx = c.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cw, ch); ctx.drawImage(img, 0, 0, cw, ch);
      out = c.toDataURL("image/jpeg", q);
      if(out.length <= maxChars) return {data: out, w: cw, h: ch};
      if(q > 0.55) q -= 0.1; else dim = Math.round(dim * 0.8);
    }
    return {data: out, w: 0, h: 0};
  }
  function photoDefaultDay(trip){
    var itin = trip.itinerary || [];
    var dd = daysUntil(trip.startDate);
    if(dd !== null && dd <= 0 && -dd < itin.length) return itin[-dd].id;
    return "";
  }
  function setPhotoDay(dayId){ state.photoUploadDay = dayId; render(); }
  function pickPhotos(){
    if(!state.profile){ requireName("generic"); return; }
    var el = document.getElementById("photo-input"); if(el) el.click();
  }
  function uploadPhotos(fileList){
    var trip = state.currentTrip, db = getDb();
    if(!trip || !db) return;
    if(!state.profile){ requireName("generic"); return; }
    var files = Array.prototype.slice.call(fileList || []).filter(function(f){ return /^image\//.test(f.type) || /\.(jpe?g|png|heic|heif|webp|gif)$/i.test(f.name); });
    if(!files.length) return;
    var dayId = state.photoUploadDay !== undefined && state.photoUploadDay !== null ? state.photoUploadDay : photoDefaultDay(trip);
    state.photoUpload = {done: 0, total: files.length, failed: 0, error: null};
    render();
    var chain = Promise.resolve();
    files.forEach(function(file, idx){
      chain = chain.then(function(){
        return loadImage(file).then(function(r){
          var full = encodeImage(r.img, 1600, 240000, 0.82);
          var thumb = encodeImage(r.img, 420, 40000, 0.72);
          URL.revokeObjectURL(r.url);
          var id = genId("ph");
          var createdAt = new Date(Date.now() + idx).toISOString();
          return db.doc("trips/" + trip.id + "/photoFull/" + id).set({data: full.data}).then(function(){
            return db.doc("trips/" + trip.id + "/photos/" + id).set({
              uid: state.profile.uid, name: state.profile.name, dayId: dayId || "",
              caption: "", createdAt: createdAt, thumb: thumb.data, w: full.w, h: full.h
            });
          });
        }).then(function(){ state.photoUpload.done++; render(); }, function(err){
          state.photoUpload.failed++;
          if(err && err.code === "quota_exceeded") state.photoUpload.error = "The trip’s photo storage is full — delete a few photos to add more.";
          render();
        });
      });
    });
    chain.then(function(){
      setTimeout(function(){ if(state.photoUpload && state.photoUpload.done + state.photoUpload.failed >= state.photoUpload.total && !state.photoUpload.failed){ state.photoUpload = null; render(); } }, 1500);
    });
    var input = document.getElementById("photo-input"); if(input) input.value = "";
  }
  function dismissPhotoUpload(){ state.photoUpload = null; render(); }
  function openPhoto(id){
    state.photoOpen = id; state.photoCaptionEdit = false; state.photoConfirmDelete = null; render();
    var trip = state.currentTrip, db = getDb();
    if(!trip || !db || photoFullCache[id]) return;
    db.doc("trips/" + trip.id + "/photoFull/" + id).get().then(function(snap){
      if(snap.exists){ photoFullCache[id] = snap.data().data; if(state.photoOpen === id) render(); }
    }).catch(function(){});
  }
  function closePhoto(){ state.photoOpen = null; state.photoConfirmDelete = null; render(); }
  function cancelDeletePhoto(){ state.photoConfirmDelete = null; render(); }
  function stepPhoto(dir){
    var list = state.photos || [];
    var i = list.map(function(p){ return p.id; }).indexOf(state.photoOpen);
    if(i === -1) return;
    var n = list[(i + dir + list.length) % list.length];
    if(n) openPhoto(n.id);
  }
  function canEditPhoto(trip, ph){
    if(!state.profile) return false;
    if(ph.uid === state.profile.uid) return true;
    var me = memberByUid(trip, state.profile.uid);
    return !!(me && me.role === "organizer");
  }
  function savePhotoCaption(id){
    var trip = state.currentTrip, db = getDb(); if(!trip || !db) return;
    var el = document.getElementById("photo-caption");
    var text = (el && el.value || "").trim().slice(0, 200);
    db.doc("trips/" + trip.id + "/photos/" + id).update({caption: text}).catch(function(){});
    state.photoCaptionEdit = false; render();
  }
  function editPhotoCaption(){ state.photoCaptionEdit = true; render(); setTimeout(function(){ var el = document.getElementById("photo-caption"); if(el) el.focus(); }, 30); }
  function deletePhoto(id){
    var trip = state.currentTrip, db = getDb(); if(!trip || !db) return;
    // window.confirm() is silently blocked inside the claude.ai artifact
    // frame (it just returns false), so confirmation is an in-app step.
    if(state.photoConfirmDelete !== id){ state.photoConfirmDelete = id; render(); return; }
    state.photoConfirmDelete = null;
    db.doc("trips/" + trip.id + "/photos/" + id).delete().catch(function(){});
    db.doc("trips/" + trip.id + "/photoFull/" + id).delete().catch(function(){});
    delete photoFullCache[id];
    state.photoOpen = null; render();
  }

  function renderPhotosTab(trip){
    var itin = trip.itinerary || [];
    var photos = state.photos || [];
    var day = state.photoUploadDay !== undefined && state.photoUploadDay !== null ? state.photoUploadDay : photoDefaultDay(trip);
    var up = state.photoUpload;
    var progress = up ? '<div class="banner' + (up.failed ? ' banner-danger' : '') + '" style="display:flex;align-items:center;gap:8px;">' +
      '<div style="flex:1;">' + (up.done + up.failed < up.total ? 'Uploading ' + (up.done + up.failed + 1) + ' of ' + up.total + '…' : (up.failed ? up.done + ' uploaded, ' + up.failed + ' failed.' : 'All ' + up.total + ' uploaded.')) +
      (up.error ? '<div>' + esc(up.error) + '</div>' : '') + '</div>' +
      (up.done + up.failed >= up.total ? '<button class="btn-ghost" style="border:none;" onclick="__gt.dismissPhotoUpload()">OK</button>' : '') + '</div>' : '';
    var picker = '<div class="card col" style="gap:8px;">' +
      '<input type="file" id="photo-input" accept="image/*" multiple style="display:none" onchange="__gt.uploadPhotos(this.files)">' +
      '<button class="btn btn-primary btn-block btn-big" onclick="__gt.pickPhotos()"' + (up && up.done + up.failed < up.total ? ' disabled' : '') + '>' + ICONS.plus + ' Add photos</button>' +
      (itin.length ? '<div class="row" style="gap:8px;"><div style="font:600 12px Inter;color:var(--text-secondary);flex-shrink:0;">Add to</div>' +
        '<select class="field" style="padding:8px 10px;" onchange="__gt.setPhotoDay(this.value)"><option value=""' + (day ? '' : ' selected') + '>No specific day</option>' +
        itin.map(function(d){ return '<option value="' + esc(d.id) + '"' + (d.id === day ? ' selected' : '') + '>' + esc(d.label) + '</option>'; }).join("") + '</select></div>' : '') +
      '<div style="font:500 11.5px Inter;color:var(--text-tertiary);">Pick several at once. Everyone on the trip sees them right away. Photos are resized for sharing.</div>' +
      '</div>';
    var body;
    if(!state.photosLoaded) body = '<div class="emptylist">Loading photos…</div>';
    else if(!photos.length) body = '<div class="empty" style="padding:24px 8px;"><div class="empty-icon">' + ICONS.camera + '</div><div class="empty-title">No photos yet</div><div class="empty-sub">Be the first — add the shots from today and the whole group can see them.</div></div>';
    else {
      var sections = itin.map(function(d){ return {id: d.id, label: d.label}; }).concat([{id: "", label: "Other photos"}]);
      body = sections.map(function(sec){
        var ps = photos.filter(function(p){ return (p.dayId || "") === sec.id || (sec.id === "" && !itin.some(function(d){ return d.id === p.dayId; })); });
        if(!ps.length) return "";
        return '<div class="col" style="gap:8px;"><div class="between"><div class="section-label">' + esc(sec.label) + '</div><div style="font:600 11.5px Inter;color:var(--text-tertiary);">' + ps.length + ' photo' + (ps.length === 1 ? '' : 's') + '</div></div>' +
          '<div class="photogrid">' + ps.map(function(p){
            return '<button class="photothumb" onclick="__gt.openPhoto(\'' + p.id + '\')" aria-label="Photo by ' + esc(p.name) + '"><img src="' + esc(p.thumb) + '" alt="' + esc(p.caption || ("Photo by " + p.name)) + '" loading="lazy"><span>' + esc(firstName(p.name)) + '</span></button>';
          }).join("") + '</div></div>';
      }).join("");
    }
    return '<div class="col" style="gap:14px;">' + progress + picker + body + '</div>';
  }
  function renderPhotoViewer(){
    var trip = state.currentTrip;
    if(!trip || !state.photoOpen) return "";
    var ph = (state.photos || []).filter(function(p){ return p.id === state.photoOpen; })[0];
    if(!ph) return "";
    var day = (trip.itinerary || []).filter(function(d){ return d.id === ph.dayId; })[0];
    var src = photoFullCache[ph.id] || ph.thumb;
    var when = "";
    try{ when = new Date(ph.createdAt).toLocaleString(undefined, {month: "short", day: "numeric", hour: "numeric", minute: "2-digit"}); }catch(e){}
    var editable = canEditPhoto(trip, ph);
    var captionHtml = state.photoCaptionEdit && editable
      ? '<div class="row" style="gap:6px;"><input class="field" id="photo-caption" maxlength="200" placeholder="Add a caption" value="' + esc(ph.caption || "") + '" onkeydown="if(event.key===\'Enter\'){__gt.savePhotoCaption(\'' + ph.id + '\')}"><button class="btn btn-primary btn-sm" onclick="__gt.savePhotoCaption(\'' + ph.id + '\')">Save</button></div>'
      : (ph.caption ? '<div class="pv-caption">' + esc(ph.caption) + '</div>' : '');
    var multi = (state.photos || []).length > 1;
    return '<div class="pv" role="dialog" aria-label="Photo">' +
      '<div class="pv-top"><button class="pv-btn" onclick="__gt.closePhoto()" aria-label="Close">✕</button>' +
        '<div class="pv-meta"><b>' + esc(ph.name) + '</b><span>' + esc((day ? day.label + ' · ' : '') + when) + '</span></div></div>' +
      '<div class="pv-stage">' +
        (multi ? '<button class="pv-nav" onclick="__gt.stepPhoto(-1)" aria-label="Previous photo">‹</button>' : '') +
        '<img src="' + esc(src) + '" alt="' + esc(ph.caption || ("Photo by " + ph.name)) + '"' + (photoFullCache[ph.id] ? '' : ' class="pv-loading"') + '>' +
        (multi ? '<button class="pv-nav r" onclick="__gt.stepPhoto(1)" aria-label="Next photo">›</button>' : '') +
      '</div>' +
      '<div class="pv-bottom">' + captionHtml +
        (editable && state.photoConfirmDelete === ph.id ? '<div class="pv-confirm"><div>Delete this photo for everyone on the trip?</div><div class="row" style="gap:10px;justify-content:center;"><button class="btn btn-sm pv-del" onclick="__gt.deletePhoto(\'' + ph.id + '\')">Yes, delete</button><button class="btn btn-sm btn-secondary" onclick="__gt.cancelDeletePhoto()">Cancel</button></div></div>' :
        editable && !state.photoCaptionEdit ? '<div class="row" style="gap:14px;justify-content:center;"><button class="pv-link" onclick="__gt.editPhotoCaption()">' + (ph.caption ? 'Edit caption' : 'Add caption') + '</button><button class="pv-link danger" onclick="__gt.deletePhoto(\'' + ph.id + '\')">Delete</button></div>' : '') +
        '<div class="pv-hint">Press and hold the photo to save it to your phone.</div>' +
      '</div></div>';
  }


  // ---------- hole visuals (aerial + group photos) ----------
  // Official hole diagrams can't be copied, so each hole gets:
  //  1) an aerial (satellite) view centered on the course; once anyone taps
  //     the tee, an optional bend point and the green, every future trip
  //     sees a tee-to-green line, yardage and "Dogleg left/right".
  //  2) photos golfers attach to that hole (tee sign, yardage book page).
  // Both are saved per COURSE (not per trip), shared by every trip in the
  // app: courseHoles/<slug>/holes/<n>, courseHoles/<slug>/photos/<id>
  // (thumb + meta) and courseHoles/<slug>/photoFull/<id>.
  var unsubCourseHoles = null, unsubCoursePhotos = null;
  var holePhotoFull = {};
  var holeMap = null, holeMapEl = null, holeMapLayer = null, holeMapKey = "", holeMapTileErrors = 0, holeMapOnOsm = false;
  function courseSlug(name){ return String(name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 120); }
  function subscribeCourse(name){
    var slug = courseSlug(name);
    if(!slug || state.courseSlug === slug) return;
    unsubscribeCourse();
    state.courseSlug = slug; state.courseHoles = {}; state.coursePhotos = [];
    whenDbReady(function(db){
      if(state.courseSlug !== slug) return;
      unsubCourseHoles = db.collection("courseHoles/" + slug + "/holes").onSnapshot(function(snap){
        var out = {}; snap.docs.forEach(function(d){ out[d.id] = d.data(); });
        state.courseHoles = out; render();
      }, function(){});
      unsubCoursePhotos = db.collection("courseHoles/" + slug + "/photos").orderBy("createdAt", "desc").limit(300).onSnapshot(function(snap){
        state.coursePhotos = snap.docs.map(function(d){ return Object.assign({id: d.id}, d.data()); }); render();
      }, function(){});
    });
  }
  function unsubscribeCourse(){
    if(unsubCourseHoles){ unsubCourseHoles(); unsubCourseHoles = null; }
    if(unsubCoursePhotos){ unsubCoursePhotos(); unsubCoursePhotos = null; }
    state.courseSlug = null; state.courseHoles = {}; state.coursePhotos = []; state.holeMapEdit = null;
  }
  function bearing(a, b){
    var toR = Math.PI / 180, y = Math.sin((b[1] - a[1]) * toR) * Math.cos(b[0] * toR);
    var x = Math.cos(a[0] * toR) * Math.sin(b[0] * toR) - Math.sin(a[0] * toR) * Math.cos(b[0] * toR) * Math.cos((b[1] - a[1]) * toR);
    return (Math.atan2(y, x) / toR + 360) % 360;
  }
  function yardsBetween(a, b){ return Math.round(haversineMiles(a[0], a[1], b[0], b[1]) * 1760); }
  function holeShape(hm){
    if(!hm || !hm.tee || !hm.green) return null;
    var pts = hm.bend ? [hm.tee, hm.bend, hm.green] : [hm.tee, hm.green];
    var yds = 0; for(var i = 1; i < pts.length; i++) yds += yardsBetween(pts[i - 1], pts[i]);
    var shape = "Straight";
    if(hm.bend){
      var d = bearing(hm.bend, hm.green) - bearing(hm.tee, hm.bend);
      d = ((d + 540) % 360) - 180;
      if(d > 12) shape = "Dogleg right"; else if(d < -12) shape = "Dogleg left";
    }
    var toBend = hm.bend ? yardsBetween(hm.tee, hm.bend) : null;
    return {pts: pts, yds: yds, shape: shape, toBend: toBend};
  }
  function setHoleVis(tab){ state.holeVisTab = tab; storage_set("golftripos_holevis", tab); render(); }
  function startHoleMapping(){
    if(!state.profile){ requireName("generic"); return; }
    state.holeMapEdit = {hole: state.play.hole, step: "tee", tee: null, bend: null};
    state.holeVisTab = "aerial"; render();
  }
  function cancelHoleMapping(){ state.holeMapEdit = null; holeMapKey = ""; render(); }
  function skipHoleBend(){ if(state.holeMapEdit){ state.holeMapEdit.step = "green"; render(); } }
  function onHoleMapClick(e){
    var ed = state.holeMapEdit;
    if(!ed || !state.play || ed.hole !== state.play.hole) return;
    var pt = [Math.round(e.latlng.lat * 1e6) / 1e6, Math.round(e.latlng.lng * 1e6) / 1e6];
    if(ed.step === "tee"){ ed.tee = pt; ed.step = "bend"; render(); return; }
    if(ed.step === "bend"){ ed.bend = pt; ed.step = "green"; render(); return; }
    if(ed.step === "green"){
      var trip = state.currentTrip, db = getDb(), slug = state.courseSlug;
      var doc = {tee: ed.tee, bend: ed.bend || null, green: pt, by: state.profile ? state.profile.name : "", at: nowIso(),
        course: courseNameForDay(trip, state.play.dayId)};
      state.courseHoles = Object.assign({}, state.courseHoles); state.courseHoles[String(ed.hole + 1)] = doc;
      state.holeMapEdit = null; holeMapKey = ""; render();
      if(db && slug) db.doc("courseHoles/" + slug + "/holes/" + (ed.hole + 1)).set(doc).catch(function(){});
    }
  }
  function ensureHoleMap(){
    if(holeMap || typeof L === "undefined") return !!holeMap;
    holeMapEl = document.createElement("div");
    holeMapEl.className = "holemap";
    holeMap = L.map(holeMapEl, {scrollWheelZoom: false, zoomAnimation: false, fadeAnimation: false, markerZoomAnimation: false});
    var sat = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 19, attribution: "Imagery &copy; Esri, Maxar, Earthstar Geographics"
    }).addTo(holeMap);
    // If satellite tiles can't load in this viewer, fall back to the
    // street map the rest of the app already uses.
    sat.on("tileerror", function(){
      holeMapTileErrors++;
      if(holeMapTileErrors === 4 && !holeMapOnOsm){
        holeMapOnOsm = true; holeMap.removeLayer(sat);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {maxZoom: 19, attribution: "&copy; OpenStreetMap contributors"}).addTo(holeMap);
      }
    });
    holeMapLayer = L.layerGroup().addTo(holeMap);
    holeMap.on("click", onHoleMapClick);
    return true;
  }
  function syncHoleMap(){
    var slot = document.getElementById("holemap-slot");
    if(!slot){ if(holeMapEl && holeMapEl.parentNode) holeMapEl.parentNode.removeChild(holeMapEl); return; }
    if(!ensureHoleMap()){ slot.innerHTML = '<div class="emptylist" style="padding:12px;">Map couldn’t load here.</div>'; return; }
    slot.appendChild(holeMapEl);
    holeMap.invalidateSize();
    var key = slot.getAttribute("data-key") || "";
    if(key === holeMapKey) return;
    holeMapKey = key;
    var data = {};
    try{ data = JSON.parse(slot.getAttribute("data-map") || "{}"); }catch(e){}
    holeMapLayer.clearLayers();
    var pts = (data.pts || []).filter(Boolean);
    if(pts.length > 1) L.polyline(pts, {color: "#fff", weight: 3, dashArray: "6 6", opacity: 0.95}).addTo(holeMapLayer);
    (data.pts || []).forEach(function(p, i, arr){
      if(!p) return;
      var isTee = i === 0, isGreen = i === arr.length - 1 && arr.length > 1 && data.complete;
      L.circleMarker(p, {radius: isTee || isGreen ? 8 : 5, color: "#fff", weight: 2, fillColor: isTee ? "#2D6CDF" : (isGreen ? "#F2C94C" : "#fff"), fillOpacity: 1})
        .bindTooltip(isTee ? "Tee" : (isGreen ? "Green" : "Bend"), {permanent: true, direction: "right", offset: [8, 0], className: "hm-tip"}).addTo(holeMapLayer);
    });
    if(data.complete && pts.length > 1) holeMap.fitBounds(pts, {padding: [36, 36], animate: false, maxZoom: 18});
    else if(pts.length) holeMap.setView(pts[pts.length - 1], 17, {animate: false});
    else if(data.center) holeMap.setView(data.center, 16, {animate: false});
  }

  function pickHolePhoto(){
    if(!state.profile){ requireName("generic"); return; }
    var el = document.getElementById("holephoto-input"); if(el) el.click();
  }
  function uploadHolePhoto(fileList){
    var db = getDb(), slug = state.courseSlug, file = fileList && fileList[0];
    if(!db || !slug || !file || !state.profile) return;
    var hole = state.play.hole + 1;
    state.holePhotoBusy = true; render();
    loadImage(file).then(function(r){
      var full = encodeImage(r.img, 1600, 240000, 0.82), thumb = encodeImage(r.img, 420, 40000, 0.72);
      URL.revokeObjectURL(r.url);
      var id = genId("hp");
      holePhotoFull[id] = full.data;
      return db.doc("courseHoles/" + slug + "/photoFull/" + id).set({data: full.data}).then(function(){
        return db.doc("courseHoles/" + slug + "/photos/" + id).set({hole: hole, thumb: thumb.data, uid: state.profile.uid, name: state.profile.name, createdAt: nowIso()});
      });
    }).then(function(){ state.holePhotoBusy = false; state.holePhotoIdx = 0; render(); }, function(){ state.holePhotoBusy = false; state.holePhotoError = true; render(); });
    var input = document.getElementById("holephoto-input"); if(input) input.value = "";
  }
  function stepHolePhoto(dir){ state.holePhotoIdx = (state.holePhotoIdx || 0) + dir; state.holePhotoConfirm = null; render(); }
  function deleteHolePhoto(id){
    if(state.holePhotoConfirm !== id){ state.holePhotoConfirm = id; render(); return; }
    state.holePhotoConfirm = null;
    var db = getDb(), slug = state.courseSlug; if(!db || !slug) return;
    state.coursePhotos = (state.coursePhotos || []).filter(function(p){ return p.id !== id; });
    render();
    db.doc("courseHoles/" + slug + "/photos/" + id).delete().catch(function(){});
    db.doc("courseHoles/" + slug + "/photoFull/" + id).delete().catch(function(){});
  }
  function cancelDeleteHolePhoto(){ state.holePhotoConfirm = null; render(); }
  function loadHolePhotoFull(id){
    if(holePhotoFull[id] !== undefined || !state.courseSlug) return;
    holePhotoFull[id] = null;
    var db = getDb(); if(!db) return;
    db.doc("courseHoles/" + state.courseSlug + "/photoFull/" + id).get().then(function(snap){
      if(snap.exists){ holePhotoFull[id] = snap.data().data; render(); }
    }).catch(function(){ delete holePhotoFull[id]; });
  }

  function renderHoleVisual(trip, p, courseName, info){
    if(!courseName) return "";
    var h = p.hole, holeKey = String(h + 1);
    var tab = state.holeVisTab || "aerial";
    if(tab === "photos" && !FEATURES.holePhotos) tab = "aerial";
    var photos = (state.coursePhotos || []).filter(function(ph){ return ph.hole === h + 1; });
    var seg = '<div class="hv-seg">' +
      '<button class="' + (tab === "aerial" ? "on" : "") + '" onclick="__gt.setHoleVis(\'aerial\')">Aerial</button>' +
      (FEATURES.holePhotos ? '<button class="' + (tab === "photos" ? "on" : "") + '" onclick="__gt.setHoleVis(\'photos\')">Photos' + (photos.length ? ' (' + photos.length + ')' : '') + '</button>' : '') +
      '<button class="' + (tab === "hide" ? "on" : "") + '" onclick="__gt.setHoleVis(\'hide\')">Hide</button></div>';
    if(tab === "hide") return '<div class="holevis">' + seg + '</div>';
    var body;
    if(tab === "photos"){
      var idx = Math.max(0, Math.min(photos.length - 1, state.holePhotoIdx || 0));
      var input = '<input type="file" id="holephoto-input" accept="image/*" style="display:none" onchange="__gt.uploadHolePhoto(this.files)">';
      if(!photos.length){
        body = input + '<div class="hv-empty"><div>No photo of hole ' + (h + 1) + ' yet.</div><div class="hv-sub">Snap the sign on the tee box or the yardage book page — every trip that plays ' + esc(courseName) + ' will see it.</div>' +
          '<button class="btn btn-primary btn-sm" onclick="__gt.pickHolePhoto()"' + (state.holePhotoBusy ? ' disabled' : '') + '>' + (state.holePhotoBusy ? 'Uploading…' : 'Add photo of this hole') + '</button></div>';
      } else {
        var ph = photos[idx];
        loadHolePhotoFull(ph.id);
        var src = holePhotoFull[ph.id] || ph.thumb;
        var mine = state.profile && ph.uid === state.profile.uid;
        body = input + '<div class="hv-photo"><img src="' + esc(src) + '" alt="Hole ' + (h + 1) + ' photo by ' + esc(ph.name) + '">' +
          (photos.length > 1 ? '<button class="hv-nav" onclick="__gt.stepHolePhoto(-1)"' + (idx === 0 ? ' disabled' : '') + ' aria-label="Previous photo">‹</button><button class="hv-nav r" onclick="__gt.stepHolePhoto(1)"' + (idx === photos.length - 1 ? ' disabled' : '') + ' aria-label="Next photo">›</button>' : '') +
          '</div><div class="hv-bar"><span>' + esc(firstName(ph.name)) + (photos.length > 1 ? ' · ' + (idx + 1) + '/' + photos.length : '') + '</span>' +
          (state.holePhotoConfirm === ph.id
            ? '<span><button class="hv-link danger" onclick="__gt.deleteHolePhoto(\'' + ph.id + '\')">Yes, delete</button><button class="hv-link" onclick="__gt.cancelDeleteHolePhoto()">Cancel</button></span>'
            : '<span>' + (mine ? '<button class="hv-link danger" onclick="__gt.deleteHolePhoto(\'' + ph.id + '\')">Delete</button>' : '') + '<button class="hv-link" onclick="__gt.pickHolePhoto()">' + (state.holePhotoBusy ? 'Uploading…' : '+ Add') + '</button></span>') +
          '</div>';
      }
    } else {
      var hm = (state.courseHoles || {})[holeKey];
      var ed = state.holeMapEdit && state.holeMapEdit.hole === h ? state.holeMapEdit : null;
      var loc = LOCATION_DATA[courseName];
      var shape = holeShape(hm);
      var mapData, key;
      if(ed){
        mapData = {pts: [ed.tee, ed.bend].filter(Boolean), center: hm && hm.green ? hm.green : (loc ? [loc.lat, loc.lng] : null), complete: false};
        key = "edit|" + h + "|" + JSON.stringify(mapData.pts);
      } else if(shape){
        mapData = {pts: shape.pts, complete: true}; key = "hole|" + courseName + "|" + h + "|" + JSON.stringify(shape.pts);
      } else {
        // Start an unmapped hole where the previous hole's green is (holes
        // usually run on from one another), else the course's location.
        var prev = (state.courseHoles || {})[String(h)];
        mapData = {pts: [], center: prev && prev.green ? prev.green : (loc ? [loc.lat, loc.lng] : null)}; key = "course|" + courseName + "|" + h + "|" + (prev && prev.green ? prev.green.join() : "");
      }
      var prompt = ed
        ? '<div class="hv-edit"><b>' + (ed.step === "tee" ? "Tap the tee box" : ed.step === "bend" ? "Tap where it bends (the corner of the dogleg)" : "Tap the middle of the green") + '</b>' +
          '<span>' + (ed.step === "bend" ? '<button class="hv-link" onclick="__gt.skipHoleBend()">Straight hole — skip</button>' : '') + '<button class="hv-link" onclick="__gt.cancelHoleMapping()">Cancel</button></span></div>'
        : '';
      var caption = ed ? '' : (shape
        ? '<div class="hv-bar"><span><b>' + esc(shape.shape) + '</b> · ' + shape.yds + ' yds tee to green' + (shape.toBend ? ' · ' + shape.toBend + ' to the corner' : '') + '</span><button class="hv-link" onclick="__gt.startHoleMapping()">Re-map</button></div>'
        : '<div class="hv-bar"><span>Hole ' + (h + 1) + ' isn’t mapped yet' + (loc ? ' — find it on the aerial' : '') + '</span><button class="hv-link" onclick="__gt.startHoleMapping()">Map this hole</button></div>');
      body = prompt + '<div id="holemap-slot" class="holemap-slot" data-key="' + esc(key) + '" data-map="' + esc(JSON.stringify(mapData)) + '"></div>' + caption;
    }
    return '<div class="holevis">' + seg + body + '</div>';
  }

  // ---------- on-course play mode ----------
  // A full-screen "on the course" view a golfer keeps open for the whole
  // round: one hole at a time with big +/− buttons for everyone in their
  // group, a tap-through to where they stand on the day's leaderboard, and
  // a tab showing live standings for the group's game that day. It reads
  // and writes the same trip.holeScores / trip.scores / trip.teamScores
  // fields as the Leaderboard tab's scorecard panel, so both stay in sync.
  // Who's in "my group" (the foursome on this phone's card) is a per-device
  // choice kept in localStorage; team splits for 2v2 games are shared on
  // the trip (trip.playTeams[dayId][uid] = "A" | "B").
  var AUTO_GAMES = ["skins","nassau","stableford","matchplay","bestball","vegas","scramble"];

  function courseNameForDay(trip, dayId){
    var o = scorecardOverride(trip, dayId);
    if(o) return o;
    var c = courseForDay(trip, dayId);
    return c ? c.title : "";
  }
  function playDefaultDay(trip){
    var itin = trip.itinerary || [];
    var dd = daysUntil(trip.startDate);
    if(dd !== null && dd <= 0){
      var idx = -dd;
      if(idx < itin.length && courseNameForDay(trip, itin[idx].id)) return itin[idx].id;
    }
    var withCourse = itin.filter(function(d){ return courseNameForDay(trip, d.id); })[0];
    return withCourse ? withCourse.id : (itin[0] ? itin[0].id : null);
  }
  function playHoles(trip, dayId, uid){
    var h = (((trip.holeScores || {})[dayId] || {})[uid] || []).slice(0, 18);
    while(h.length < 18) h.push(null);
    return h;
  }
  function myUid(){ return state.profile ? state.profile.uid : null; }
  // Members can mark themselves "not golfing" (here for the fun). They stay
  // on the trip for the itinerary, rides, budget, settle up and swag, but
  // are left off scorecards, groups, games, the Cup and handicaps.
  function isGolfer(m){ return !!m && !m.nonGolfer; }
  function golfers(trip){ return ((trip && trip.members) || []).filter(isGolfer); }
  function memberByUid(trip, uid){
    return (trip.members || []).filter(function(m){ return m.uid === uid; })[0] || null;
  }
  function firstName(n){ return String(n || "").trim().split(/\s+/)[0] || "?"; }
  function fmtToPar(n){ return n === null || n === undefined ? "–" : (n === 0 ? "E" : (n > 0 ? "+" + n : String(n))); }
  function scoreClass(score, par){
    if(typeof score !== "number" || !par) return "";
    var d = score - par;
    if(d <= -2) return "pc-eagle";
    if(d === -1) return "pc-birdie";
    if(d === 0) return "pc-par";
    if(d === 1) return "pc-bogey";
    return "pc-dbl";
  }

  function playGroupKey(tripId, dayId){ return "golftripos_group_" + tripId + "_" + dayId; }
  function playGroup(trip, dayId){
    var gs = dayGroups(trip, dayId);
    if(gs.length && groupsLocked(trip, dayId)){
      var pick = state.play && state.play.groupId ? gs.filter(function(g){ return g.id === state.play.groupId; })[0] : null;
      var mine = myUid() ? groupOf(trip, dayId, myUid()) : null;
      var g = mine || pick || gs.filter(function(x){ return x.uids.length; })[0];
      if(g && g.uids.length) return g.uids.slice();
    }
    var members = golfers(trip);
    var uids = members.map(function(m){ return m.uid; });
    var saved = storage_get(playGroupKey(trip.id, dayId));
    if(saved && saved.length){
      var keep = saved.filter(function(u){ return uids.indexOf(u) !== -1; });
      if(keep.length) return keep;
    }
    var me = myUid();
    var out = [];
    var cap = uids.length <= 5 ? uids.length : 4;
    if(me && uids.indexOf(me) !== -1) out.push(me);
    uids.forEach(function(u){ if(out.length < cap && out.indexOf(u) === -1) out.push(u); });
    return out;
  }
  function firstOpenHole(trip, dayId, uids){
    for(var h = 0; h < 18; h++){
      for(var i = 0; i < uids.length; i++){
        if(typeof playHoles(trip, dayId, uids[i])[h] !== "number") return h;
      }
    }
    return 17;
  }

  // ----- navigation -----
  function setPlayUrl(dayId){
    try{
      var url = new URL(window.location.href);
      if(dayId) url.searchParams.set("play", dayId); else url.searchParams.delete("play");
      window.history.replaceState(null, "", url.toString());
    }catch(e){ /* ignore */ }
  }
  function openPlay(dayId){
    var trip = state.currentTrip;
    state.view = "play";
    state.play = {dayId: dayId || (trip ? playDefaultDay(trip) : null), hole: null, tab: "card", mode: "hole", scope: "day", editingGroup: false, gameId: null};
    setPlayUrl(state.play.dayId);
    render();
    window.scrollTo(0, 0);
  }
  function closePlay(){
    unsubscribeCourse();
    state.view = "trip";
    setPlayUrl(null);
    render();
  }
  function setPlayTab(tab){ state.play.tab = tab; render(); window.scrollTo(0, 0); }
  function setPlayMode(mode){ state.play.mode = mode; render(); }
  function setPlayScope(scope){ state.play.scope = scope; render(); }
  function setPlayDay(dayId){
    state.play.dayId = dayId; state.play.hole = null; state.play.gameId = null;
    setPlayUrl(dayId); render();
  }
  function goHole(idx){
    state.play.hole = Math.max(0, Math.min(17, idx));
    state.holeMapEdit = null; state.holePhotoIdx = 0; state.holePhotoConfirm = null;
    state.play.mode = "hole"; state.play.tab = "card";
    render();
  }
  function setPlayGame(gameId){ state.play.gameId = gameId; render(); }
  function toggleEditGroup(){ state.play.editingGroup = !state.play.editingGroup; render(); }
  function toggleGroupMember(uid){
    var trip = state.currentTrip; if(!trip) return;
    var g = playGroup(trip, state.play.dayId).slice();
    var i = g.indexOf(uid);
    if(i === -1) g.push(uid); else if(g.length > 1) g.splice(i, 1);
    storage_set(playGroupKey(trip.id, state.play.dayId), g);
    render();
  }

  // ----- score writes (optimistic: update the local copy, then the db) -----
  function writeHole(uid, holeIdx, val){
    var trip = state.currentTrip; if(!trip) return;
    var dayId = state.play.dayId;
    if(!canScore(trip, dayId, uid)) return;
    var holes = playHoles(trip, dayId, uid);
    holes[holeIdx] = val;
    var any = holes.some(function(h){ return typeof h === "number"; });
    var total = holes.reduce(function(s, h){ return s + (typeof h === "number" ? h : 0); }, 0);
    trip.holeScores = trip.holeScores || {}; trip.holeScores[dayId] = trip.holeScores[dayId] || {};
    trip.holeScores[dayId][uid] = holes;
    trip.scores = trip.scores || {}; trip.scores[dayId] = trip.scores[dayId] || {};
    trip.scores[dayId][uid] = any ? total : null;
    render();
    var db = getDb(); if(!db) return;
    var patch = {holeScores: {}, scores: {}};
    patch.holeScores[dayId] = {}; patch.holeScores[dayId][uid] = holes;
    patch.scores[dayId] = {}; patch.scores[dayId][uid] = any ? total : null;
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }
  function holePar(trip, dayId, h){
    var info = holeInfoFor(trip, dayId);
    return info ? info.pars[h] : 4;
  }
  function playBump(uid, delta){
    var trip = state.currentTrip; if(!trip) return;
    var h = state.play.hole, dayId = state.play.dayId;
    var cur = playHoles(trip, dayId, uid)[h];
    var par = holePar(trip, dayId, h);
    var next;
    if(typeof cur !== "number") next = delta === 0 ? par : par + delta;
    else next = cur + delta;
    if(next < 1) next = null;
    if(next !== null && next > 15) next = 15;
    writeHole(uid, h, next);
  }
  function playTeamBump(delta){
    var trip = state.currentTrip; if(!trip) return;
    var h = state.play.hole, dayId = state.play.dayId;
    var holes = ((trip.teamScores || {})[dayId] || []).slice(0, 18);
    while(holes.length < 18) holes.push(null);
    var par = holePar(trip, dayId, h);
    var cur = holes[h];
    var next = typeof cur !== "number" ? (delta === 0 ? par : par + delta) : cur + delta;
    if(next < 1) next = null;
    if(next !== null && next > 15) next = 15;
    holes[h] = next;
    trip.teamScores = trip.teamScores || {}; trip.teamScores[dayId] = holes;
    render();
    var db = getDb(); if(!db) return;
    var patch = {teamScores: {}}; patch.teamScores[dayId] = holes;
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }
  function playTeams(trip, dayId, group){
    var saved = (trip.playTeams || {})[dayId] || {};
    var out = {};
    var half = Math.ceil(group.length / 2);
    group.forEach(function(uid, i){
      out[uid] = (saved[uid] === "A" || saved[uid] === "B") ? saved[uid] : (i < half ? "A" : "B");
    });
    return out;
  }
  function togglePlayTeam(uid){
    var trip = state.currentTrip; if(!trip) return;
    var dayId = state.play.dayId;
    var teams = playTeams(trip, dayId, playGroup(trip, dayId));
    var next = teams[uid] === "A" ? "B" : "A";
    trip.playTeams = trip.playTeams || {}; trip.playTeams[dayId] = trip.playTeams[dayId] || {};
    Object.keys(teams).forEach(function(u){ trip.playTeams[dayId][u] = teams[u]; });
    trip.playTeams[dayId][uid] = next;
    render();
    var db = getDb(); if(!db) return;
    var patch = {playTeams: {}}; patch.playTeams[dayId] = trip.playTeams[dayId];
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }
  function addGameToDay(gameId){
    var trip = state.currentTrip; if(!trip) return;
    var dayId = state.play.dayId;
    var sel = (trip.selectedGames || []).slice();
    if(sel.indexOf(gameId) === -1) sel.push(gameId);
    var map = trip.gameDayMap || {};
    var days = (map[gameId] || []).slice();
    if(days.indexOf(dayId) === -1) days.push(dayId);
    trip.selectedGames = sel;
    trip.gameDayMap = Object.assign({}, map); trip.gameDayMap[gameId] = days;
    state.play.gameId = gameId;
    render();
    var db = getDb(); if(!db) return;
    var patch = {selectedGames: sel, gameDayMap: {}}; patch.gameDayMap[gameId] = days;
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }

  // ----- standings math -----
  // One row per member for a day: holes played, strokes, to-par (only when
  // the course has a real card in HOLE_DATA). A member who only typed a
  // round total on the Leaderboard tab (no hole-by-hole) counts as finished.
  function dayStandings(trip, dayId){
    var info = holeInfoFor(trip, dayId);
    var totals = (trip.scores || {})[dayId] || {};
    var rows = golfers(trip).map(function(m){
      var holes = playHoles(trip, dayId, m.uid);
      var grp = groupOf(trip, dayId, m.uid);
      var nets = netArray(trip, dayId, m.uid, grp ? grp.uids : null);
      var thru = 0, strokes = 0, net = 0, par = 0;
      holes.forEach(function(s, i){ if(typeof s === "number"){ thru++; strokes += s; net += nets[i]; if(info) par += info.pars[i]; } });
      if(thru === 0 && typeof totals[m.uid] === "number"){
        var hv = strokeHcp(trip, m.uid, grp ? grp.uids : null);
        thru = 18; strokes = totals[m.uid]; net = strokes - (hv === null || !(info && info.strokeIndex) ? 0 : Math.round(hv)); par = info ? info.par : 0;
      }
      return {uid: m.uid, name: m.name, thru: thru, strokes: strokes, net: net,
        group: grp ? groupLabel(trip, dayId, grp) : '', groupId: grp ? grp.id : null, toPar: (info && thru) ? strokes - par : null, netToPar: (info && thru) ? net - par : null};
    });
    var useNet = scoringMode() === "net";
    function key(r){ if(!r.thru) return null; return info ? (useNet ? r.netToPar : r.toPar) : (useNet ? r.net : r.strokes); }
    rows.sort(function(a, b){
      var ka = key(a), kb = key(b);
      if(ka === null && kb === null) return 0;
      if(ka === null) return 1;
      if(kb === null) return -1;
      return ka - kb || b.thru - a.thru;
    });
    assignPositions(rows, key);
    return {rows: rows, info: info};
  }
  function tripStandings(trip){
    var acc = {};
    golfers(trip).forEach(function(m){ acc[m.uid] = {uid: m.uid, name: m.name, rounds: 0, strokes: 0, net: 0, toPar: 0, netToPar: 0, thru: 0}; });
    (trip.itinerary || []).forEach(function(d){
      dayStandings(trip, d.id).rows.forEach(function(r){
        var a = acc[r.uid]; if(!a || !r.thru) return;
        a.rounds++; a.strokes += r.strokes; a.thru += r.thru;
        a.toPar += (r.toPar === null ? 0 : r.toPar);
        a.net += r.net; a.netToPar += (r.netToPar === null ? 0 : r.netToPar);
      });
    });
    var rows = Object.keys(acc).map(function(k){ return acc[k]; });
    var useNet = scoringMode() === "net";
    rows.sort(function(a, b){
      if(!a.rounds && !b.rounds) return 0;
      if(!a.rounds) return 1;
      if(!b.rounds) return -1;
      return useNet ? a.netToPar - b.netToPar : a.toPar - b.toPar;
    });
    assignPositions(rows, function(r){ return r.rounds ? (useNet ? r.netToPar : r.toPar) : null; });
    return rows;
  }
  function assignPositions(rows, keyFn){
    rows.forEach(function(r, i){
      var k = keyFn(r);
      if(k === null){ r.pos = "–"; return; }
      var first = rows.findIndex(function(o){ return keyFn(o) === k; });
      var tied = rows.filter(function(o){ return keyFn(o) === k; }).length > 1;
      r.pos = (tied ? "T" : "") + (first + 1);
    });
  }

  // ----- render: shell -----
  function renderPlay(){
    var trip = state.currentTrip;
    if(trip === undefined) return renderTripNotFound();
    if(!trip) return '<div class="shell">' + header("ON THE COURSE", "Loading…", {showBack:true, backFn:"closePlay"}) + '<div class="content"></div></div>';
    var p = state.play || (state.play = {tab:"card", mode:"hole", scope:"day", hole:null});
    var itin = trip.itinerary || [];
    if(!p.dayId || !itin.some(function(d){ return d.id === p.dayId; })) p.dayId = playDefaultDay(trip);
    if(!p.dayId){
      return '<div class="shell">' + header("ON THE COURSE", "Scorecard", {showBack:true, backFn:"closePlay"}) +
        '<div class="content"><div class="empty"><div class="empty-icon">' + ICONS.flag + '</div>' +
        '<div class="empty-title">No rounds on the itinerary yet</div>' +
        '<div class="empty-sub">Add a day with a tee time in the Itinerary tab, then come back here to keep score.</div></div></div></div>';
    }
    var day = itin.filter(function(d){ return d.id === p.dayId; })[0];
    var courseName = courseNameForDay(trip, p.dayId);
    var info = courseName ? holeInfoFor(trip, p.dayId) : null;
    if(courseName && FEATURES.holeVisual) subscribeCourse(courseName); else unsubscribeCourse();
    var group = playGroup(trip, p.dayId);
    if(p.hole === null || p.hole === undefined) p.hole = firstOpenHole(trip, p.dayId, group);

    var daySelect = itin.length > 1
      ? '<select class="play-dayselect" aria-label="Round" onchange="__gt.setPlayDay(this.value)">' +
          itin.map(function(d){ return '<option value="' + esc(d.id) + '"' + (d.id === p.dayId ? " selected" : "") + '>' + esc(d.label) + '</option>'; }).join("") +
        '</select>'
      : '<div style="width:32px;"></div>';

    var body;
    if(p.tab === "board") body = renderPlayBoard(trip, p);
    else if(p.tab === "game") body = renderPlayGame(trip, p, group, info);
    else body = p.mode === "full" ? renderPlayFullCard(trip, p, group, info) : renderPlayHole(trip, p, group, info);

    var dayGames = gamesForDay(trip, p.dayId);
    var gameLabel = dayGames.length === 1 ? dayGames[0].name : "Game";

    return '<div class="shell play">' +
      header((day ? day.label.toUpperCase() : "ON THE COURSE") + " · " + trip.name, courseName || "Scorecard", {showBack:true, backFn:"closePlay", right: daySelect}) +
      (p.tab === "card" ? renderStandingPill(trip, p) : "") +
      '<div class="content play-content">' + (state.dbError ? renderDbErrorBanner() : "") + body + feedbackFooter() + '</div>' +
      '<nav class="playbar">' +
        playTabBtn("card", "Scorecard", ICONS.flag, p.tab) +
        playTabBtn("board", "Leaderboard", ICONS.trophy, p.tab) +
        playTabBtn("game", gameLabel, ICONS.dice, p.tab) +
      '</nav></div>';
  }
  function playTabBtn(id, label, icon, cur){
    return '<button class="playtab' + (cur === id ? " active" : "") + '" onclick="__gt.setPlayTab(\'' + id + '\')">' +
      '<span class="playtab-ic">' + icon + '</span><span>' + esc(label) + '</span></button>';
  }
  // The one-tap "where do I stand" strip at the top of the scorecard.
  function renderStandingPill(trip, p){
    var st = dayStandings(trip, p.dayId);
    var me = myUid();
    var mine = me ? st.rows.filter(function(r){ return r.uid === me; })[0] : null;
    var leader = st.rows[0] && st.rows[0].thru ? st.rows[0] : null;
    var txt;
    if(mine && mine.thru){
      txt = '<b>You: ' + esc(mine.pos) + '</b> · ' + (st.info ? esc(fmtToPar(mine.toPar)) + ' gross / ' + esc(fmtToPar(mine.netToPar)) + ' net ' : esc(mine.strokes) + ' / ' + esc(mine.net) + ' net ') + 'thru ' + (mine.thru === 18 ? "F" : mine.thru);
      if(leader && leader.uid !== me) txt += ' <span class="pill-dim">· Leader ' + esc(firstName(leader.name)) + ' ' + esc(st.info ? fmtToPar(leader.toPar) : leader.strokes) + '</span>';
    } else if(leader){
      txt = '<b>Leader: ' + esc(firstName(leader.name)) + '</b> ' + esc(st.info ? fmtToPar(leader.toPar) : leader.strokes + " strokes") + ' thru ' + (leader.thru === 18 ? "F" : leader.thru);
    } else {
      txt = '<b>Leaderboard</b> <span class="pill-dim">· no scores yet</span>';
    }
    return '<button class="standpill" onclick="__gt.setPlayTab(\'board\')">' + ICONS.trophy + '<span class="standpill-t">' + txt + '</span><span class="standpill-go">View ›</span></button>';
  }

  // ----- render: one hole at a time -----
  function renderPlayHole(trip, p, group, info){
    var h = p.hole, dayId = p.dayId;
    var par = info ? info.pars[h] : null;
    var meta = info
      ? 'Par ' + par + (info.yards ? ' · ' + info.yards[h] + ' yds' : '') + (info.strokeIndex ? ' · Hcp ' + info.strokeIndex[h] : '')
      : 'No card on file — strokes only';

    var me = myUid();
    var stripUid = (me && group.indexOf(me) !== -1) ? me : group[0];
    var myHoles = playHoles(trip, dayId, stripUid);
    var strip = '<div class="holestrip">' + Array.apply(null, Array(18)).map(function(_, i){
      var s = myHoles[i];
      var cls = "hs" + (i === h ? " cur" : "") + (typeof s === "number" ? " done " + scoreClass(s, info ? info.pars[i] : null) : "");
      var myStr = info && info.strokeIndex ? strokesOnHole(strokeHcp(trip, stripUid, group), info.strokeIndex[i]) : 0;
      return '<button class="' + cls + '" onclick="__gt.goHole(' + i + ')" aria-label="Hole ' + (i + 1) + '">' + (i + 1) + strokeDots(myStr) + '</button>';
    }).join("") + '</div>';

    var rows = group.map(function(uid){
      var m = memberByUid(trip, uid); if(!m) return "";
      var holes = playHoles(trip, dayId, uid);
      var s = holes[h];
      var thru = 0, strokes = 0, parSum = 0;
      holes.forEach(function(x, i){ if(typeof x === "number"){ thru++; strokes += x; if(info) parSum += info.pars[i]; } });
      var nets = netArray(trip, dayId, uid, group), netSum = 0;
      nets.forEach(function(x){ if(typeof x === "number") netSum += x; });
      var sub = thru ? ((info ? 'Gross ' + fmtToPar(strokes - parSum) + ' · Net ' + fmtToPar(netSum - parSum) : strokes + ' gross · ' + netSum + ' net') + ' · thru ' + thru) : 'No scores yet';
      var rawHcp = getHcp(trip, uid);
      var hcp = strokeHcp(trip, uid, group);
      if(rawHcp !== null) sub = 'HCP ' + fmtHcp(rawHcp) + (playOffLow(trip) ? ' · gets ' + hcp : '') + ' · ' + sub;
      var dots = strokeDots(info && info.strokeIndex ? strokesOnHole(hcp, info.strokeIndex[h]) : 0);
      var hasS = typeof s === "number";
      var holeStrokes = info && info.strokeIndex ? strokesOnHole(hcp, info.strokeIndex[h]) : 0;
      var netLbl = hasS ? 'Net ' + (s - holeStrokes) : (holeStrokes ? (holeStrokes > 0 ? '−' + holeStrokes + ' stroke' + (holeStrokes > 1 ? 's' : '') : '+1 stroke') : 'Net –');
      return '<div class="prow' + (uid === me ? " me" : "") + '">' +
        '<div class="avatar" style="width:36px;height:36px;">' + esc(initials(m.name)) + '</div>' +
        '<div class="prow-name"><div class="prow-n">' + esc(m.name) + (uid === me ? ' <span class="youtag">You</span>' : '') + dots + '</div><div class="prow-sub">' + esc(sub) + '</div>' +
          (function(){
            var pv = puttArr(trip, dayId, uid)[h], pt = puttTotals(trip, dayId, uid);
            var tot = '';
            var val = '<b class="putt-v' + (pv !== null && pv >= 3 ? ' three' : '') + '">' + (pv === null ? '–' : pv) + '</b>';
            return canScore(trip, dayId, uid)
              ? '<div class="putts"><span class="putt-l">Putts</span><button type="button" class="putt-b" onclick="__gt.setPutts(\'' + uid + '\',-1)" aria-label="One fewer putt for ' + esc(m.name) + '">−</button>' + val +
                '<button type="button" class="putt-b" onclick="__gt.setPutts(\'' + uid + '\',1)" aria-label="One more putt for ' + esc(m.name) + '">+</button>' + tot + '</div>'
              : (pv !== null || pt.holes ? '<div class="putts"><span class="putt-l">Putts</span>' + val + tot + '</div>' : '');
          })() +
        '</div>' +
        (canScore(trip, dayId, uid)
          ? '<button class="sbtn" onclick="__gt.playBump(\'' + uid + '\',-1)" aria-label="One fewer stroke for ' + esc(m.name) + '">−</button>' +
            '<div class="scol"><div class="scol-l">Gross</div><button class="sval ' + (hasS ? scoreClass(s, par) : "sval-empty") + '" onclick="__gt.playBump(\'' + uid + '\',0)" aria-label="Gross score for ' + esc(m.name) + '">' + (hasS ? s : (par || "–")) + dots + '</button>' +
            '<div class="snet' + (hasS ? ' ' + scoreClass(s - holeStrokes, par) : '') + '">' + netLbl + '</div></div>' +
            '<button class="sbtn" onclick="__gt.playBump(\'' + uid + '\',1)" aria-label="One more stroke for ' + esc(m.name) + '">+</button>'
          : '<div class="scol"><div class="scol-l">Gross</div><div class="sval ' + (hasS ? scoreClass(s, par) : "sval-empty") + '" style="cursor:default;">' + (hasS ? s : "–") + '</div>' +
            '<div class="snet' + (hasS ? ' ' + scoreClass(s - holeStrokes, par) : '') + '">' + netLbl + '</div></div>') +
        '</div>';
    }).join("");

    var hasScramble = gamesForDay(trip, dayId).some(function(g){ return g.id === "scramble"; });
    if(hasScramble){
      var t = ((trip.teamScores || {})[dayId] || [])[h];
      var hasT = typeof t === "number";
      rows += '<div class="prow team">' +
        '<div class="avatar" style="width:36px;height:36px;background:var(--bg-inverse);color:var(--text-inverse);">TM</div>' +
        '<div class="prow-name"><div class="prow-n">Scramble team ball</div><div class="prow-sub">One shared score for the group</div></div>' +
        '<button class="sbtn" onclick="__gt.playTeamBump(-1)" aria-label="One fewer team stroke">−</button>' +
        '<button class="sval ' + (hasT ? scoreClass(t, par) : "sval-empty") + '" onclick="__gt.playTeamBump(0)">' + (hasT ? t : (par || "–")) + '</button>' +
        '<button class="sbtn" onclick="__gt.playTeamBump(1)" aria-label="One more team stroke">+</button>' +
        '</div>';
    }

    var notes = ((trip.caddieNotes || {})[dayId] || {})[String(h + 1)] || [];
    var notesHtml = notes.length ? '<div class="card play-notes"><div class="section-label" style="margin-bottom:4px;">Caddie notes · hole ' + (h + 1) + '</div>' +
      notes.map(function(n){ return '<div class="play-note">“' + esc(n.text) + '” <span>— ' + esc(firstName(n.name)) + '</span></div>'; }).join("") + '</div>' : "";

    var groupEditor = p.editingGroup ? renderGroupEditor(trip, group) : "";
    var missing = group.filter(function(u){ return getHcp(trip, u) === null; }).length;
    var hcpBanner = !info || !info.strokeIndex
      ? (info ? '<div class="play-hint">This course’s card has no handicap ratings on file, so no stroke dots.</div>' : '')
      : (missing && !p.editingGroup ? '<button class="banner" style="border:none;text-align:left;width:100%;" onclick="__gt.toggleEditGroup()">' + missing + ' player' + (missing === 1 ? '' : 's') + ' on this card ha' + (missing === 1 ? 's' : 've') + ' no handicap yet — tap to add it and the stroke dots appear automatically.</button>' : '');

    var gsH = groupsLocked(trip, dayId) ? dayGroups(trip, dayId) : [];
    var curG = gsH.filter(function(g){ return g.uids.join() === group.join(); })[0];
    var myG = myDayGroup(trip, dayId);
    var viewOnly = !group.every(function(u){ return canScore(trip, dayId, u); });
    var groupPicker = myG
      ? '<div class="section-label" style="text-align:center;">' + esc(groupLabel(trip, dayId, myG)) + ' · your card</div>'
      : gsH.length > 1
      ? '<select class="field grp-select" onchange="__gt.setPlayViewGroup(this.value)">' + gsH.map(function(g){
          return '<option value="' + esc(g.id) + '"' + (curG && curG.id === g.id ? ' selected' : '') + '>Card: ' + esc(groupLabel(trip, dayId, g)) + ' (' + g.uids.map(function(u){ return firstName((memberByUid(trip, u) || {}).name); }).join(", ") + ')</option>';
        }).join("") + (curG ? '' : '<option selected>Card: this phone’s picks</option>') + '</select>'
      : (gsH.length === 1 && curG ? '<div class="section-label" style="text-align:center;">' + esc(groupLabel(trip, dayId, curG)) + '</div>' : '');
    if(viewOnly) groupPicker += '<div class="banner">View only: you’re not in a group for this round, so you can follow along but not enter scores.</div>';
    return '<div class="col" style="gap:12px;">' + groupPicker +
      '<div class="holehero">' +
        '<button class="holenav" onclick="__gt.goHole(' + (h - 1) + ')"' + (h === 0 ? " disabled" : "") + ' aria-label="Previous hole">‹</button>' +
        '<div class="holehero-c"><div class="holehero-l">HOLE</div><div class="holehero-n">' + (h + 1) + '</div><div class="holehero-m">' + esc(meta) + '</div>' + (info ? (info.source === "opengolfapi" && h === 0 ? '<div class="cc-attr" style="color:var(--text-inverse-dim);">' + esc(CC_ATTR) + '</div>' : '') : '<button type="button" class="cc-addcard" onclick="__gt.openCardPick(\'' + dayId + '\')">Add scorecard</button>') + '</div>' +
        '<button class="holenav" onclick="__gt.goHole(' + (h + 1) + ')"' + (h === 17 ? " disabled" : "") + ' aria-label="Next hole">›</button>' +
      '</div>' +
      (FEATURES.holeVisual ? renderHoleVisual(trip, p, courseNameForDay(trip, dayId), info) : '') +
      strip +
      hcpBanner +
      '<div class="card" style="padding:4px 12px;">' + rows + '</div>' +
      '<div class="play-hint">Tap the number to log par · − / + to adjust · − below 1 clears it</div>' +
      notesHtml +
      (h < 17
        ? '<button class="btn btn-primary btn-block btn-big" onclick="__gt.goHole(' + (h + 1) + ')">Next hole · ' + (h + 2) + ' ›</button>'
        : '<button class="btn btn-primary btn-block btn-big" onclick="__gt.setPlayTab(\'board\')">Finish round · See leaderboard</button>') +
      '<div class="play-actions">' +
        '<button class="play-action" onclick="__gt.setPlayMode(\'full\')">' + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 9.5h17M3.5 14.5h17M9 4.5v15M15 4.5v15" stroke="currentColor" stroke-width="1.5"/></svg>' + '<span>View full card</span></button>' +
        '<button class="play-action' + (p.editingGroup ? ' on' : '') + '" onclick="__gt.toggleEditGroup()">' + ICONS.users + '<span>' + (p.editingGroup ? "Done" : "Groups & handicaps") + '</span></button>' +
      '</div>' +
      groupEditor +
      '</div>';
  }
  function groupsPendingNote(trip, dayId){
    var gs = dayGroups(trip, dayId);
    if(!gs.some(function(g){ return g.uids.length; })) return "";
    var left = ungroupedGolfers(trip, dayId);
    if(!left.length) return "";
    return '<div class="banner" style="font-size:12.5px;line-height:1.45;">Groups start once everyone playing is in one. Still to place: <b>' + esc(left.map(function(m){ return firstName(m.name); }).join(", ")) + '</b>. Until then, every card shows all players and anyone can score.</div>';
  }
  function renderGroupEditor(trip, group){
    var hcpRows = group.map(function(u){
      var m = memberByUid(trip, u); if(!m) return "";
      return '<div class="row" style="gap:10px;padding:3px 0;"><div style="flex:1;font:600 13.5px Inter;">' + esc(m.name) + ' ' + hcpBadge(trip, u) + '</div>' +
        hcpInput(trip, u, "width:76px;flex:0 0 76px;text-align:center;padding:9px 4px;font-size:15px;") + '</div>' + hcpKindControls(trip, u);
    }).join("");
    return '<div class="card col" style="gap:6px;">' +
      '<div class="section-label">Handicaps for this card</div>' +
      '<div style="font:500 12px Inter;color:var(--text-secondary);">Course handicap (use + for plus handicaps). Dots show on every hole a player gets a stroke.</div>' +
      hcpRows + strokeModeToggle(trip) +
      '</div>' +
      '<div class="card col" style="gap:6px;"><div class="section-label">Groups for this round</div>' + groupsPendingNote(trip, state.play.dayId) + renderGroupsEditor(trip, state.play.dayId) + '</div>' +
      (groupsLocked(trip, state.play.dayId) ? '' : '<div class="card col" style="gap:6px;">' +
      '<div class="section-label">Or just pick who’s on this card</div>' +
      '<div style="font:500 12px Inter;color:var(--text-secondary);">Only on this phone. Set up groups above so the leaderboard knows who played together.</div>' +
      golfers(trip).map(function(m){
        var on = group.indexOf(m.uid) !== -1;
        return '<button class="grpchip' + (on ? " on" : "") + '" onclick="__gt.toggleGroupMember(\'' + m.uid + '\')">' +
          '<span class="item-check' + (on ? " done" : "") + '">' + (on ? ICONS.check : "") + '</span><span style="flex:1;">' + esc(m.name) + '</span>' +
          '<span class="hcp-tag">HCP ' + esc(fmtHcp(getHcp(trip, m.uid))) + '</span></button>';
      }).join("") +
      '</div>');
  }

  // ----- render: whole 18 as a grid -----
  function renderPlayFullCard(trip, p, group, info){
    var dayId = p.dayId;
    var players = group.map(function(u){ return memberByUid(trip, u); }).filter(Boolean);
    var holesBy = {};
    players.forEach(function(m){ holesBy[m.uid] = playHoles(trip, dayId, m.uid); });
    function sumRange(arr, a, b){ var s = 0, any = false; for(var i = a; i < b; i++){ if(typeof arr[i] === "number"){ s += arr[i]; any = true; } } return any ? s : "–"; }
    function parRange(a, b){ if(!info) return "–"; var s = 0; for(var i = a; i < b; i++) s += info.pars[i]; return s; }
    var head = '<tr><th>Hole</th><th>Par</th>' + players.map(function(m){ var hv = getHcp(trip, m.uid); return '<th>' + esc(initials(m.name)) + (hv !== null ? '<div class="fc-hcp">' + esc(fmtHcp(hv)) + '</div>' : '') + '</th>'; }).join("") + '</tr>';
    function holeRow(i){
      return '<tr class="fc-row' + (i === p.hole ? " cur" : "") + '" onclick="__gt.goHole(' + i + ')"><td>' + (i + 1) + '</td><td class="fc-par">' + (info ? info.pars[i] : "–") + '</td>' +
        players.map(function(m){ var s = holesBy[m.uid][i]; var st = info && info.strokeIndex ? strokesOnHole(strokeHcp(trip, m.uid, group), info.strokeIndex[i]) : 0; return '<td><span class="fc-s ' + scoreClass(s, info ? info.pars[i] : null) + '">' + (typeof s === "number" ? s : "&nbsp;") + strokeDots(st) + '</span>' + (typeof s === "number" && st ? '<div class="fc-net">net ' + (s - st) + '</div>' : '') + '</td>'; }).join("") + '</tr>';
    }
    var netsBy = {};
    players.forEach(function(m){ netsBy[m.uid] = netArray(trip, dayId, m.uid, group); });
    function subRow(label, a, b){
      return '<tr class="fc-sub"><td>' + label + '</td><td>' + parRange(a, b) + '</td>' + players.map(function(m){
        var g = sumRange(holesBy[m.uid], a, b), n = sumRange(netsBy[m.uid], a, b);
        return '<td>' + g + (g !== "–" && n !== g ? '<div class="fc-net">net ' + n + '</div>' : '') + '</td>'; }).join("") + '</tr>';
    }
    var rows = "";
    for(var i = 0; i < 9; i++) rows += holeRow(i);
    rows += subRow("OUT", 0, 9);
    for(var j = 9; j < 18; j++) rows += holeRow(j);
    rows += subRow("IN", 9, 18) + subRow("TOT", 0, 18);
    return '<div class="col" style="gap:10px;">' +
      '<div class="between"><div class="section-label">Full card · tap a hole to edit</div><button class="btn-ghost" onclick="__gt.setPlayMode(\'hole\')">‹ Back to hole ' + (p.hole + 1) + '</button></div>' +
      '<div class="card" style="padding:6px;overflow-x:auto;"><table class="fullcard">' + head + rows + '</table></div>' +
      '<div class="fc-legend">Big number = gross · “net” = after strokes · <span class="fc-s pc-birdie">3</span> birdie <span class="fc-s pc-par">4</span> par <span class="fc-s pc-bogey">5</span> bogey <span class="fc-s pc-dbl">6</span> double+</div>' +
      '</div>';
  }

  // ----- hole-by-hole leaderboard grid -----
  // Every player's score on every hole (like a TV leaderboard), with the
  // usual marks: circle = birdie, double circle = eagle or better, plain =
  // par, square = bogey, double square = double bogey or worse. Rows follow
  // the standings order passed in; the name column stays put while the
  // holes scroll sideways on a phone.
  function holeMark(s, par){
    if(typeof s !== "number") return '<span class="hg-s hg-none">·</span>';
    if(!par) return '<span class="hg-s">' + s + '</span>';
    var d = s - par;
    var cls = d <= -2 ? "hg-eagle" : d === -1 ? "hg-birdie" : d === 0 ? "hg-par" : d === 1 ? "hg-bogey" : "hg-dbl";
    return '<span class="hg-s ' + cls + '">' + s + '</span>';
  }
  function renderHoleGrid(trip, dayId, rows, info){
    var players = rows.filter(function(r){ return r.thru > 0 && playHoles(trip, dayId, r.uid).some(function(x){ return typeof x === "number"; }); });
    if(!players.length) return "";
    var sum = function(h, a, b){ var t = 0, any = false; for(var i = a; i < b; i++) if(typeof h[i] === "number"){ t += h[i]; any = true; } return any ? t : ""; };
    var parSum = function(a, b){ if(!info) return ""; var t = 0; for(var i = a; i < b; i++) t += info.pars[i]; return t; };
    var hdr = '<tr class="hg-head"><th class="hg-name">Hole</th>';
    var parRow = info ? '<tr class="hg-par-row"><th class="hg-name">Par</th>' : '';
    for(var i = 0; i < 18; i++){
      hdr += '<th>' + (i + 1) + '</th>';
      if(info) parRow += '<td>' + info.pars[i] + '</td>';
      if(i === 8){ hdr += '<th class="hg-sub">Out</th>'; if(info) parRow += '<td class="hg-sub">' + parSum(0, 9) + '</td>'; }
    }
    var anyPutts = players.some(function(r){ return puttTotals(trip, dayId, r.uid).holes; });
    hdr += '<th class="hg-sub">In</th><th class="hg-sub">Tot</th>' + (info ? '<th class="hg-sub">+/−</th>' : '') + (anyPutts ? '<th class="hg-sub">Putts</th>' : '') + '</tr>';
    if(info) parRow += '<td class="hg-sub">' + parSum(9, 18) + '</td><td class="hg-sub">' + info.par + '</td><td class="hg-sub"></td>' + (anyPutts ? '<td class="hg-sub"></td>' : '') + '</tr>';
    var me = myUid();
    var body = players.map(function(r){
      var h = playHoles(trip, dayId, r.uid);
      var tr = '<tr' + (r.uid === me ? ' class="hg-me"' : '') + '><th class="hg-name">' + esc(shortPlayerName(r.name)) + '</th>';
      for(var i = 0; i < 18; i++){
        tr += '<td>' + holeMark(h[i], info ? info.pars[i] : null) + '</td>';
        if(i === 8) tr += '<td class="hg-sub">' + sum(h, 0, 9) + '</td>';
      }
      var tp = info && r.toPar !== null ? r.toPar : null;
      tr += '<td class="hg-sub">' + sum(h, 9, 18) + '</td><td class="hg-sub hg-tot">' + sum(h, 0, 18) + '</td>' +
        (info ? '<td class="hg-sub' + (tp !== null && tp < 0 ? ' hg-under' : '') + '">' + (tp === null ? '' : fmtToPar(tp)) + (r.thru < 18 ? '<div class="hg-thru">thru ' + r.thru + '</div>' : '') + '</td>' : '') +
        (anyPutts ? (function(){ var pt = puttTotals(trip, dayId, r.uid); return '<td class="hg-sub">' + (pt.holes ? pt.total + (pt.holes < 18 ? '<div class="hg-thru">' + pt.holes + ' holes</div>' : '') : '') + '</td>'; })() : '') + '</tr>';
      return tr;
    }).join("");
    var legend = info ? '<div class="hg-legend"><span><span class="hg-s hg-eagle">3</span> Eagle</span><span><span class="hg-s hg-birdie">3</span> Birdie</span><span><span class="hg-s hg-par">4</span> Par</span><span><span class="hg-s hg-bogey">5</span> Bogey</span><span><span class="hg-s hg-dbl">6</span> Double+</span></div>' : '';
    return '<div class="col" style="gap:6px;"><div class="section-label">Hole by hole</div>' +
      '<div class="card hg-wrap"><table class="hg">' + hdr + parRow + body + '</table></div>' + legend + '</div>';
  }

  // ----- render: leaderboard -----
  function lbCols(g, n, gUnder, nUnder){
    var net = scoringMode() === "net";
    return '<div class="lb-col lb-score' + (!net ? " sel" : "") + (gUnder ? " under" : "") + '">' + esc(g) + '</div>' +
      '<div class="lb-col lb-score' + (net ? " sel" : "") + (nUnder ? " under" : "") + '">' + esc(n) + '</div>';
  }
  function renderPlayBoard(trip, p){
    var me = myUid();
    var seg = '<div class="miniseg"><button class="' + (p.scope !== "trip" ? "on" : "") + '" onclick="__gt.setPlayScope(\'day\')">Today’s round</button><button class="' + (p.scope === "trip" ? "on" : "") + '" onclick="__gt.setPlayScope(\'trip\')">Whole trip</button></div>';
    var list;
    if(p.scope === "trip"){
      var tr = tripStandings(trip);
      list = tr.map(function(r){
        return '<div class="lbrow' + (r.uid === me ? " me" : "") + '"><div class="lb-pos">' + esc(r.pos) + '</div>' +
          '<div class="lb-name">' + esc(r.name) + '<div class="lb-sub">' + (r.rounds ? r.rounds + ' round' + (r.rounds === 1 ? '' : 's') + ' · ' + r.strokes + ' gross · ' + r.net + ' net' : 'No rounds yet') + '</div></div>' +
          lbCols(r.rounds ? fmtToPar(r.toPar) : "–", r.rounds ? fmtToPar(r.netToPar) : "–", r.rounds && r.toPar < 0, r.rounds && r.netToPar < 0) + '</div>';
      }).join("");
    } else {
      var st = dayStandings(trip, p.dayId);
      var gsB = dayGroups(trip, p.dayId);
      if(gsB.length){
        seg += '<div class="miniseg"><button class="' + (!p.boardGroup ? "on" : "") + '" onclick="__gt.setBoardGroup(\'\')">Everyone</button>' + gsB.map(function(g){
          return '<button class="' + (p.boardGroup === g.id ? "on" : "") + '" onclick="__gt.setBoardGroup(\'' + g.id + '\')">' + esc(groupLabel(trip, p.dayId, g)) + '</button>';
        }).join("") + '</div>';
      }
      var rowsB = p.boardGroup ? st.rows.filter(function(r){ return r.groupId === p.boardGroup; }) : st.rows;
      list = rowsB.map(function(r){
        var g = !r.thru ? "–" : (st.info ? fmtToPar(r.toPar) : String(r.strokes));
        var n = !r.thru ? "–" : (st.info ? fmtToPar(r.netToPar) : String(r.net));
        return '<div class="lbrow' + (r.uid === me ? " me" : "") + '"><div class="lb-pos">' + esc(r.pos) + '</div>' +
          '<div class="lb-name">' + esc(r.name) + (r.group ? ' <span class="grptag">' + esc(r.group) + '</span>' : '') + '<div class="lb-sub">' + (r.thru ? (r.thru === 18 ? 'Finished' : 'Thru ' + r.thru) + ' · ' + r.strokes + ' gross · ' + r.net + ' net' + (getHcp(trip, r.uid) === null ? ' (no HCP)' : (hcpKind(trip, r.uid) === "estimate" ? ' (est. HCP)' : '')) + (function(){ var pt = puttTotals(trip, p.dayId, r.uid); return pt.holes ? ' · ' + pt.total + ' putts' : ''; })() : 'Not started') + '</div></div>' +
          lbCols(g, n, r.thru && st.info && r.toPar < 0, r.thru && st.info && r.netToPar < 0) + '</div>';
      }).join("");
      if(!st.info) list += '<div class="play-hint" style="text-align:left;">No official card for this course, so standings are by total strokes.</div>';
    }
    var colHead = '<div class="lbrow lbhead"><div class="lb-pos"></div><div class="lb-name">Ranked by ' + (scoringMode() === "net" ? "net" : "gross") + '</div><div class="lb-col' + (scoringMode() === "gross" ? " sel" : "") + '">Gross</div><div class="lb-col' + (scoringMode() === "net" ? " sel" : "") + '">Net</div></div>';
    var grid = p.scope === "trip" ? "" : ghinPostCard(trip, p.dayId) + renderHoleGrid(trip, p.dayId, rowsB, st.info);
    return '<div class="col" style="gap:12px;">' + seg + scoringToggle() +
      '<div class="card" style="padding:2px 12px;">' + colHead + list + '</div>' + grid +
      '<button class="btn btn-primary btn-block btn-big" onclick="__gt.setPlayTab(\'card\')">‹ Back to scorecard · hole ' + (p.hole + 1) + '</button>' +
      '</div>';
  }

  // ----- render: the day's game -----
  function renderPlayGame(trip, p, group, info){
    var dayGames = gamesForDay(trip, p.dayId);
    if(dayGames.length === 0){
      return '<div class="col" style="gap:12px;">' +
        '<div class="empty" style="padding:18px 4px;"><div class="empty-icon">' + ICONS.dice + '</div>' +
        '<div class="empty-title">No game set for this round</div>' +
        '<div class="empty-sub">Pick one and it’ll keep score automatically from the card.</div></div>' +
        '<div class="col" style="gap:8px;">' + AUTO_GAMES.map(function(id){
          var g = GOLF_GAMES.filter(function(x){ return x.id === id; })[0];
          return '<button class="card tpl-card" onclick="__gt.addGameToDay(\'' + id + '\')"><div class="tpl-head"><div class="tpl-name">' + esc(g.name) + '</div><span class="tag">' + esc(g.tag) + '</span></div></button>';
        }).join("") + '</div></div>';
    }
    var gid = p.gameId && dayGames.some(function(g){ return g.id === p.gameId; }) ? p.gameId : dayGames[0].id;
    var game = dayGames.filter(function(g){ return g.id === gid; })[0];
    var chips = dayGames.length > 1 ? '<div class="miniseg">' + dayGames.map(function(g){
      return '<button class="' + (g.id === gid ? "on" : "") + '" onclick="__gt.setPlayGame(\'' + g.id + '\')">' + esc(g.name) + '</button>';
    }).join("") + '</div>' : "";
    var players = group.map(function(u){ return memberByUid(trip, u); }).filter(Boolean);
    var panel;
    if(gid === "skins") panel = gameSkins(trip, p, players, info);
    else if(gid === "nassau") panel = gameNassau(trip, p, players, info);
    else if(gid === "stableford") panel = gameStableford(trip, p, players, info);
    else if(gid === "matchplay" || gid === "bestball") panel = gameMatch(trip, p, players, info, gid);
    else if(gid === "vegas") panel = gameVegas(trip, p, players, info);
    else if(gid === "scramble") panel = gameScramble(trip, p, info);
    else panel = gameManual(trip, p, game);
    var showToggle = ["skins","nassau","stableford","matchplay","bestball","vegas"].indexOf(gid) !== -1;
    return '<div class="col" style="gap:12px;">' + renderDayMoney(trip, p, players, info) + chips + (showToggle ? scoringToggle() : "") +
      '<div class="card col" style="gap:4px;"><div class="tpl-head"><div class="tpl-name" style="font-size:16px;">' + esc(game.name) + '</div><span class="tag">' + esc(game.tag) + '</span></div>' +
      '<div style="font:500 11.5px Inter;color:var(--text-tertiary);">' + (gid === "scramble" ? "Your group’s team ball" : "Scored among your group: " + esc(players.map(function(m){ return firstName(m.name); }).join(", "))) + '</div></div>' +
      renderBetCard(trip, p, gid, players, info) +
      panel +
      '<details class="card"><summary style="font:700 12.5px Inter;cursor:pointer;">How ' + esc(game.name) + ' works</summary><div style="font:500 12.5px/1.5 Inter;color:var(--text-secondary);margin-top:6px;">' + esc(game.rules) + '</div></details>' +
      '<button class="btn-danger-ghost" style="align-self:center;" onclick="__gt.removeGameFromDay(\'' + gid + '\',\'' + p.dayId + '\')">Remove ' + esc(game.name) + ' from this round</button>' +
      '</div>';
  }

  // ---------- side bets: stakes + live money ----------
  // trip.gameStakes[dayId][gameId] = dollars (nested merge, one key per write).
  // Money is computed live from the scorecard, among the players in the
  // card's group, using the same Gross/Net setting as the game standings.
  // Everything is "if it ended now" until the holes are finished.
  var BET_UNITS = {nassau: "per bet (front, back & overall)", skins: "per skin", stableford: "per point",
    matchplay: "per match", bestball: "per match", vegas: "per point (usually $0.05 or $0.10)"};
  function gameStake(trip, dayId, gameId){
    var v = ((trip.gameStakes || {})[dayId] || {})[gameId];
    return typeof v === "number" && v > 0 ? v : 0;
  }
  function setGameStake(gameId, raw){ setGameStakeFor(state.play.dayId, gameId, raw); }
  function setGameStakeFor(dayId, gameId, raw){
    var trip = state.currentTrip; if(!trip || !dayId) return;
    var n = parseFloat(String(raw || "").replace(/[^0-9.]/g, ""));
    var val = isNaN(n) || n <= 0 ? null : Math.round(Math.min(n, 10000) * 100) / 100;
    trip.gameStakes = trip.gameStakes || {}; trip.gameStakes[dayId] = trip.gameStakes[dayId] || {};
    trip.gameStakes[dayId][gameId] = val;
    render();
    var db = getDb(); if(!db) return;
    var patch = {gameStakes: {}}; patch.gameStakes[dayId] = {}; patch.gameStakes[dayId][gameId] = val;
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }
  function fmtMoney(n){
    var r = Math.round(n * 100) / 100;
    var s = Math.abs(r) % 1 ? Math.abs(r).toFixed(2) : String(Math.abs(r));
    return (r > 0 ? "+$" : r < 0 ? "−$" : "$") + s;
  }
  // Returns {net: {uid: dollars}, lines: [text], final: bool} or null.
  function gameMoney(trip, dayId, gid, players, info){
    var stake = gameStake(trip, dayId, gid);
    if(!stake || players.length < 2) return null;
    var net = {}; players.forEach(function(m){ net[m.uid] = 0; });
    var uids = players.map(function(m){ return m.uid; });
    var n = players.length, lines = [], final = false;
    var H = function(uid){ return gameHoles(trip, dayId, uid); };
    function winAll(uid, amt){ uids.forEach(function(u){ net[u] += (u === uid ? amt * (n - 1) : -amt); }); }
    if(gid === "nassau"){
      var segs = [["Front 9", 0, 9], ["Back 9", 9, 18], ["Overall", 0, 18]], done = 0;
      segs.forEach(function(sg){
        var holes = holesAllPlayed(trip, dayId, players, sg[1], sg[2]);
        if(!holes.length){ lines.push(sg[0] + ": not started"); return; }
        var tot = players.map(function(m){ var h = H(m.uid); return {m: m, s: holes.reduce(function(a, i){ return a + h[i]; }, 0)}; })
          .sort(function(a, b){ return a.s - b.s; });
        var complete = holes.length === sg[2] - sg[1]; if(complete) done++;
        if(tot[0].s === tot[1].s){ lines.push(sg[0] + ": tied" + (complete ? " — push" : " thru " + holes.length)); return; }
        winAll(tot[0].m.uid, stake);
        lines.push(sg[0] + ": " + firstName(tot[0].m.name) + (complete ? " wins $" + stake * (n - 1) : " leads thru " + holes.length));
      });
      final = done === 3;
    } else if(gid === "skins"){
      var done2 = holesAllPlayed(trip, dayId, players, 0, 18), carry = 0, won = {};
      uids.forEach(function(u){ won[u] = 0; });
      done2.forEach(function(i){
        var sc = uids.map(function(u){ return {u: u, s: H(u)[i]}; });
        var low = Math.min.apply(null, sc.map(function(x){ return x.s; }));
        var w = sc.filter(function(x){ return x.s === low; });
        if(w.length === 1){ won[w[0].u] += 1 + carry; carry = 0; } else carry++;
      });
      uids.forEach(function(u){ if(won[u]) winAll(u, stake * won[u]); });
      uids.forEach(function(u){ if(won[u]) lines.push(firstName(memberByUid(trip, u).name) + ": " + won[u] + " skin" + (won[u] === 1 ? "" : "s")); });
      if(carry) lines.push(carry + " skin" + (carry === 1 ? "" : "s") + " carrying ($" + stake * carry + " from each player riding)");
      final = done2.length === 18;
    } else if(gid === "stableford"){
      if(!info) return null;
      var holes3 = holesAllPlayed(trip, dayId, players, 0, 18), pts = {};
      uids.forEach(function(u){ var h = H(u); pts[u] = holes3.reduce(function(a, i){ return a + stablefordPts(h[i], info.pars[i]); }, 0); });
      uids.forEach(function(a){ uids.forEach(function(b){ if(a !== b) net[a] += (pts[a] - pts[b]) * stake; }); });
      lines.push("Each pair settles the point difference × $" + stake);
      final = holes3.length === 18;
    } else if(gid === "matchplay" || gid === "bestball" || gid === "vegas"){
      var teams = playTeams(trip, dayId, uids);
      var A = uids.filter(function(u){ return teams[u] === "A"; }), B = uids.filter(function(u){ return teams[u] === "B"; });
      if(!A.length || !B.length || (gid === "vegas" && (A.length !== 2 || B.length !== 2))) return null;
      var diff = 0, played = 0;
      for(var i = 0; i < 18; i++){
        var aS = A.map(function(u){ return H(u)[i]; }), bS = B.map(function(u){ return H(u)[i]; });
        if(aS.concat(bS).some(function(s){ return typeof s !== "number"; })) continue;
        played++;
        if(gid === "vegas"){
          var fA = A.some(function(u){ return threePutted(trip, dayId, u, i); }), fB = B.some(function(u){ return threePutted(trip, dayId, u, i); });
          diff += brownieNum(bS, fB) - brownieNum(aS, fA);
        } else {
          var a = Math.min.apply(null, aS), b = Math.min.apply(null, bS);
          if(a < b) diff++; else if(b < a) diff--;
        }
      }
      var per = gid === "vegas" ? Math.abs(diff) * stake : (diff ? stake : 0);
      if(diff){
        var winners = diff > 0 ? A : B, losers = diff > 0 ? B : A;
        winners.forEach(function(u){ net[u] += per; }); losers.forEach(function(u){ net[u] -= per; });
      }
      lines.push(gid === "vegas" ? (diff ? sideName(trip, diff > 0 ? A : B) + " up " + Math.abs(diff) + " pts × $" + stake + " each" : "Even")
        : (diff ? sideName(trip, diff > 0 ? A : B) + " " + Math.abs(diff) + " up — $" + stake + " each" : "All square"));
      final = played === 18;
    } else {
      var winner = ((trip.gameResults || {})[dayId] || {})[gid];
      if(winner && uids.indexOf(winner) !== -1){ winAll(winner, stake); final = true; lines.push(firstName(memberByUid(trip, winner).name) + " won"); }
      else lines.push("Pick the winner below when you’re done");
    }
    return {net: net, lines: lines, final: final, stake: stake};
  }
  // Fewest payments that settle everyone up.
  function settleUp(trip, net){
    var pos = [], neg = [];
    Object.keys(net).forEach(function(u){ var v = Math.round(net[u] * 100) / 100; if(v > 0) pos.push({u: u, v: v}); else if(v < 0) neg.push({u: u, v: -v}); });
    pos.sort(function(a, b){ return b.v - a.v; }); neg.sort(function(a, b){ return b.v - a.v; });
    var out = [];
    while(pos.length && neg.length){
      var amt = Math.min(pos[0].v, neg[0].v);
      out.push(firstName(memberByUid(trip, neg[0].u).name) + " pays " + firstName(memberByUid(trip, pos[0].u).name) + " $" + (amt % 1 ? amt.toFixed(2) : amt));
      pos[0].v -= amt; neg[0].v -= amt;
      if(pos[0].v < 0.005) pos.shift(); if(neg[0].v < 0.005) neg.shift();
    }
    return out;
  }
  function moneyRows(trip, net){
    return Object.keys(net).sort(function(a, b){ return net[b] - net[a]; }).map(function(u){
      var v = net[u];
      return '<div class="lbrow"><div class="lb-name">' + esc(memberByUid(trip, u).name) + '</div><div class="lb-score money ' + (v > 0 ? "up" : v < 0 ? "down" : "") + '">' + fmtMoney(v) + '</div></div>';
    }).join("");
  }
  function renderBetCard(trip, p, gid, players, info){
    if(gid === "scramble") return "";
    var stake = gameStake(trip, p.dayId, gid);
    var unit = BET_UNITS[gid] || "to the winner";
    var input = '<div class="betrow"><span class="betlabel">Bet</span><div class="betinput"><span>$</span>' +
      '<input class="field" type="text" inputmode="decimal" maxlength="7" placeholder="0" value="' + (stake ? esc(String(stake)) : "") + '" ' +
      'aria-label="Bet amount" oninput="this.value=this.value.replace(/[^0-9.]/g,\'\')" onchange="__gt.setGameStake(\'' + gid + '\',this.value)" onkeydown="if(event.key===\'Enter\'){this.blur()}"></div>' +
      '<span class="betunit">' + esc(unit) + '</span></div>';
    var m = gameMoney(trip, p.dayId, gid, players, info);
    var body = "";
    if(stake && m){
      var settle = settleUp(trip, m.net);
      body = '<div class="section-label" style="margin-top:4px;">' + (m.final ? "Final money" : "Money if it ended now") + '</div>' +
        moneyRows(trip, m.net) +
        (m.lines.length ? '<div class="betnotes">' + m.lines.map(esc).join("<br>") + '</div>' : '') +
        (settle.length ? '<div class="settle"><b>' + (m.final ? "Settle up" : "Right now") + ':</b> ' + esc(settle.join(" · ")) + '</div>' : '<div class="betnotes">Nobody owes anything yet.</div>');
    } else if(stake){
      body = '<div class="betnotes">' + (players.length < 2 ? "Add players to your group to start the bet." : "Set up teams above to start the bet.") + '</div>';
    } else {
      body = '<div class="betnotes">Enter an amount and the app keeps the running tab as scores come in.</div>';
    }
    return '<div class="card col betcard" style="gap:6px;">' + input + body + '</div>';
  }
  // Total across all of today's games with a bet on them.
  function renderDayMoney(trip, p, players, info){
    var games = gamesForDay(trip, p.dayId).filter(function(g){ return gameStake(trip, p.dayId, g.id); });
    if(games.length < 2) return "";
    var total = {}; players.forEach(function(m){ total[m.uid] = 0; });
    games.forEach(function(g){ var m = gameMoney(trip, p.dayId, g.id, players, info); if(m) Object.keys(m.net).forEach(function(u){ total[u] += m.net[u]; }); });
    var settle = settleUp(trip, total);
    return '<div class="card col" style="gap:4px;"><div class="section-label">Today’s money · all games</div>' + moneyRows(trip, total) +
      (settle.length ? '<div class="settle"><b>Net:</b> ' + esc(settle.join(" · ")) + '</div>' : '') + '</div>';
  }

  function holesAllPlayed(trip, dayId, players, a, b){
    var out = [];
    for(var i = a; i < b; i++){
      if(players.every(function(m){ return typeof playHoles(trip, dayId, m.uid)[i] === "number"; })) out.push(i);
    }
    return out;
  }
  function standRow(name, value, sub, lead){
    return '<div class="lbrow' + (lead ? " lead" : "") + '"><div class="lb-name">' + esc(name) + (sub ? '<div class="lb-sub">' + esc(sub) + '</div>' : '') + '</div><div class="lb-score">' + esc(value) + '</div></div>';
  }
  function needPlayers(players, n){
    return players.length < n ? '<div class="banner">Add at least ' + n + ' players to your group (Scorecard › Edit my group) to score this game.</div>' : "";
  }
  function gameSkins(trip, p, players, info){
    var warn = needPlayers(players, 2); if(warn) return warn;
    var done = holesAllPlayed(trip, p.dayId, players, 0, 18);
    var won = {}; players.forEach(function(m){ won[m.uid] = 0; });
    var carry = 0, log = [];
    done.forEach(function(i){
      var scores = players.map(function(m){ return {uid: m.uid, s: gameHoles(trip, p.dayId, m.uid)[i]}; });
      var low = Math.min.apply(null, scores.map(function(x){ return x.s; }));
      var winners = scores.filter(function(x){ return x.s === low; });
      if(winners.length === 1){ won[winners[0].uid] += 1 + carry; log.push({h: i + 1, who: winners[0].uid, n: 1 + carry}); carry = 0; }
      else { carry++; log.push({h: i + 1, who: null}); }
    });
    var ranked = players.slice().sort(function(a, b){ return won[b.uid] - won[a.uid]; });
    var top = ranked.length ? won[ranked[0].uid] : 0;
    var rows = ranked.map(function(m){ return standRow(m.name, won[m.uid] + (won[m.uid] === 1 ? " skin" : " skins"), "", top > 0 && won[m.uid] === top); }).join("");
    var carryNote = carry ? '<div class="banner">' + carry + ' skin' + (carry === 1 ? '' : 's') + ' carrying over — next outright win takes ' + (carry + 1) + '.</div>' : "";
    var logHtml = log.length ? '<div class="skinlog">' + log.map(function(l){
      var m = l.who ? memberByUid(trip, l.who) : null;
      return '<span class="' + (m ? "won" : "") + '">#' + l.h + ' ' + (m ? esc(firstName(m.name)) + (l.n > 1 ? ' ×' + l.n : '') : 'push') + '</span>';
    }).join("") + '</div>' : '<div class="emptylist">A hole counts once everyone in the group has a score on it.</div>';
    return carryNote + '<div class="card" style="padding:2px 12px;">' + rows + '</div>' + '<div class="card"><div class="section-label" style="margin-bottom:6px;">Hole by hole</div>' + logHtml + '</div>';
  }
  function gameNassau(trip, p, players, info){
    var warn = needPlayers(players, 2); if(warn) return warn;
    function seg(label, a, b){
      var holes = holesAllPlayed(trip, p.dayId, players, a, b);
      var tot = players.map(function(m){
        var hs = gameHoles(trip, p.dayId, m.uid);
        return {m: m, s: holes.reduce(function(acc, i){ return acc + hs[i] - (info ? info.pars[i] : 0); }, 0)};
      }).sort(function(x, y){ return x.s - y.s; });
      var status;
      if(!holes.length) status = "Not started";
      else if(tot.length > 1 && tot[0].s === tot[1].s) status = "Tied for the lead thru " + holes.length;
      else status = firstName(tot[0].m.name) + " leads by " + (tot[1].s - tot[0].s) + " thru " + holes.length;
      if(holes.length === b - a && !(tot.length > 1 && tot[0].s === tot[1].s)) status = firstName(tot[0].m.name) + " wins by " + (tot[1].s - tot[0].s);
      return '<div class="card" style="padding:10px 12px;"><div class="between"><div class="section-label">' + label + '</div><div style="font:700 12px Inter;color:var(--accent);">' + esc(status) + '</div></div>' +
        tot.map(function(t, i){ return standRow(t.m.name, holes.length ? (info ? fmtToPar(t.s) : t.s + " strokes") : "–", "", holes.length && i === 0 && !(tot[1] && tot[1].s === t.s)); }).join("") + '</div>';
    }
    return seg("Front 9", 0, 9) + seg("Back 9", 9, 18) + seg("Overall 18", 0, 18) +
      '<div class="play-hint" style="text-align:left;">' + (scoringMode() === "net" ? "Net scores (handicap strokes taken)" : "Gross scores") + ', compared over holes everyone has finished. Presses aren’t tracked.</div>';
  }
  function stablefordPts(s, par){
    var d = s - par;
    return d <= -2 ? 4 : d === -1 ? 3 : d === 0 ? 2 : d === 1 ? 1 : 0;
  }
  function gameStableford(trip, p, players, info){
    if(!info) return '<div class="banner">Stableford needs the course’s par for each hole — pick a course with a card on file in the Leaderboard tab.</div>';
    var rows = players.map(function(m){
      var hs = gameHoles(trip, p.dayId, m.uid), pts = 0, thru = 0;
      hs.forEach(function(s, i){ if(typeof s === "number"){ pts += stablefordPts(s, info.pars[i]); thru++; } });
      return {m: m, pts: pts, thru: thru};
    }).sort(function(a, b){ return b.pts - a.pts; });
    return '<div class="card" style="padding:2px 12px;">' + rows.map(function(r, i){ return standRow(r.m.name, r.pts + " pts", r.thru ? "Thru " + r.thru : "Not started", i === 0 && r.pts > 0); }).join("") + '</div>' +
      '<div class="play-hint" style="text-align:left;">Eagle+ 4 · Birdie 3 · Par 2 · Bogey 1 · Double+ 0. ' + (scoringMode() === "net" ? "Net — points on net score." : "Gross — no handicap strokes.") + '</div>';
  }
  function sideName(trip, uids){ return uids.map(function(u){ var m = memberByUid(trip, u); return m ? firstName(m.name) : "?"; }).join(" & "); }
  function renderTeamPicker(trip, players, teams){
    return '<div class="card col" style="gap:6px;"><div class="section-label">Teams · tap a player to switch sides</div><div class="teamgrid">' +
      players.map(function(m){
        return '<button class="teamchip t' + teams[m.uid] + '" onclick="__gt.togglePlayTeam(\'' + m.uid + '\')">' + esc(firstName(m.name)) + '<span>' + (teams[m.uid] === "A" ? "Team 1" : "Team 2") + '</span></button>';
      }).join("") + '</div></div>';
  }
  function matchStatusText(diff, played, remaining, aName, bName){
    if(!played) return "Not started";
    if(diff === 0) return "All square thru " + played;
    var lead = diff > 0 ? aName : bName, up = Math.abs(diff);
    if(up > remaining) return lead + " wins " + up + "&" + remaining;
    if(remaining === 0) return lead + " wins " + up + " up";
    return lead + " " + up + " up thru " + played + (up === remaining ? " (dormie)" : "");
  }
  function gameMatch(trip, p, players, info, gid){
    var warn = needPlayers(players, 2); if(warn) return warn;
    var teams = playTeams(trip, p.dayId, players.map(function(m){ return m.uid; }));
    var A = players.filter(function(m){ return teams[m.uid] === "A"; }).map(function(m){ return m.uid; });
    var B = players.filter(function(m){ return teams[m.uid] === "B"; }).map(function(m){ return m.uid; });
    var picker = renderTeamPicker(trip, players, teams);
    if(!A.length || !B.length) return picker + '<div class="banner">Put at least one player on each side.</div>';
    var diff = 0, played = 0, aTot = 0, bTot = 0, cells = "";
    for(var i = 0; i < 18; i++){
      var aS = A.map(function(u){ return gameHoles(trip, p.dayId, u)[i]; });
      var bS = B.map(function(u){ return gameHoles(trip, p.dayId, u)[i]; });
      if(aS.concat(bS).some(function(s){ return typeof s !== "number"; })) continue;
      var a = Math.min.apply(null, aS), b = Math.min.apply(null, bS);
      played++; aTot += a; bTot += b;
      if(a < b) diff++; else if(b < a) diff--;
      cells += '<span class="' + (a < b ? "won" : b < a ? "lost" : "") + '">#' + (i + 1) + ' ' + (a < b ? "W" : b < a ? "L" : "½") + '</span>';
    }
    var aName = sideName(trip, A), bName = sideName(trip, B);
    var status = matchStatusText(diff, played, 18 - played, aName, bName);
    return picker +
      '<div class="hero" style="gap:4px;"><div class="hero-eyebrow">' + (gid === "bestball" ? "BEST BALL MATCH" : "MATCH") + '</div><div class="hero-num" style="font-size:22px;">' + esc(status) + '</div>' +
      '<div class="hero-sub">' + esc(aName) + ' vs ' + esc(bName) + (played ? ' · best-ball strokes ' + aTot + '–' + bTot : '') + '</div></div>' +
      (cells ? '<div class="card"><div class="section-label" style="margin-bottom:6px;">Holes (from ' + esc(aName) + '’s side)</div><div class="skinlog">' + cells + '</div></div>' : '');
  }
  // The Brownie Game (id "vegas"): a 3-putt by either partner flips that
  // team's number so the higher score goes first. 3-putts are logged on the
  // scorecard per player, per hole: trip.threePutts[dayId][uid] = [18].
  // Putts per hole: trip.putts[dayId][uid] = [18 numbers or null] (optional;
  // full-array writes like holeScores). The Brownie Game reads 3-putts from
  // it; trip.threePutts is the older yes/no flag, still honored.
  function puttArr(trip, dayId, uid){
    var a = ((((trip.putts || {})[dayId] || {})[uid]) || []).slice(0, 18);
    while(a.length < 18) a.push(null);
    return a.map(function(x){ return typeof x === "number" ? x : null; });
  }
  function puttTotals(trip, dayId, uid){
    var a = puttArr(trip, dayId, uid), n = 0, t = 0, three = 0, one = 0;
    a.forEach(function(x){ if(x === null) return; n++; t += x; if(x >= 3) three++; if(x <= 1) one++; });
    return {holes: n, total: t, three: three, one: one};
  }
  function threePutted(trip, dayId, uid, i){
    var p = puttArr(trip, dayId, uid)[i];
    return (typeof p === "number" && p >= 3) || !!((((trip.threePutts || {})[dayId] || {})[uid] || [])[i]);
  }
  function setPutts(uid, delta){
    var trip = state.currentTrip; if(!trip) return;
    var dayId = state.play.dayId, h = state.play.hole;
    if(!canScore(trip, dayId, uid)) return;
    var arr = puttArr(trip, dayId, uid), cur = arr[h], next;
    if(cur === null) next = delta > 0 ? 2 : 1;
    else next = cur + delta;
    if(next < 0) next = null;
    if(next !== null && next > 9) next = 9;
    arr[h] = next;
    trip.putts = trip.putts || {}; trip.putts[dayId] = trip.putts[dayId] || {}; trip.putts[dayId][uid] = arr;
    // A logged putt count replaces the old yes/no 3-putt flag for this hole.
    var legacy = (((trip.threePutts || {})[dayId] || {})[uid]);
    var patch = {putts: {}}; patch.putts[dayId] = {}; patch.putts[dayId][uid] = arr;
    if(legacy && legacy[h]){ legacy = legacy.slice(); legacy[h] = false; trip.threePutts[dayId][uid] = legacy; patch.threePutts = {}; patch.threePutts[dayId] = {}; patch.threePutts[dayId][uid] = legacy; }
    render();
    var db = getDb(); if(!db) return;
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }
  function brownieNum(scores, flipped){
    var lo = Math.min(scores[0], scores[1]), hi = Math.max(scores[0], scores[1]);
    return parseInt(flipped ? String(hi) + String(lo) : String(lo) + String(hi), 10);
  }
  function toggleThreePutt(uid){
    var trip = state.currentTrip; if(!trip) return;
    var dayId = state.play.dayId, h = state.play.hole;
    if(!canScore(trip, dayId, uid)) return;
    var arr = ((((trip.threePutts || {})[dayId] || {})[uid]) || []).slice(0, 18);
    while(arr.length < 18) arr.push(false);
    arr[h] = !arr[h];
    trip.threePutts = trip.threePutts || {}; trip.threePutts[dayId] = trip.threePutts[dayId] || {}; trip.threePutts[dayId][uid] = arr;
    render();
    var db = getDb(); if(!db) return;
    var patch = {threePutts: {}}; patch.threePutts[dayId] = {}; patch.threePutts[dayId][uid] = arr;
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
  }
  function gameVegas(trip, p, players, info){
    var warn = needPlayers(players, 4); if(warn) return warn;
    var teams = playTeams(trip, p.dayId, players.map(function(m){ return m.uid; }));
    var A = players.filter(function(m){ return teams[m.uid] === "A"; }).map(function(m){ return m.uid; });
    var B = players.filter(function(m){ return teams[m.uid] === "B"; }).map(function(m){ return m.uid; });
    var picker = renderTeamPicker(trip, players, teams);
    if(A.length !== 2 || B.length !== 2) return picker + '<div class="banner">The Brownie Game is 2 vs 2 — set two players on each side.</div>';
    var pts = 0, played = 0, cells = "";
    for(var i = 0; i < 18; i++){
      var aS = A.map(function(u){ return gameHoles(trip, p.dayId, u)[i]; });
      var bS = B.map(function(u){ return gameHoles(trip, p.dayId, u)[i]; });
      if(aS.concat(bS).some(function(s){ return typeof s !== "number"; })) continue;
      var aF = A.some(function(u){ return threePutted(trip, p.dayId, u, i); }), bF = B.some(function(u){ return threePutted(trip, p.dayId, u, i); });
      var a = brownieNum(aS, aF), b = brownieNum(bS, bF);
      played++; pts += (b - a);
      cells += '<span class="' + (a < b ? "won" : b < a ? "lost" : "") + '">#' + (i + 1) + ' ' + a + (aF ? '↺' : '') + '–' + b + (bF ? '↺' : '') + '</span>';
    }
    var aName = sideName(trip, A), bName = sideName(trip, B);
    var status = !played ? "Not started" : pts === 0 ? "Even thru " + played : (pts > 0 ? aName : bName) + " +" + Math.abs(pts) + " pts thru " + played;
    return picker +
      '<div class="hero" style="gap:4px;"><div class="hero-eyebrow">THE BROWNIE GAME</div><div class="hero-num" style="font-size:22px;">' + esc(status) + '</div><div class="hero-sub">' + esc(aName) + ' vs ' + esc(bName) + '</div></div>' +
      (cells ? '<div class="card"><div class="section-label" style="margin-bottom:6px;">Team numbers (' + esc(aName) + ' first)</div><div class="skinlog">' + cells + '</div></div>' : '') +
      '<div class="play-hint" style="text-align:left;">Low score goes first (a 4 and 5 = 45). A 3-putt by either partner flips that team’s number (45 becomes 54): log <b>Putts</b> under each player’s name on the Scorecard tab and 3 or more counts automatically. ↺ = flipped.</div>';
  }
  function gameScramble(trip, p, info){
    var holes = ((trip.teamScores || {})[p.dayId] || []);
    var thru = 0, strokes = 0, par = 0;
    for(var i = 0; i < 18; i++){ if(typeof holes[i] === "number"){ thru++; strokes += holes[i]; if(info) par += info.pars[i]; } }
    return '<div class="hero" style="gap:4px;"><div class="hero-eyebrow">TEAM BALL</div><div class="hero-num">' + (thru ? (info ? esc(fmtToPar(strokes - par)) : strokes) : "–") + '</div>' +
      '<div class="hero-sub">' + (thru ? strokes + ' strokes thru ' + thru : 'Log the team ball on the Scorecard tab — it has its own row.') + '</div></div>';
  }
  function gameManual(trip, p, game){
    var winnerUid = ((trip.gameResults || {})[p.dayId] || {})[game.id] || "";
    var opts = '<option value="">No winner yet</option>' + golfers(trip).map(function(m){
      return '<option value="' + esc(m.uid) + '"' + (winnerUid === m.uid ? " selected" : "") + '>' + esc(m.name) + '</option>';
    }).join("");
    return '<div class="card col" style="gap:8px;"><div style="font:500 12.5px/1.5 Inter;color:var(--text-secondary);">' + esc(game.name) + ' is settled on the course, not from the scorecard — record the winner here when you’re done.</div>' +
      '<select class="field" onchange="__gt.saveGameResult(\'' + p.dayId + '\',\'' + game.id + '\',this.value)">' + opts + '</select></div>';
  }

  // expose handlers used via inline listeners
  window.__gt = {
    goHome: goHome, openTrip: openTrip, showCreate: showCreate,
    doCreateTrip: doCreateTrip, requireName: requireName, submitName: submitName, cancelNamePrompt: cancelNamePrompt,
    joinTrip: joinTrip, updateMyRsvp: updateMyRsvp, setTab: setTab, copyInviteLink: copyInviteLink,
    toggleAddMemberForm: toggleAddMemberForm, openExpenseForm: openExpenseForm, closeExpenseForm: closeExpenseForm, toggleExpenseSplit: toggleExpenseSplit, saveExpense: saveExpense, deleteExpense: deleteExpense, togglePaid: togglePaid, saveMyVenmo: saveMyVenmo, copySettle: copySettle, unlockPremium: unlockPremium, setSwagOrdered: setSwagOrdered, swagRemindOff: swagRemindOff, openTripEdit: openTripEdit, closeTripEdit: closeTripEdit, saveTripEdit: saveTripEdit, teStartChanged: teStartChanged, openArrivals: openArrivals, setArrKind: setArrKind, setArrDate: setArrDate, mfToggleMode: mfToggleMode, addMember: addMember, removeMember: removeMember,
    startEditMember: startEditMember, cancelEditMember: cancelEditMember, saveEditMember: saveEditMember,
    addDay: addDay, renameDay: renameDay, deleteDay: deleteDay,
    addItem: addItem, toggleAddItemForm: toggleAddItemForm, toggleItemDone: toggleItemDone, deleteItem: deleteItem,
    startEditItem: startEditItem, cancelEditItem: cancelEditItem, saveEditItem: saveEditItem,
    setPollQuestion: setPollQuestion, pollDraftAddOption: pollDraftAddOption, pollDraftRemoveOption: pollDraftRemoveOption, createPoll: createPoll,
    votePoll: votePoll, addPollOptionLive: addPollOptionLive, closePoll: closePoll, reopenPoll: reopenPoll,
    sendMessage: sendMessage,
    doExplore: doExplore, startTripFromExplore: startTripFromExplore,
    openExplorePlace: openExplorePlace, closeExplorePlace: closeExplorePlace,
    openHomeFeature: openHomeFeature, closeHomeFeature: closeHomeFeature,
    backToOverview: backToOverview, openCup: openCup, dismissCup: dismissCup, setCupCaptain: setCupCaptain, setCupName: setCupName, cupCoinFlip: cupCoinFlip, cupPick: cupPick, cupUndo: cupUndo, cupResetDraft: cupResetDraft, setCupFormat: setCupFormat, cupAdjust: cupAdjust, setJoinMode: setJoinMode, showRoundCreate: showRoundCreate, pickWhereTo: pickWhereTo, ccInput: ccInput, ccPick: ccPick, ccSetTee: ccSetTee, ccClear: ccClear, ccSkip: ccSkip, ccOpenManual: ccOpenManual, ccSaveManual: ccSaveManual, openCardPick: openCardPick, closeCardPick: closeCardPick, ccUseCard: ccUseCard, addRoundPlayer: addRoundPlayer, removeRoundPlayer: removeRoundPlayer, toggleRoundGame: toggleRoundGame, startRound: startRound, toggleRounds: function(){ state.roundsExpanded = !state.roundsExpanded; render(); }, sendInvite: sendInvite, openJoin: openJoin, setJoinRsvp: setJoinRsvp, setJoinShirt: setJoinShirt, submitJoin: submitJoin, dismissWelcome: dismissWelcome,
    openShareLeaderboard: openShareLeaderboard, closeShareLeaderboard: closeShareLeaderboard, openDayRecap: openDayRecap, openShareDayRecap: openShareDayRecap, copyLeaderboard: copyLeaderboard,
    pickSwagLogo: pickSwagLogo, uploadSwagLogo: uploadSwagLogo, setSwagSize: setSwagSize, saveSwagOrderUrl: saveSwagOrderUrl, copySwagSizes: copySwagSizes,
    askDeleteTrip: askDeleteTrip, cancelDeleteTrip: cancelDeleteTrip, doDeleteTrip: doDeleteTrip,
    askLeaveTrip: askLeaveTrip, cancelLeaveTrip: cancelLeaveTrip, doLeaveTrip: doLeaveTrip, dismissHomeNotice: function(){ state.homeNotice = null; render(); },
    openMarket: openMarket, closeMarket: closeMarket, startMarketTrip: startMarketTrip,
    selectCreateTemplate: selectCreateTemplate, applyTemplateToTrip: applyTemplateToTrip, showCreateFresh: showCreateFresh,
    toggleGameExpand: toggleGameExpand, toggleGameSelected: toggleGameSelected, toggleGameDay: toggleGameDay, removeGameFromDay: removeGameFromDay,
    saveDayScore: saveDayScore, saveGameResult: saveGameResult,
    toggleScorecard: toggleScorecard, saveHoleScore: saveHoleScore, saveTeamScore: saveTeamScore,
    toggleAddNote: toggleAddNote, addCaddieNote: addCaddieNote, removeCaddieNote: removeCaddieNote,
    setScorecardCourse: setScorecardCourse,
    toggleMapFor: toggleMapFor, armPinPlacement: armPinPlacement, cancelPinPlacement: cancelPinPlacement,
    dropPin: dropPin, clearPin: clearPin,
    openPlay: openPlay, closePlay: closePlay, setPlayTab: setPlayTab, setPlayMode: setPlayMode, setPlayScope: setPlayScope,
    setPlayDay: setPlayDay, goHole: goHole, setPlayGame: setPlayGame, toggleEditGroup: toggleEditGroup, toggleGroupMember: toggleGroupMember,
    saveHandicap: saveHandicap, setScoring: setScoring, setPlayOffLow: setPlayOffLow,
    pickPhotos: pickPhotos, uploadPhotos: uploadPhotos, setPhotoDay: setPhotoDay, dismissPhotoUpload: dismissPhotoUpload,
    openPhoto: openPhoto, closePhoto: closePhoto, stepPhoto: stepPhoto, editPhotoCaption: editPhotoCaption, savePhotoCaption: savePhotoCaption, deletePhoto: deletePhoto, cancelDeletePhoto: cancelDeletePhoto,
    setHoleVis: setHoleVis, startHoleMapping: startHoleMapping, cancelHoleMapping: cancelHoleMapping, skipHoleBend: skipHoleBend,
    pickHolePhoto: pickHolePhoto, uploadHolePhoto: uploadHolePhoto, stepHolePhoto: stepHolePhoto, deleteHolePhoto: deleteHolePhoto, cancelDeleteHolePhoto: cancelDeleteHolePhoto,
    openCoverPicker: openCoverPicker, closeCoverPicker: closeCoverPicker, setCoverPreset: setCoverPreset, pickCoverUpload: pickCoverUpload, uploadCover: uploadCover,
    openFeedback: openFeedback, closeFeedback: closeFeedback, sendFeedback: sendFeedback,
    setGameStakeFor: setGameStakeFor, toggleThreePutt: toggleThreePutt, setPutts: setPutts,
    setHcpKind: setHcpKind, setGhin: setGhin, openGhinPost: openGhinPost, closeGhinPost: closeGhinPost, markGhinPosted: markGhinPosted, openPlayerLink: openPlayerLink, closePlayerLink: closePlayerLink, copyPlayerLink: copyPlayerLink, sharePlayerLink: sharePlayerLink, askResetPlayerLink: askResetPlayerLink, inviteAnswer: inviteAnswer, redeemPastedInvite: redeemPastedInvite, copyCurrentLink: copyCurrentLink,
    setCoverFit: setCoverFit, setCoverPos: setCoverPos, previewCoverPos: previewCoverPos,
    openDevLink: openDevLink, closeDevLink: closeDevLink, redeemDevLink: redeemDevLink,
    setGameStake: setGameStake,
    toggleTrips: function(){ state.tripsExpanded = !state.tripsExpanded; storage_set("golftripos_trips_open", state.tripsExpanded); render(); },
    openShareRecap: openShareRecap, installApp: installApp, dismissHomeScreen: dismissHomeScreen, askTransferOrganizer: askTransferOrganizer, closeTransferOrganizer: closeTransferOrganizer, confirmTransferOrganizer: confirmTransferOrganizer, enableAlerts: enableAlerts, disableAlerts: disableAlerts, dismissChanges: dismissChanges, itemPlayerAdd: itemPlayerAdd, itemPlayerRemove: itemPlayerRemove,
    addDayGroup: addDayGroup, renameDayGroup: renameDayGroup, deleteDayGroup: deleteDayGroup, addToGroup: addToGroup,
    removeFromGroup: removeFromGroup, copyGroups: copyGroups, toggleGroupsFor: toggleGroupsFor, setPlayViewGroup: setPlayViewGroup, setBoardGroup: setBoardGroup, playBump: playBump, playTeamBump: playTeamBump, togglePlayTeam: togglePlayTeam, addGameToDay: addGameToDay,
    openBudgetForm: openBudgetForm, closeBudgetForm: closeBudgetForm, setBudgetCategory: setBudgetCategory, toggleBudgetSplit: toggleBudgetSplit, saveBudgetItem: saveBudgetItem, deleteBudgetItem: deleteBudgetItem
  };

  // ---------- render ----------
  function header(eyebrow, title, opts){
    opts = opts || {};
    var back = opts.showBack ? '<button class="iconbtn" onclick="__gt.' + opts.backFn + '()" aria-label="Back">' + ICONS.back + '</button>' : '<div style="width:32px;"></div>';
    var right = opts.right || '<div style="width:32px;"></div>';
    return '<div class="header">' + back +
      '<div class="headtext"><div class="eyebrow">' + esc(eyebrow) + '</div><div class="title">' + esc(title) + '</div></div>' +
      right + '</div>';
  }

  // Tappable "destination guide" card, reused on My Trips, in Get Inspired
  // results and on a trip's Overview when its destination has a profile.
  // Destination guide = a template: any destination with an entry in
  // MARKET_PROFILES gets one (Myrtle Beach, Hilton Head, Pinehurst, Scottsdale, Orlando, Phoenix / Mesa).
  // Shown on a trip's Overview once the trip is created for that destination.
  function tripGuideCard(key){
    var m = MARKET_PROFILES[key];
    if(!m) return "";
    var ph = PHOTOS[m.photo || "guide"];
    if(!ph) return marketGuideCard(key);
    return '<button type="button" class="guidecard" onclick="__gt.openMarket(\'' + key + '\')">' +
      '<img src="' + ph.src + '" alt="">' +
      '<div class="guidecard-t"><div class="guidecard-e">YOUR DESTINATION GUIDE</div>' +
      '<div class="guidecard-h">' + esc(m.name) + '</div>' +
      '<div class="guidecard-s">Areas by vibe · airports · best time to go · sample trips</div></div>' +
      '<div class="guidecard-go">' + ICONS.chevron + '</div>' + photoCredit(m.photo || "guide") + '</button>';
  }
  function marketGuideCard(key){
    var m = MARKET_PROFILES[key];
    if(!m) return "";
    return '<button type="button" class="card mkt-guide-btn" onclick="__gt.openMarket(\'' + key + '\')">' +
      '<div class="empty-icon" style="width:42px;height:42px;flex-shrink:0;">' + ICONS.flag + '</div>' +
      '<div style="flex:1;min-width:0;">' +
        '<div style="font:700 14px Inter;">' + esc(m.name) + ' destination guide</div>' +
        '<div style="font:500 12px/1.4 Inter;color:var(--text-secondary);margin-top:2px;">Areas by vibe, airports, best times to go</div>' +
      '</div>' +
      '<div style="color:var(--text-tertiary);transform:rotate(-90deg);flex-shrink:0;">' + ICONS.chevron + '</div>' +
      '</button>';
  }
  function marketKeyFor(destination){
    return resolveMarketKey(destination);
  }

  function renderMarket(){
    var m = MARKET_PROFILES[state.marketKey];
    if(!m){ state.view = "home"; return renderHome(); }
    var sec = function(label, inner){ return '<div class="col" style="gap:8px;"><div class="section-label">' + esc(label) + '</div>' + inner + '</div>'; };
    var list = function(items){ return '<ul class="mkt-list">' + items.map(function(i){ return '<li>' + esc(i) + '</li>'; }).join("") + '</ul>'; };
    var stats = '<div class="mkt-stats">' + m.stats.map(function(x){
      return '<div class="mkt-stat"><div class="mkt-stat-v">' + esc(x.v) + '</div><div class="mkt-stat-l">' + esc(x.l) + '</div></div>';
    }).join("") + '</div>';
    var zones = '<div class="col" style="gap:8px;">' + m.zones.map(function(z, zi){
      return '<div class="card mkt-zone mkt-zone-' + esc(z.key || ["central","north","south"][zi % 3]) + '" style="padding:12px;">' +
        '<div class="between"><div style="font:700 14px Inter;">' + esc(z.name) + '</div><div class="tag">' + esc(z.vibe) + '</div></div>' +
        '<div style="font:600 11.5px Inter;color:var(--text-tertiary);margin:2px 0 4px;">' + esc(z.towns) + '</div>' +
        '<div style="font:500 13px/1.5 Inter;">' + esc(z.text) + '</div></div>';
    }).join("") + '</div>';
    var airports = '<div class="col" style="gap:8px;">' + m.airports.map(function(a){
      return '<div class="card mkt-air" style="padding:12px;' + (a.primary ? "border-color:var(--accent-tint-border);" : "") + '">' +
        '<div class="mkt-air-code">' + esc(a.code) + '</div>' +
        '<div style="flex:1;min-width:0;"><div style="font:700 13.5px Inter;">' + esc(a.name) + '</div>' +
        '<div style="font:600 11.5px Inter;color:var(--text-tertiary);">' + 'Drive to ' + esc(m.name) + ': ' + esc(a.drive) + '</div>' +
        '<div style="font:500 12.5px/1.45 Inter;margin-top:3px;">' + esc(a.text) + '</div></div></div>';
    }).join("") + '</div>';
    var seasons = '<div class="col" style="gap:8px;">' + m.seasons.map(function(x){
      return '<div class="card" style="padding:12px;">' +
        '<div class="between"><div style="font:700 14px Inter;">' + esc(x.name) + '</div><div style="font:600 11.5px Inter;color:var(--text-tertiary);">' + esc(x.months) + '</div></div>' +
        ((x.demand || x.pricing) ? '<div style="font:500 12.5px/1.5 Inter;margin-top:4px;">' + (x.demand ? '<b>Golf demand:</b> ' + esc(x.demand) : '') + (x.demand && x.pricing ? '<br>' : '') + (x.pricing ? '<b>Pricing:</b> ' + esc(x.pricing) : '') + '</div>' : '') +
        '<div style="font:500 12px Inter;color:var(--text-secondary);margin-top:3px;">' + esc(x.text) + '</div></div>';
    }).join("") + '</div>';
    var sources = '<details style="font:500 12.5px Inter;"><summary style="cursor:pointer;font-weight:700;color:var(--text-secondary);">Sources</summary>' +
      '<ul class="mkt-list" style="margin-top:6px;font-size:12px;">' + m.sources.map(function(x){
        return '<li><a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' + esc(x.label) + '</a></li>';
      }).join("") + '</ul><div style="color:var(--text-tertiary);font-size:11.5px;">Drive times to alternate airports are approximate.</div></details>';
    var backFn = "closeMarket";
    return '<div class="shell">' +
      header("DESTINATION GUIDE", m.name, {showBack:true, backFn:backFn}) +
      '<div class="content">' +
        '<div class="hero" style="min-height:220px;">' + heroPhoto(m.photo || "guide") + '<div class="hero-eyebrow">' + esc(m.region.toUpperCase()) + '</div>' +
          '<div class="hero-num" style="font-size:22px;line-height:1.25;">' + esc(m.tagline) + '</div>' +
          '<div class="hero-sub">' + esc(m.coverage) + '</div></div>' +
        stats +
        sec("Why groups go", list(m.highlights) + '<div class="note" style="margin-top:4px;">' + esc(m.marketNote) + '</div>') +
        sec("Pick your area", zones) +
        sec("Who\u2019s there", list(m.crowd)) +
        sec("Getting there", airports + '<div style="font:500 12.5px/1.5 Inter;color:var(--text-secondary);">' + esc(m.driveNote) + '</div>') +
        sec("When to go", seasons) +
        (templatesForMarket(state.marketKey).length ? sec("Sample trips", '<div class="col" style="gap:8px;">' + templatesForMarket(state.marketKey).map(function(t){
          return templateCard(t, {onclick: (state.marketBack && state.marketBack.view === "trip")
            ? "__gt.closeMarket();__gt.setTab('itinerary')"
            : "__gt.startMarketTrip('" + state.marketKey + "','" + t.id + "')", cta: (state.marketBack && state.marketBack.view === "trip") ? "Use from your Itinerary tab" : "Start this trip"});
        }).join("") + '</div>') : '') +
        (state.marketBack && state.marketBack.view === "trip" ? "" :
          '<button class="btn btn-primary btn-block" onclick="__gt.startMarketTrip(\'' + state.marketKey + '\')">Plan a trip to ' + esc(m.name) + '</button>') +
        sources +
      '</div></div>';
  }
  function startMarketTrip(key, templateId){
    var m = MARKET_PROFILES[key];
    var t = tripTemplateById(templateId);
    state.marketKey = null; state.marketBack = null;
    state.createTemplate = t ? t.id : "";
    state.createDraft = {name: t ? t.name : "", destination: m ? (m.dest || normalizeDestination(m.name)) : "", start: "", end: "", size: ""};
    state.createError = null;
    showCreate();
  }

  // ---------- trip swag (supplier hand-off: SWAG_PROVIDER) ----------
  // The Swag tab: a trip logo anyone can upload, each member's sizes, item
  // ideas, and the hand-off to the supplier (no API yet). Sizes live
  // on the trip doc at trip.swag.sizes[uid] = {hat, shirt, jacket}; the
  // organizer can paste a supplier order-page link into
  // trip.swag.orderUrl so everyone can order and pay for their own.
  // Full logo at trips/<id>/media/logo; small preview on trip.swag.logoThumb.
  var SWAG_SIZES = {
    hat: ["S/M", "L/XL", "Adjustable"],
    shirt: ["S", "M", "L", "XL", "2XL", "3XL"],
    jacket: ["S", "M", "L", "XL", "2XL", "3XL"]
  };
  // Who makes the gear. Swap this block to change suppliers. repName /
  // repEmail: fill in your Corporate Gear rep to turn on the "Email our
  // order" button (the email carries the trip, dates and everyone's sizes).
  var SWAG_PROVIDER = {
    name: "Corporate Gear",
    site: "https://www.corporategear.com/",
    phone: "(888) 293-5648", tel: "+18882935648",
    repName: "", repEmail: "",
    perk: "Free logo setup and proof on every order."
  };
  var SWAG_ITEMS = [
    {name:"Shop by brand", note:"Peter Millar, Nike, FootJoy, Titleist, G/FORE, Patagonia, YETI and more.", url:"https://www.corporategear.com/brands.html"},
    {name:"Shirts", note:"Golf polos for every round of the trip.", url:"https://www.corporategear.com/men/polos.html"},
    {name:"Hats", note:"Golf hats and caps with your trip logo (in Golf Gear).", url:"https://www.corporategear.com/accessories/golf.html"},
    {name:"Golf balls", note:"Logo balls from Titleist and more.", url:"https://www.corporategear.com/accessories/golf/balls.html"},
    {name:"Pullovers", note:"Quarter-zips and layers for cool mornings.", url:"https://www.corporategear.com/men/layers.html"},
    {name:"Golf gifts", note:"Towels, headcovers, drinkware and more ideas.", url:"https://www.corporategear.com/stories/personalized-golf-gifts.html"}
  ];
  var swagLogoFull = {};
  function tripSwag(trip){ return (trip && trip.swag) || {}; }
  function pickSwagLogo(){
    if(!state.profile){ requireName("generic"); return; }
    var el = document.getElementById("swag-logo-input"); if(el) el.click();
  }
  // Logos keep transparency (PNG); falls back to a smaller PNG, then JPEG,
  // so the doc stays well under the size limit.
  function encodeLogo(img, maxDim, maxChars){
    var w = img.naturalWidth, h = img.naturalHeight, dim = maxDim, out = "";
    for(var tries = 0; tries < 6; tries++){
      var scale = Math.min(1, dim / Math.max(w, h));
      var cw = Math.max(1, Math.round(w * scale)), ch = Math.max(1, Math.round(h * scale));
      var c = document.createElement("canvas"); c.width = cw; c.height = ch;
      c.getContext("2d").drawImage(img, 0, 0, cw, ch);
      out = c.toDataURL("image/png");
      if(out.length <= maxChars) return out;
      dim = Math.round(dim * 0.75);
    }
    return encodeImage(img, maxDim, maxChars, 0.85).data;
  }
  function uploadSwagLogo(fileList){
    var trip = state.currentTrip, db = getDb(), file = fileList && fileList[0];
    if(!trip || !db || !file) return;
    state.swagBusy = true; state.swagError = null; render();
    loadImage(file).then(function(r){
      var full = encodeLogo(r.img, 1200, 220000), thumb = encodeLogo(r.img, 240, 30000);
      URL.revokeObjectURL(r.url);
      return db.doc("trips/" + trip.id + "/media/logo").set({data: full, at: nowIso()}).then(function(){
        swagLogoFull[trip.id] = full;
        return db.doc("trips/" + trip.id).update({swag: {logoThumb: thumb, logoBy: state.profile ? state.profile.name : "", logoAt: nowIso()}});
      });
    }).then(function(){ state.swagBusy = false; render(); },
      function(){ state.swagBusy = false; state.swagError = "That image couldn’t be used — try a PNG or JPG."; render(); });
    var input = document.getElementById("swag-logo-input"); if(input) input.value = "";
  }
  function loadSwagLogoFull(trip){
    var db = getDb();
    if(!trip || !db || swagLogoFull[trip.id] !== undefined || !tripSwag(trip).logoThumb) return;
    swagLogoFull[trip.id] = null;
    db.doc("trips/" + trip.id + "/media/logo").get().then(function(snap){
      if(snap.exists && snap.data().data){ swagLogoFull[trip.id] = snap.data().data; render(); }
    }).catch(function(){});
  }
  function setSwagSize(uid, kind, value){
    var trip = state.currentTrip, db = getDb(); if(!trip || !db || !SWAG_SIZES[kind]) return;
    var patch = {}; patch[uid] = {}; patch[uid][kind] = value || "";
    trip.swag = trip.swag || {}; trip.swag.sizes = trip.swag.sizes || {};
    trip.swag.sizes[uid] = Object.assign({}, trip.swag.sizes[uid] || {}, patch[uid]);
    db.doc("trips/" + trip.id).update({swag: {sizes: patch}}).catch(function(){});
    render();
  }
  function saveSwagOrderUrl(){
    var trip = state.currentTrip, db = getDb(); if(!trip || !db) return;
    var el = document.getElementById("swag-order-url");
    var v = el ? el.value.trim() : "";
    if(v && !/^https:\/\//i.test(v)){ state.swagError = "Paste the full link, starting with https://"; render(); return; }
    state.swagError = null;
    trip.swag = trip.swag || {}; trip.swag.orderUrl = v;
    db.doc("trips/" + trip.id).update({swag: {orderUrl: v}}).catch(function(){});
    render();
  }
  function swagSizeSummary(trip){
    var sizes = tripSwag(trip).sizes || {}, members = trip.members || [];
    var lines = [];
    [["hat","Hats"],["shirt","Shirts"],["jacket","Jackets"]].forEach(function(k){
      var counts = {};
      members.forEach(function(m){ var v = (sizes[m.uid] || {})[k[0]]; if(v) counts[v] = (counts[v] || 0) + 1; });
      var parts = SWAG_SIZES[k[0]].filter(function(sz){ return counts[sz]; }).map(function(sz){ return counts[sz] + " × " + sz; });
      if(parts.length) lines.push(k[1] + ": " + parts.join(", "));
    });
    return lines;
  }
  function swagSizeText(trip){
    var sizes = tripSwag(trip).sizes || {};
    return (trip.name || "Trip") + " \u2014 swag sizes\n" + (trip.members || []).map(function(m){
      var s = sizes[m.uid] || {};
      return m.name + ": hat " + (s.hat || "\u2013") + ", shirt " + (s.shirt || "\u2013") + ", jacket " + (s.jacket || "\u2013");
    }).join("\n") + "\n\n" + swagSizeSummary(trip).join("\n");
  }
  function swagMailto(trip){
    if(!SWAG_PROVIDER.repEmail) return "";
    var dates = trip.startDate ? fmtDateRange(trip.startDate, trip.endDate) : "dates TBD";
    var body = "Hi" + (SWAG_PROVIDER.repName ? " " + SWAG_PROVIDER.repName.split(" ")[0] : "") + ",\n\n" +
      "We\u2019d like a quote on custom gear for our golf trip.\n\n" +
      "Trip: " + (trip.name || "") + "\nWhere: " + (normalizeDestination(trip.destination) || "TBD") + "\nWhen: " + dates + "\nGolfers: " + (trip.members || []).length + "\n\n" +
      swagSizeText(trip) + "\n\nItems we\u2019re interested in: \n\nI\u2019ll attach our logo to this email.\n\nThanks!";
    return "mailto:" + SWAG_PROVIDER.repEmail + "?subject=" + encodeURIComponent("Golf trip gear: " + (trip.name || "")) + "&body=" + encodeURIComponent(body);
  }
  function copySwagSizes(){
    var trip = state.currentTrip; if(!trip) return;
    var text = swagSizeText(trip);
    var done = function(){ state.swagCopied = true; render(); setTimeout(function(){ state.swagCopied = false; render(); }, 2000); };
    try {
      if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(done, function(){ state.swagCopyText = text; render(); }); return; }
    } catch(e){}
    state.swagCopyText = text; render();
  }
  function renderSwagTab(trip){
    var swag = tripSwag(trip), members = trip.members || [], sizes = swag.sizes || {};
    loadSwagLogoFull(trip);
    var full = swagLogoFull[trip.id] || swag.logoThumb;
    var sec = function(label, inner){ return '<div class="col" style="gap:8px;"><div class="section-label">' + esc(label) + '</div>' + inner + '</div>'; };
    var intro = '<div class="card swag-hero">' +
      '<div class="tile-ic sun" style="flex-shrink:0;">' + ICONS.shirt + '</div>' +
      '<div style="flex:1;min-width:0;"><div style="font:800 16px Inter;">Trip swag</div>' +
      '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);margin-top:2px;">Put your trip logo on hats, polos, quarter-zips and jackets. Collect everyone’s sizes here, then send the order to ' + esc(SWAG_PROVIDER.name) + ' for premium brands like Peter Millar, FootJoy and Callaway. ' + esc(SWAG_PROVIDER.perk) + '</div></div></div>';
    var logo = '<input type="file" id="swag-logo-input" accept="image/*" style="display:none" onchange="__gt.uploadSwagLogo(this.files)">' +
      (swag.logoThumb
        ? '<div class="card row" style="gap:12px;">' +
            '<div class="swag-logo"><img src="' + full + '" alt="Trip logo"></div>' +
            '<div style="flex:1;min-width:0;"><div style="font:700 13.5px Inter;">Trip logo</div>' +
              '<div style="font:500 11.5px Inter;color:var(--text-tertiary);">' + (swag.logoBy ? 'Added by ' + esc(firstName(swag.logoBy)) : '') + '</div>' +
              '<div class="row" style="gap:12px;margin-top:6px;flex-wrap:wrap;">' +
                (swagLogoFull[trip.id] && !window.__GT_BETA ? '<span style="font:500 11.5px Inter;color:var(--text-secondary);">Press and hold the logo to save it</span>' : '') +
                (swagLogoFull[trip.id] && window.__GT_BETA ? '<a class="swag-link" href="' + swagLogoFull[trip.id] + '" download="' + esc((trip.name || "trip").replace(/[^a-z0-9]+/gi, "-").toLowerCase()) + '-logo.png">Download logo</a>' : '') +
                '<button class="swag-link" onclick="__gt.pickSwagLogo()"' + (state.swagBusy ? ' disabled' : '') + '>' + (state.swagBusy ? 'Uploading…' : 'Replace') + '</button>' +
              '</div></div></div>'
        : '<button class="card swag-upload" onclick="__gt.pickSwagLogo()"' + (state.swagBusy ? ' disabled' : '') + '>' + ICONS.camera +
            '<div><div style="font:700 14px Inter;">' + (state.swagBusy ? 'Uploading…' : 'Upload your trip logo') + '</div>' +
            '<div style="font:500 12px Inter;color:var(--text-secondary);">PNG with a transparent background works best.</div></div></button>') +
      (state.swagError ? '<div class="banner banner-danger">' + esc(state.swagError) + '</div>' : '');
    var sizeSel = function(uid, kind, cur){
      return '<select class="field swag-sel" aria-label="' + kind + ' size" onchange="__gt.setSwagSize(\'' + uid + '\',\'' + kind + '\',this.value)">' +
        '<option value="">' + (kind === "hat" ? "Hat" : kind === "shirt" ? "Shirt" : "Jacket") + '</option>' +
        SWAG_SIZES[kind].map(function(sz){ return '<option' + (cur === sz ? ' selected' : '') + '>' + esc(sz) + '</option>'; }).join("") + '</select>';
    };
    var me = myUid();
    var ordered = members.slice().sort(function(a, b){ return (a.uid === me ? -1 : 0) - (b.uid === me ? -1 : 0); });
    var sizeRows = members.length ? '<div class="card col" style="gap:0;padding:4px 14px;">' + ordered.map(function(m){
      var s = sizes[m.uid] || {};
      return '<div class="swag-row"><div class="swag-name">' + esc(m.name) + (m.uid === me ? ' <span style="color:var(--text-tertiary);font-weight:600;">(you)</span>' : '') + '</div>' +
        '<div class="swag-sels">' + sizeSel(m.uid, "hat", s.hat) + sizeSel(m.uid, "shirt", s.shirt) + sizeSel(m.uid, "jacket", s.jacket) + '</div></div>';
    }).join("") + '</div>' : '<div class="emptylist">Add members first, then everyone can enter sizes.</div>';
    var summary = swagSizeSummary(trip);
    var summaryHtml = '<div class="card col" style="gap:6px;">' +
      (summary.length ? summary.map(function(l){ return '<div style="font:600 13px Inter;">' + esc(l) + '</div>'; }).join("") : '<div style="font:500 12.5px Inter;color:var(--text-secondary);">No sizes in yet.</div>') +
      '<button class="btn btn-secondary btn-sm" style="align-self:flex-start;margin-top:4px;" onclick="__gt.copySwagSizes()">' + (state.swagCopied ? 'Copied!' : 'Copy size list') + '</button>' +
      (state.swagCopyText ? '<textarea class="field" rows="6" readonly onclick="this.select()">' + esc(state.swagCopyText) + '</textarea>' : '') +
      '</div>';
    var items = '<div class="col" style="gap:8px;">' + SWAG_ITEMS.map(function(it){
      return '<a class="card swag-item" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer">' +
        '<div style="flex:1;min-width:0;"><div style="font:700 14px Inter;">' + esc(it.name) + '</div>' +
        '<div style="font:500 12px Inter;color:var(--text-secondary);margin-top:2px;">' + esc(it.note) + '</div></div>' +
        '<div style="color:var(--text-tertiary);transform:rotate(-90deg);">' + ICONS.chevron + '</div></a>';
    }).join("") + '</div>';
    var mailto = swagMailto(trip);
    var order = '<div class="card col" style="gap:10px;">' +
      (swag.orderUrl
        ? '<a class="btn btn-primary btn-block" href="' + esc(swag.orderUrl) + '" target="_blank" rel="noopener noreferrer">Order my swag</a>' +
          '<div style="font:500 12px Inter;color:var(--text-secondary);text-align:center;">Opens the trip\u2019s ' + esc(SWAG_PROVIDER.name) + ' order page.</div>'
        : '<ol class="mkt-list" style="margin:0;">' +
            '<li>Upload the trip logo and get everyone\u2019s sizes in above.</li>' +
            '<li>Browse the brands under What to get and pick what you want.</li>' +
            '<li>' + (mailto ? 'Email your order to ' + esc(SWAG_PROVIDER.repName || SWAG_PROVIDER.name) + ' (sizes are filled in for you; attach the logo).' : 'Call ' + esc(SWAG_PROVIDER.name) + ' with your size list and logo for a quote and free proof.') + '</li>' +
            '<li>If they set up an order page for the trip, paste the link below so everyone can order.</li></ol>' +
          (mailto ? '<a class="btn btn-primary btn-block" href="' + esc(mailto) + '">Email our order to ' + esc(SWAG_PROVIDER.repName || SWAG_PROVIDER.name) + '</a>' : '') +
          '<a class="btn ' + (mailto ? 'btn-secondary' : 'btn-primary') + ' btn-block" href="tel:' + SWAG_PROVIDER.tel + '">Call ' + esc(SWAG_PROVIDER.name) + ' \u00b7 ' + esc(SWAG_PROVIDER.phone) + '</a>' +
          '<a class="btn btn-secondary btn-block" href="' + esc(SWAG_PROVIDER.site) + '" target="_blank" rel="noopener noreferrer">Visit ' + esc(SWAG_PROVIDER.name) + '</a>') +
      '<div class="col" style="gap:6px;"><label class="flabel" for="swag-order-url">Trip order link (optional)</label>' +
        '<div class="row" style="gap:8px;"><input class="field" id="swag-order-url" placeholder="https://..." value="' + esc(swag.orderUrl || "") + '">' +
        '<button class="btn btn-secondary btn-sm" onclick="__gt.saveSwagOrderUrl()">Save</button></div></div>' +
      swagOrderedRow(trip) +
      '</div>';
    return '<div class="col" style="gap:16px;">' + intro +
      sec("Trip logo", logo) +
      sec("Sizes", sizeRows) +
      sec("Size totals", summaryHtml) +
      sec("What to get", items) +
      sec("Order", order) +
      '<div style="font:500 11.5px/1.45 Inter;color:var(--text-tertiary);">Orders, prices and shipping are handled by ' + esc(SWAG_PROVIDER.name) + '.</div>' +
      '</div>';
  }

  // ---------- home: feature highlights ----------
  // Tiles under the "Plan a trip" hero. Tapping one opens a short card
  // explaining what that part of a trip does.
  var HOME_FEATURES = [
    {key:"itinerary", label:"Itinerary", icon:"list",
      title:"Itinerary", lead:"The whole trip, day by day, in one place.",
      points:["Tee times, dinners and where you’re staying for every day of the trip.",
        "Pick real courses, restaurants and hotels from our destination lists, with website and map links built in.",
        "Start from a ready-made sample trip and change anything after.",
        "Everyone on the trip sees updates the moment they’re made."]},
    {key:"chat", label:"Chat", icon:"chat",
      title:"Chat", lead:"A group chat that lives with the trip.",
      points:["Talk plans, tee times and dinner spots without digging through the group text.",
        "Everyone who joins the trip is in it automatically.",
        "The trip details are one tap away while you chat."]},
    {key:"photos", label:"Photos", icon:"camera", sun:true,
      title:"Photos", lead:"One shared album for the whole crew.",
      points:["Anyone on the trip can add photos from their phone.",
        "Tag photos to the day they were taken and add captions.",
        "Flip through them full screen, and delete any wrong ones."]},
    {key:"play", label:"Scorecard", icon:"flag",
      title:"Scorecard", lead:"A full-screen scorecard built for the course.",
      points:["Enter everyone’s handicap once and stroke dots land on the right holes automatically.",
        "Gross and net scores for every player on every hole.",
        "Strokes come off the low man in each group, the way buddy trips play it.",
        "Set who’s playing together each round, with team names if you want them."]},
    {key:"games", label:"Golf Games", icon:"dice", sun:true,
      title:"Golf Games", lead:"Side games and bets, handled.",
      points:["Pick from skins, Nassau, wolf, Stableford, best ball and more.",
        "Set the bet amount for each game, each day.",
        "See who’s up and down as you play, then settle up at the end."]},
    {key:"leaderboard", label:"Leaderboard", icon:"trophy", sun:true,
      title:"Leaderboard", lead:"Bragging rights, updated live.",
      points:["Gross and net standings update as scores go in.",
        "See who played together, by group or team name.",
        "Every round gets its own board, so you can look back day by day."]},
    {key:"members", label:"Members", icon:"users",
      title:"Members", lead:"Get the whole group on board.",
      points:["Add your buddies and share the trip link so they can join.",
        "See who’s going, who’s a maybe and who hasn’t answered yet.",
        "Everyone gets the same plan, scores and photos on their own phone."]},
    {key:"swag", label:"Swag", icon:"shirt", sun:true,
      title:"Swag", lead:"Matching trip gear with your logo.",
      points:["Upload a trip logo and put it on hats, polos, quarter-zips and jackets.",
        "Everyone enters their hat, shirt and jacket size in the app.",
        "Premium brands like Peter Millar, FootJoy and Callaway through Corporate Gear, with a free logo proof."]}
  ];
  function homeFeatureIcon(f){
    var ic = ICONS[f.icon] || "";
    return f.icon === "flag" ? ic.replace(/26/g, "20") : ic;
  }
  function renderHomeFeatures(){
    return '<div class="col" style="gap:10px;">' +
      '<div class="section-label">What every trip gets</div>' +
      '<div class="tilegrid homefeat">' + HOME_FEATURES.map(function(f){
        return '<button type="button" class="tile" onclick="__gt.openHomeFeature(\'' + f.key + '\')" aria-label="What ' + esc(f.label) + ' does">' +
          '<span class="tile-ic' + (f.sun ? ' sun' : '') + '">' + homeFeatureIcon(f) + '</span>' +
          '<div class="tile-label">' + esc(f.label) + '</div></button>';
      }).join("") + '</div></div>';
  }
  function renderHomeFeatureModal(){
    var f = HOME_FEATURES.filter(function(x){ return x.key === state.homeFeature; })[0];
    if(!f) return "";
    return '<div class="overlay" onclick="if(event.target===this){__gt.closeHomeFeature()}">' +
      '<div class="modal" role="dialog" aria-modal="true" aria-label="' + esc(f.title) + '">' +
        '<div class="row" style="gap:12px;align-items:center;"><span class="tile-ic' + (f.sun ? ' sun' : '') + '" style="flex-shrink:0;">' + homeFeatureIcon(f) + '</span>' +
          '<div><div class="modal-title">' + esc(f.title) + '</div><div class="modal-sub" style="margin-top:2px;">' + esc(f.lead) + '</div></div></div>' +
        '<ul class="mkt-list">' + f.points.map(function(pt){ return '<li>' + esc(pt) + '</li>'; }).join("") + '</ul>' +
        '<div class="place-actions">' +
          '<button class="btn btn-primary" onclick="__gt.closeHomeFeature();__gt.showCreateFresh()">' + ICONS.plus + ' Plan a trip</button>' +
          '<button class="btn-ghost" onclick="__gt.closeHomeFeature()">Close</button>' +
        '</div>' +
      '</div></div>';
  }
  function openHomeFeature(key){ state.homeFeature = key; render(); }
  function closeHomeFeature(){ state.homeFeature = null; render(); }

  function renderHome(){
    var listHtml;
    var myTrips = (state.trips || []).filter(function(t){ return isMyTrip(t) && !isRound(t); });
    var myRounds = (state.trips || []).filter(function(t){ return isMyTrip(t) && isRound(t); })
      .sort(function(a, b){ return String(b.startDate || b.createdAt || "").localeCompare(String(a.startDate || a.createdAt || "")); });
    if(!state.tripsLoaded){
      listHtml = '<div class="emptylist">Loading trips…</div>';
    } else if(myTrips.length === 0){
      listHtml = '<div class="empty">' +
        '<div class="empty-icon">' + ICONS.flag + '</div>' +
        '<div class="empty-title">No trips yet</div>' +
        '<div class="empty-sub">Start planning your next golf getaway with friends — it takes less than a minute.</div>' +
        '</div>';
    } else {
      // Lead with the next upcoming (or in-progress) trip; the rest fold into
      // an "All trips" dropdown so a long history doesn't mean endless scrolling.
      var sorted = myTrips.slice().sort(function(a, b){
        // A trip flagged upNext (trip.upNext === true) is always shown first.
        function rank(t){ if(t.upNext === true) return -1; var d = daysUntil(t.endDate || t.startDate); return d === null ? 1e6 : (d >= 0 ? d : 1e5 - d); }
        return rank(a) - rank(b);
      });
      var shown = state.tripsExpanded ? sorted : sorted.slice(0, 1);
      listHtml = '<div class="col trips-grid" style="gap:10px;">' + shown.map(function(t){
        var count = (t.members || []).length;
        var d = daysUntil(t.startDate);
        var when = d === null ? fmtDateRange(t.startDate, t.endDate) : (d >= 0 ? (d + " day" + (d===1?"":"s") + " away") : fmtDateRange(t.startDate, t.endDate));
        return '<a class="card card-link tripcard" href="javascript:void(0)" onclick="__gt.openTrip(\'' + t.id + '\')">' +
          '<img class="tripcard-img" src="' + tripCover(t).thumb + '" alt="">' +
          '<div class="tripcard-body">' +
          '<div class="between" style="margin-bottom:6px;"><div style="font:700 15px Inter;">' + esc(t.name) + '</div>' +
          '<div class="avatarstack">' + (t.members||[]).slice(0,3).map(function(m){ return '<div class="avatar" style="width:24px;height:24px;font-size:10px;">' + esc(initials(m.name)) + '</div>'; }).join("") + '</div></div>' +
          '<div class="row" style="color:var(--text-secondary);font:500 12px Inter;">' + ICONS.pin + '<span>' + esc(normalizeDestination(t.destination) || "Destination TBD") + '</span><span>&middot;</span><span>' + esc(when) + '</span></div>' +
          '<div style="font:600 11px Inter;color:var(--text-tertiary);margin-top:6px;">' + count + ' member' + (count===1?"":"s") + '</div>' +
          '</div></a>';
      }).join("") +
      (sorted.length > 1 ? '<button class="tripsmore" onclick="__gt.toggleTrips()">' + (state.tripsExpanded ? 'Show less' : 'All trips (' + sorted.length + ')') +
        '<span style="transform:rotate(' + (state.tripsExpanded ? '180' : '0') + 'deg);display:inline-flex;">' + ICONS.chevron + '</span></button>' : '') +
      '</div>';
    }
    var errBanner = state.dbError ? renderDbErrorBanner() : "";
    return '<div class="shell">' +
      header("GOLFTRIPOS", "My Trips") +
      '<div class="content content-wide">' +
      errBanner +
      (state.homeNotice ? '<div class="banner" style="display:flex;align-items:center;gap:8px;"><div style="flex:1;">' + esc(state.homeNotice) + '</div><button class="btn-ghost" style="border:none;" onclick="__gt.dismissHomeNotice()">OK</button></div>' : '') +
      '<div class="hero homehero">' + heroPhoto("home") +
        '<div class="hero-eyebrow">BUDDIES TRIPS</div>' +
        '<div class="brand-h">Golf trip with the boys? We’ll handle the planning.</div>' +
        '<div class="hero-sub">Tee times, where to stay, dinner and the side bets — all in one place your whole group can see.</div>' +
        '<div class="row" style="gap:8px;margin-top:6px;flex-wrap:wrap;">' +
          '<button class="btn btn-sunny" onclick="__gt.showCreateFresh()">' + ICONS.plus + ' Plan a trip</button>' +
          '<button class="btn btn-sunny" onclick="__gt.showRoundCreate()">' + ICONS.flag.replace(/26/g, "18") + ' Play a round</button>' +
        '</div>' +
      '</div>' +
      (state.profile && !isFullName(state.profile.name) ? '<div class="card row" style="gap:10px;align-items:center;border-color:var(--accent-tint-border);background:var(--accent-tint);"><div style="flex:1;min-width:0;font:600 13px/1.45 Inter;">Add your last name so you don’t get mixed up with someone else named ' + esc(firstName(state.profile.name)) + '.</div><button class="btn btn-primary btn-sm" onclick="__gt.requireName(\'rename\')">Add it</button></div>' : '') +
      renderHomeFeatures() +
      renderWhereTo() +
      (window.__GT_BETA ? '' : renderExploreSection()) +
      (myTrips.length ? '' : pasteInviteCard()) +
      '<div class="col" style="gap:10px;">' +
        '<div class="section-label">My Trips</div>' +
        listHtml +
      '</div>' +
      (myRounds.length ? '<div class="col" style="gap:8px;">' +
        '<div class="section-label">Recent rounds</div>' +
        myRounds.slice(0, state.roundsExpanded ? 30 : 3).map(function(t){
          var day = (t.itinerary || [])[0];
          var course = day && day.items && day.items[0] ? day.items[0].title : t.name;
          var n = (t.members || []).length;
          return '<a class="card card-link roundcard" href="javascript:void(0)" onclick="__gt.openTrip(\'' + t.id + '\')">' +
            '<span class="tile-ic" style="flex-shrink:0;">' + ICONS.flag.replace(/26/g, "20") + '</span>' +
            '<div style="flex:1;min-width:0;"><div style="font:700 14px Inter;">' + esc(course) + '</div>' +
            '<div style="font:500 12px Inter;color:var(--text-secondary);">' + esc(t.startDate ? fmtDate(t.startDate) : "") + ' \u00b7 ' + n + ' player' + (n === 1 ? '' : 's') + '</div></div>' +
            '<div style="color:var(--text-tertiary);transform:rotate(-90deg);">' + ICONS.chevron + '</div></a>';
        }).join("") +
        (myRounds.length > 3 ? '<button class="tripsmore" onclick="__gt.toggleRounds()">' + (state.roundsExpanded ? 'Show less' : 'All rounds (' + myRounds.length + ')') + '</button>' : '') +
      '</div>' : '') +
      deviceLinkCard() +
      feedbackLink() +
      '</div></div>';
  }

  function renderExploreSection(){
    var loading = state.exploreLoading;
    var results = state.exploreResults;
    var err = state.exploreError;
    var inputVal = state.exploreDestination || "";

    function hcards(list, cat){
      if(!list || list.length === 0) return '<div class="emptylist">Nothing came back — try a more specific destination.</div>';
      return '<div class="hscroll">' + list.map(function(o, idx){
        return '<button type="button" class="hcard" onclick="__gt.openExplorePlace(\'' + cat + '\',' + idx + ')" aria-label="See details for ' + esc(o && o.name) + '">' +
          (o && o.type ? '<div class="tag">' + esc(o.type) + '</div>' : "") +
          '<div class="hcard-name">' + esc(o && o.name) + '</div>' +
          (o && o.note ? '<div class="hcard-note">' + esc(o.note) + '</div>' : "") +
          '<div class="hcard-more">View details &rsaquo;</div>' +
          '</button>';
      }).join("") + '</div>';
    }

    var body = "";
    if(loading){
      body = '<div class="emptylist">Finding courses, places to stay, and places to eat…</div>';
    } else if(err){
      body = '<div class="banner banner-danger">' + esc(err) + '</div>';
    } else if(results){
      body = '<div class="col" style="gap:16px;">' +
        '<div class="note">AI-generated ideas to help you brainstorm — double-check names, availability, and prices before booking.</div>' +
        '<div class="col" style="gap:8px;"><div class="section-label">Golf courses near ' + esc(results.destination) + '</div>' + hcards(results.courses, 'courses') + '</div>' +
        '<div class="col" style="gap:8px;"><div class="section-label">Places to stay near ' + esc(results.destination) + '</div>' + hcards(results.lodging, 'lodging') + '</div>' +
        '<div class="col" style="gap:8px;"><div class="section-label">Restaurants near ' + esc(results.destination) + '</div>' + hcards(results.restaurants, 'restaurants') + '</div>' +
        '<button class="btn btn-primary btn-block" onclick="__gt.startTripFromExplore()">Plan a trip to ' + esc(results.destination) + '</button>' +
        '</div>';
    }

    return '<div class="col" style="gap:12px;">' +
      '<div class="section-label">Or explore anywhere <span style="text-transform:none;letter-spacing:0;font-weight:500;color:var(--text-tertiary);">(AI ideas)</span></div>' +
      '<div class="row" style="gap:8px;">' +
        '<input class="field" id="explore-input" placeholder="e.g. Myrtle Beach, SC" value="' + esc(inputVal) + '" onkeydown="if(event.key===\'Enter\'){event.preventDefault();__gt.doExplore()}">' +
        '<button class="btn btn-secondary btn-sm" onclick="__gt.doExplore()"' + (loading ? " disabled" : "") + '>' + (loading ? "…" : "Explore") + '</button>' +
      '</div>' +
      body +
      '</div>';
  }

  // "Where to?" on the home screen: a dropdown of every destination that has
  // a full guide (MARKET_PROFILES), so new guides show up here on their own.
  var WHERE_TO_LABELS = {"bahamas": "Nassau & Paradise Island, Bahamas", "myrtle beach": "Myrtle Beach, SC", "hilton head": "Hilton Head Island, SC", "pinehurst": "Pinehurst, NC", "scottsdale": "Scottsdale, AZ", "orlando": "Orlando, FL", "phoenix": "Phoenix / Mesa, AZ"};
  function whereToLabel(key){ var m = MARKET_PROFILES[key] || {}; return WHERE_TO_LABELS[key] || m.dest || m.name || key; }
  function pickWhereTo(key){ if(key && MARKET_PROFILES[key]) openMarket(key); }
  function renderWhereTo(){
    var keys = Object.keys(MARKET_PROFILES).sort(function(a, b){ return whereToLabel(a) < whereToLabel(b) ? -1 : 1; });
    return '<div class="col" style="gap:8px;">' +
      '<div class="section-label">Where to?</div>' +
      '<div class="whereto">' + ICONS.pin +
        '<select id="whereto-sel" aria-label="Pick a destination" onchange="__gt.pickWhereTo(this.value);this.value=\'\'">' +
          '<option value="">Pick a destination we cover</option>' +
          keys.map(function(k){ var m = MARKET_PROFILES[k]; return '<option value="' + esc(k) + '">' + esc(whereToLabel(k)) + (m.region ? ' · ' + esc(String(m.region).replace(/^[A-Za-z ]+ · /, '')) : '') + '</option>'; }).join("") +
        '</select>' +
      '</div>' +
      '<div style="font:500 12px/1.45 Inter;color:var(--text-tertiary);">' + keys.length + ' destinations with full guides: courses, places to stay, restaurants and sample trips. Going somewhere else? <button class="cc-link" style="font-size:12px;" onclick="__gt.showCreateFresh()">Plan it anyway</button></div>' +
    '</div>';
  }
  function renderDbErrorBanner(){
    var reloadBtn = '<button class="btn-ghost" style="padding:4px 0;font:700 12px Inter;" onclick="window.location.reload()">Reload page</button>';
    if(state.dbError === "not_granted" || state.dbError === "capability_disabled" || state.dbError === "revoked"){
      return '<div class="banner banner-danger">You need access from the trip owner to view and edit shared trip data. Ask them to add you, then reopen this link.<br>' + reloadBtn + '</div>';
    }
    if(state.dbError === "no_db"){
      return '<div class="banner banner-danger">Couldn’t connect to shared trip data. This is usually temporary — try reloading.<br>' + reloadBtn + '</div>';
    }
    return '<div class="banner">Having trouble connecting — changes may not save right now.<br>' + reloadBtn + '</div>';
  }

  function renderCreate(){
    var d = state.createDraft || {};
    var errBanner = state.createError ? '<div class="banner banner-danger">' + esc(state.createError) + '</div>' : "";
    var busy = !!state.creating;
    return '<div class="shell">' +
      header("CREATE TRIP", "Trip Basics", {showBack:true, backFn:"goHome"}) +
      '<div class="content">' +
      errBanner +
      '<div class="col" style="gap:16px;">' +
        '<div class="col"><label class="flabel" for="f-tripname">Trip name</label><input class="field" id="f-tripname" placeholder="e.g. Pinehurst Buddies Trip" value="' + esc(d.name) + '"></div>' +
        '<div class="col"><label class="flabel" for="f-dest">Destination</label><input class="field" id="f-dest" placeholder="Region or course" value="' + esc(d.destination) + '"></div>' +
        '<div class="row" style="gap:10px;">' +
          '<div class="col" style="flex:1;"><label class="flabel" for="f-start">Start date</label><input class="field" type="date" id="f-start" value="' + esc(d.start) + '"></div>' +
          '<div class="col" style="flex:1;"><label class="flabel" for="f-end">End date</label><input class="field" type="date" id="f-end" value="' + esc(d.end) + '"></div>' +
        '</div>' +
        '<div class="col"><label class="flabel" for="f-size">Group size</label><input class="field" type="number" min="1" id="f-size" placeholder="Approx. number of golfers" value="' + esc(d.size) + '"></div>' +
        '<div class="col" style="gap:8px;">' +
          (function(){ var mk = resolveMarketKey(d.destination); return '<label class="flabel">Start from a ' + (mk && templatesForMarket(mk).length ? esc(MARKET_PROFILES[mk].name) + ' ' : '') + 'trip template'; })() + ' <span style="text-transform:none;letter-spacing:0;font-weight:500;color:var(--text-tertiary);">(optional)</span></label>' +
          '<div style="font:500 12px/1.45 Inter;color:var(--text-secondary);">Fills your itinerary with tee times, dinners and where to stay. You can change anything after.</div>' +
          templateListHtml(d.destination, function(t){
            return templateCard(t, {selected: state.createTemplate === t.id, onclick: "__gt.selectCreateTemplate('" + t.id + "')"});
          }) +
        '</div>' +
      '</div>' +
      '<div style="flex:1;"></div>' +
      '<button class="btn btn-primary btn-block" onclick="__gt.doCreateTrip()"' + (busy ? ' disabled style="opacity:.65;"' : '') + '>' + (busy ? "Creating…" : (state.createTemplate ? "Create Trip from Template" : "Create Trip")) + '</button>' +
      '</div></div>';
  }

  function renderTripNotFound(){
    return '<div class="shell">' + header("GOLFTRIPOS", "Trip not found", {showBack:true, backFn:"goHome"}) +
      '<div class="content">' + inviteBanner(null) + '<div class="empty"><div class="empty-title">' + (window.__GT_BETA ? 'Can’t open this trip' : 'This trip isn’t here anymore') + '</div>' +
      '<div class="empty-sub">' + (window.__GT_BETA ? 'Trips are private to their members. Ask someone on the trip to send you a fresh invite link, or the trip may have been deleted.' : 'It may have been removed, or the link is incorrect.') + '</div></div>' +
      '<button class="btn btn-secondary btn-block" onclick="__gt.goHome()">Back to My Trips</button></div></div>';
  }

  // ---------- delete a whole trip ----------
  // Two steps: "Delete trip" opens a confirm card naming the trip and what
  // goes with it; only "Yes, delete trip" actually deletes. (window.confirm
  // is blocked in the artifact frame, so this is an in-app step.)
  // Who can wipe a trip for everyone: its organizer. Profiles are
  // per-device (no accounts yet), so the organizer is matched by profile id
  // or, failing that, by the same name. A trip with no organizer lets any
  // member delete it. Everyone else gets "Leave trip" instead.
  // Everyone is asked for a first AND last name, so two "Mike"s never get
  // mixed up (names also tell the app who's who across phones).
  function isFullName(n){ var w = String(n || "").trim().split(/\s+/).filter(function(x){ return /[A-Za-z\u00C0-\u024F]/.test(x); }); return w.length >= 2; }
  function sameName(a, b){ return String(a || "").trim().toLowerCase() === String(b || "").trim().toLowerCase() && String(a || "").trim() !== ""; }
  function isTripOrganizer(trip){
    var p = state.profile; if(!trip || !p) return false;
    var members = trip.members || [];
    var orgs = members.filter(function(m){ return m.role === "organizer"; });
    if(!orgs.length) return members.some(function(m){ return m.uid === p.uid || sameName(m.name, p.name); });
    return orgs.some(function(m){ return m.uid === p.uid || sameName(m.name, p.name); });
  }
  // Bottom-of-overview action: the organizer deletes the trip for everyone;
  // anyone else can leave it, and is told who can delete it. Someone who
  // hasn't given their name yet is asked for it first.
  function tripFooterActions(trip, word){
    var wrap = function(inner, note){ return '<div style="text-align:center;margin-top:8px;">' + inner + (note ? '<div style="font:500 11.5px/1.45 Inter;color:var(--text-tertiary);max-width:300px;margin:2px auto 0;">' + note + '</div>' : '') + '</div>'; };
    if(!trip || !trip.id) return "";
    if(!state.profile) return wrap('<button class="btn-danger-ghost" onclick="__gt.requireName()">' + ICONS.trash + ' Delete or leave this ' + word + '</button>', 'Add your name first so the app knows if you’re the organizer.');
    if(canDeleteTrip(trip)) return wrap('<button class="btn-danger-ghost" onclick="__gt.askDeleteTrip()">' + ICONS.trash + ' Delete ' + word + '</button>', 'Organizer only \u00b7 deletes it for everyone');
    var org = (trip.members || []).filter(function(m){ return m.role === "organizer"; })[0];
    return wrap('<button class="btn-danger-ghost" onclick="__gt.askLeaveTrip()">Leave ' + word + '</button>',
      'Only ' + (org ? esc(firstName(org.name)) + ', the organizer,' : 'the organizer') + ' can delete this ' + word + ' for everyone. Leaving removes it from your list.');
  }
  function canDeleteTrip(trip){ return !!(trip && trip.id) && isTripOrganizer(trip); }
  function canLeaveTrip(trip){ return !!(trip && trip.id && state.profile) && !isTripOrganizer(trip); }
  // Trips this person has left stay out of their home list (hiddenFor),
  // until they join again.
  function hiddenForMe(t){ var me = myUid(); return !!(me && (t.hiddenFor || []).indexOf(me) !== -1); }
  // My Trips only lists trips this person is on: they created it, they're on
  // the member list (same device id), or a member has their exact name (the
  // same person on another phone). Anyone can still open a trip from its
  // invite link, and joining puts it on their list.
  function isMyTrip(t){
    if(!t || hiddenForMe(t)) return false;
    var p = state.profile; if(!p) return false;
    if(t.createdBy && t.createdBy === p.uid) return true;
    return (t.members || []).some(function(m){ return m.uid === p.uid || sameName(m.name, p.name); });
  }
  function askLeaveTrip(){ state.tripLeaveConfirm = true; state.tripDeleteError = null; render(); }
  function cancelLeaveTrip(){ if(state.tripDeleting) return; state.tripLeaveConfirm = false; state.tripDeleteError = null; render(); }
  function doLeaveTrip(){
    var trip = state.currentTrip, db = getDb(), me = myUid();
    if(!trip || !db || !me || state.tripDeleting) return;
    state.tripDeleting = true; render();
    var members = (trip.members || []).filter(function(m){ return m.uid !== me; });
    var hidden = (trip.hiddenFor || []).filter(function(u){ return u !== me; }).concat([me]);
    var name = trip.name;
    db.doc("trips/" + trip.id).update({members: members, hiddenFor: hidden}).then(function(){
      if(window.__gtLeaveTrip) window.__gtLeaveTrip(trip.id);
      state.tripDeleting = false; state.tripLeaveConfirm = false;
      state.homeNotice = "You left \u201c" + (name || "the trip") + "\u201d. Everyone else still has it.";
      goHome();
    }).catch(function(){
      state.tripDeleting = false;
      state.tripDeleteError = "Couldn\u2019t leave the trip. Check your connection and try again.";
      render();
    });
  }
  function renderLeaveTripModal(){
    var trip = state.currentTrip;
    if(!state.tripLeaveConfirm || !trip) return "";
    var busy = !!state.tripDeleting;
    return '<div class="overlay" onclick="if(event.target===this){__gt.cancelLeaveTrip()}">' +
      '<div class="modal" role="alertdialog" aria-modal="true" aria-label="Leave trip">' +
        '<div class="modal-title">Leave \u201c' + esc(trip.name) + '\u201d?</div>' +
        '<div class="modal-sub">You\u2019ll come off the member list and the trip will disappear from your trips. Everyone else keeps it, and you can rejoin anytime from the trip link.</div>' +
        (state.tripDeleteError ? '<div class="banner banner-danger">' + esc(state.tripDeleteError) + '</div>' : '') +
        '<div class="place-actions">' +
          '<button class="btn btn-danger" onclick="__gt.doLeaveTrip()"' + (busy ? ' disabled' : '') + '>' + (busy ? 'Leaving\u2026' : 'Yes, leave trip') + '</button>' +
          '<button class="btn btn-secondary" onclick="__gt.cancelLeaveTrip()"' + (busy ? ' disabled' : '') + '>Cancel, stay on it</button>' +
        '</div>' +
      '</div></div>';
  }
  function askDeleteTrip(){ state.tripDeleteConfirm = true; state.tripDeleteError = null; render(); }
  function cancelDeleteTrip(){ if(state.tripDeleting) return; state.tripDeleteConfirm = false; state.tripDeleteError = null; render(); }
  // Reads every doc in a sub-collection once (works with both the artifact
  // db and the beta adapter).
  function collectionOnce(db, path){
    var q = db.collection(path);
    if(typeof q.get === "function") return q.get().then(function(snap){ return (snap && snap.docs) || []; });
    return new Promise(function(resolve){
      var unsub = null, done = false;
      unsub = q.onSnapshot(function(snap){
        if(done) return; done = true;
        setTimeout(function(){ if(unsub) unsub(); }, 0);
        resolve((snap && snap.docs) || []);
      }, function(){ if(!done){ done = true; resolve([]); } });
    });
  }
  function doDeleteTrip(){
    var trip = state.currentTrip, db = getDb();
    if(!trip || !db || state.tripDeleting || !canDeleteTrip(trip)) return;
    state.tripDeleting = true; render();
    var id = trip.id, name = trip.name;
    if(unsubTrip){ unsubTrip(); unsubTrip = null; }
    unsubscribeMessages(); unsubscribePhotos();
    var subs = ["messages", "photos", "photoFull", "media"];
    Promise.all(subs.map(function(sub){
      return collectionOnce(db, "trips/" + id + "/" + sub).then(function(docs){
        return Promise.all(docs.map(function(d){ return db.doc("trips/" + id + "/" + sub + "/" + d.id).delete().catch(function(){}); }));
      }).catch(function(){});
    })).then(function(){
      return db.doc("trips/" + id).delete();
    }).then(function(){
      state.tripDeleting = false; state.tripDeleteConfirm = false;
      state.trips = (state.trips || []).filter(function(t){ return t.id !== id; });
      state.homeNotice = "\u201c" + (name || "Trip") + "\u201d was deleted.";
      goHome();
    }).catch(function(){
      state.tripDeleting = false;
      state.tripDeleteError = "Couldn\u2019t delete the trip. Check your connection and try again.";
      openTrip(id, "overview");
    });
  }
  function renderDeleteTripModal(){
    var trip = state.currentTrip;
    if(!state.tripDeleteConfirm || !trip) return "";
    var busy = !!state.tripDeleting;
    return '<div class="overlay" onclick="if(event.target===this){__gt.cancelDeleteTrip()}">' +
      '<div class="modal" role="alertdialog" aria-modal="true" aria-label="Delete trip">' +
        '<div class="modal-title">Delete \u201c' + esc(trip.name) + '\u201d?</div>' +
        '<div class="modal-sub">This deletes the trip for everyone on it: the itinerary, chat, photos, scores, games and bets. <b>It can\u2019t be undone.</b></div>' +
        (state.tripDeleteError ? '<div class="banner banner-danger">' + esc(state.tripDeleteError) + '</div>' : '') +
        '<div class="place-actions">' +
          '<button class="btn btn-danger" onclick="__gt.doDeleteTrip()"' + (busy ? ' disabled' : '') + '>' + (busy ? 'Deleting\u2026' : 'Yes, delete trip') + '</button>' +
          '<button class="btn btn-secondary" onclick="__gt.cancelDeleteTrip()"' + (busy ? ' disabled' : '') + '>Cancel, keep it</button>' +
        '</div>' +
      '</div></div>';
  }

  // ---------- invite: "Add my details" page ----------
  // Where an invite email (or invite link) lands: ?trip=<id>&step=details
  // (optionally &rsvp=going|maybe|no). Shows the trip and the plan so far,
  // then collects name, RSVP, phone, email, handicap and shirt size in one
  // form. Saving adds (or updates) the person on the member list, puts the
  // handicap into the scorecard and the shirt size into the Swag size list,
  // then drops them on the trip with a "save the app to your home screen" tip.
  var JOIN_SHIRTS = ["S", "M", "L", "XL", "2XL", "3XL"];
  function inviteUrl(trip){
    if(window.__GT_BETA){
      // Invite links carry the trip's secret join code; without it a new
      // phone can't open a private trip.
      var k = window.__GT_TOKENS && window.__GT_TOKENS[trip.id];
      if(!k && window.__gtLoadToken) window.__gtLoadToken(trip.id);
      try { return window.location.origin + "/?trip=" + encodeURIComponent(trip.id) + "&step=details" + (k ? "&k=" + encodeURIComponent(k) : ""); } catch(e){}
    }
    return window.location.href;
  }
  function openJoin(tripId, rsvp){
    if(unsubTrip && state.tripId !== tripId){ unsubTrip(); unsubTrip = null; }
    state.view = "join";
    state.tripId = tripId;
    state.joinForm = {rsvp: rsvp === "maybe" ? "maybe" : (rsvp === "no" ? "out" : "going"), shirt: "", error: null, saving: false};
    if(!state.currentTrip || state.currentTrip.id !== tripId) subscribeTrip(tripId);
    render();
  }
  function myMemberRecord(trip){
    var p = state.profile; if(!trip || !p) return null;
    return (trip.members || []).filter(function(m){ return m.uid === p.uid; })[0] || null;
  }
  function setJoinRsvp(v){ captureJoinForm(); state.joinForm.rsvp = v; state.joinForm.rsvpTouched = true; render(); }
  function setJoinShirt(v){ captureJoinForm(); state.joinForm.shirt = state.joinForm.shirt === v ? "" : v; render(); }
  function captureJoinForm(){
    var f = state.joinForm || (state.joinForm = {});
    ["name", "phone", "email", "hcp"].forEach(function(k){
      var el = document.getElementById("join-" + k);
      if(el) f[k] = el.value;
    });
    var ng = document.getElementById("join-nongolf"); if(ng) f.nonGolfer = ng.checked;
    captureTravel(f);
  }
  function parseHcpInput(t){
    t = String(t == null ? "" : t).trim();
    if(t === "") return {ok: true, val: null};
    var plus = t.charAt(0) === "+";
    var n = parseFloat(t.replace(/^\+/, ""));
    if(isNaN(n) || n < 0 || n > 54) return {ok: false};
    return {ok: true, val: Math.round((plus ? -n : n) * 10) / 10};
  }
  function submitJoin(e){
    if(e) e.preventDefault();
    var trip = state.currentTrip, db = getDb();
    if(!trip || !db) return;
    captureJoinForm();
    var f = state.joinForm;
    var name = String(f.name || "").trim();
    var email = String(f.email || "").trim();
    var phone = String(f.phone || "").trim();
    if(!name){ f.error = "Add your name so the group knows who you are."; render(); return; }
    if(!isFullName(name)){ f.error = "Please add your first and last name."; render(); return; }
    if(email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ f.error = "That email doesn’t look right."; render(); return; }
    var hc = f.nonGolfer ? {ok: true, val: null} : parseHcpInput(f.hcp);
    if(!hc.ok){ f.error = "Handicap should be a number like 12.4 (use + for a plus handicap)."; render(); return; }
    f.error = null; f.saving = true; render();

    var members = (trip.members || []).slice();
    var profile = state.profile;
    var mine = profile ? members.filter(function(m){ return m.uid === profile.uid; })[0] : null;
    if(!mine){
      // A placeholder the organizer added by hand with the same name becomes
      // this person (so the trip doesn't end up with two "Mike"s).
      var placeholder = members.filter(function(m){ return /^guest/.test(m.uid || "") && (sameName(m.name, name) || (email && (m.email || "").toLowerCase() === email.toLowerCase())); })[0];
      if(placeholder){ profile = {uid: placeholder.uid, name: name}; mine = placeholder; }
    }
    if(!profile) profile = {uid: window.__GT_AUTH_UID || genId("u"), name: name};
    profile.name = name;
    state.profile = profile;
    storage_set("golftripos_profile", profile);

    var rec = Object.assign({}, mine || {uid: profile.uid, role: "member", joinedAt: nowIso()}, {name: name, rsvp: f.rsvp || "going"});
    if(email) rec.email = email;
    if(phone) rec.phone = phone;
    if(f.nonGolfer) rec.nonGolfer = true; else delete rec.nonGolfer;
    if(window.__GT_AUTH_UID) rec.authUid = window.__GT_AUTH_UID;
    if(!isRound(trip)){ var tvl = buildTravel(f); if(tvl) rec.travel = tvl; else delete rec.travel; }
    if(mine) members = members.map(function(m){ return m.uid === rec.uid ? rec : m; });
    else members.push(rec);

    var patch = {members: members, hiddenFor: (trip.hiddenFor || []).filter(function(u){ return u !== rec.uid; })};
    if(hc.val !== null){ patch.handicaps = {}; patch.handicaps[rec.uid] = hc.val; }
    if(f.shirt){ patch.swag = {sizes: {}}; patch.swag.sizes[rec.uid] = {shirt: f.shirt}; }
    db.doc("trips/" + trip.id).update(patch).then(function(){
      state.joinForm = null;
      state.welcomeTrip = trip.id;
      openTrip(trip.id, "overview");
      try { window.scrollTo(0, 0); var c = document.querySelector(".content"); if(c) c.scrollTop = 0; } catch(e){}
    }).catch(function(){
      f.saving = false; f.error = "Couldn’t save. Check your connection and try again."; render();
    });
  }
  // ---------- "add to your home screen" guide ----------
  // Step-by-step, for the phone the person is actually on. Shown right after
  // they join, and as a card on the trip until they add it or close it.
  function deviceKind(){
    var ua = navigator.userAgent || "";
    if(/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
    if(/Android/.test(ua)) return "android";
    return "desktop";
  }
  function isStandaloneApp(){
    try { return !!(window.navigator.standalone || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches)); } catch(e){ return false; }
  }
  // Links opened inside Gmail, Facebook, Instagram, LinkedIn and similar apps
  // load in that app's own browser, which can't add to the Home Screen and
  // forgets the sign-in. Spot it and send people to Safari or Chrome.
  function inAppBrowser(){
    var ua = navigator.userAgent || "";
    if(/FBAN|FBAV|FB_IAB|Instagram|LinkedInApp|Snapchat|Line\/|MicroMessenger|Twitter|GSA\/|Pinterest/i.test(ua)) return true;
    if(/iPhone|iPad|iPod/.test(ua) && !/Safari\//.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua) && !isStandaloneApp()) return true;
    if(/Android/.test(ua) && /; wv\)/.test(ua)) return true;
    return false;
  }
  function copyCurrentLink(){
    var url = window.location.href;
    var done = function(){ state.linkCopiedHere = true; render(); setTimeout(function(){ state.linkCopiedHere = false; render(); }, 2000); };
    try { navigator.clipboard.writeText(url).then(done).catch(function(){ fallbackCopy(url, done); }); } catch(e){ fallbackCopy(url, done); }
  }
  function inAppBanner(){
    if(!inAppBrowser()) return "";
    var ios = deviceKind() === "ios";
    return '<div class="card col inapp-card" style="gap:8px;border:2px solid var(--accent);">' +
      '<div style="font:800 15px Inter;">Open this in ' + (ios ? 'Safari' : 'Chrome') + ' first</div>' +
      '<div style="font:500 13px/1.5 Inter;">You opened your link inside another app, which can\u2019t save GolfTripOS to your home screen. Tap <b>' + (ios ? '\u22ef or the compass icon' : '\u22ee') + '</b> and choose <b>Open in ' + (ios ? 'Safari' : 'Chrome') + '</b>. Or copy the link and paste it into ' + (ios ? 'Safari' : 'Chrome') + '.</div>' +
      '<button class="btn btn-secondary btn-sm" style="align-self:flex-start;" onclick="__gt.copyCurrentLink()">' + (state.linkCopiedHere ? 'Link copied' : 'Copy my link') + '</button>' +
      '</div>';
  }
  function homeScreenSteps(){
    var kind = deviceKind();
    var step = function(n, html){ return '<div class="row" style="gap:10px;align-items:flex-start;"><div style="flex:0 0 22px;height:22px;border-radius:11px;background:var(--accent);color:#fff;font:800 12px/22px Inter;text-align:center;">' + n + '</div><div style="flex:1;font:500 13px/1.5 Inter;">' + html + '</div></div>'; };
    if(kind === "ios") return '<div class="col" style="gap:8px;">' +
      step(1, 'Use <b>Safari</b> or <b>Chrome</b>. If this opened inside Gmail, Facebook or another app, tap <b>⋯</b> and choose <b>Open in Safari</b> first.') +
      step(2, 'Tap the <b>Share</b> button (the square with an arrow ⬆︎). In Safari it\u2019s at the bottom, or under <b>⋯</b>; in Chrome it\u2019s at the top right.') +
      step(3, 'Tap <b>Add to Home Screen</b>. If you see <b>Open as Web App</b>, leave it on. Then tap <b>Add</b>.') +
      step(4, 'Open GolfTripOS from the new icon. You\u2019ll already be signed in to your trip.') + '</div>';
    if(kind === "android") return '<div class="col" style="gap:8px;">' +
      (window.__gtInstallPrompt ? '<button class="btn btn-primary btn-sm" style="align-self:flex-start;" onclick="__gt.installApp()">Install GolfTripOS</button><div style="font:500 12px Inter;color:var(--text-tertiary);">Or do it by hand:</div>' : '') +
      step(1, 'Open this page in <b>Chrome</b> (or Samsung Internet). If you\u2019re inside Gmail or another app, tap <b>⋮</b> and choose <b>Open in Chrome</b>.') +
      step(2, 'Tap the <b>⋮</b> menu in the top right.') +
      step(3, 'Tap <b>Add to Home screen</b> (or <b>Install app</b>), then <b>Add</b>.') +
      step(4, 'Open GolfTripOS from the new icon on your home screen.') + '</div>';
    return '<div style="font:500 13px/1.5 Inter;">Open <b>golftripos.com</b> on your phone and you’ll get step-by-step instructions to put it on your home screen. On iPhone use Safari, on Android use Chrome.</div>';
  }
  function installApp(){
    var p = window.__gtInstallPrompt; if(!p) return;
    p.prompt();
    (p.userChoice || Promise.resolve()).then(function(){ window.__gtInstallPrompt = null; render(); });
  }
  function homeScreenCard(trip){
    if(isStandaloneApp() || deviceKind() === "desktop" || !window.__GT_BETA) return "";
    if(state.welcomeTrip === trip.id) return "";
    if(storage_get("golftripos_hs_dismissed")) return "";
    return '<div class="card col" style="gap:10px;">' +
      '<div class="between"><div style="font:800 15px Inter;">📲 Put GolfTripOS on your home screen</div>' +
        '<button class="iconbtn" onclick="__gt.dismissHomeScreen()" aria-label="Dismiss">✕</button></div>' +
      '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);">One tap to your trips, scorecard and plan-change alerts. No app store needed.</div>' +
      homeScreenSteps() + '</div>';
  }
  function dismissHomeScreen(){ storage_set("golftripos_hs_dismissed", true); render(); }
  function dismissWelcome(){ state.welcomeTrip = null; render(); }
  function welcomeCard(trip){
    if(state.welcomeTrip !== trip.id) return "";
    var me = myMemberRecord(trip);
    var out = me && me.rsvp === "out";
    return '<div class="card welcome-card">' +
      '<div class="between"><div style="font:800 15px Inter;">' + (out ? 'Thanks for letting the group know' : 'You’re on the trip!') + '</div>' +
        '<button class="iconbtn" onclick="__gt.dismissWelcome()" aria-label="Dismiss">✕</button></div>' +
      '<div style="font:500 13px/1.5 Inter;color:var(--text-secondary);">' + (out ? 'You can change your answer anytime from Members.' : 'Your details are saved. Keep the trip one tap away:') + '</div>' +
      (out || isStandaloneApp() ? '' : '<div style="font:800 13px Inter;margin-top:2px;">Add it to your home screen</div>' + homeScreenSteps()) +
      (!out && !isRound(trip) && me && !(me.travel && me.travel.mode) ? '<div class="row" style="gap:10px;align-items:center;"><div style="flex:1;font:500 12.5px/1.45 Inter;color:var(--text-secondary);">No flight yet? Add it whenever you book.</div><button class="btn btn-secondary btn-sm" onclick="__gt.openJoin(\'' + trip.id + '\')">Add my flight</button></div>' : '') +
      '</div>';
  }
  function renderJoin(){
    var trip = state.currentTrip;
    if(trip === undefined) return renderTripNotFound();
    if(trip && state.joinSkipIfJoined){
      state.joinSkipIfJoined = false;
      var already = myMemberRecord(trip);
      if(already && already.authUid && already.rsvp && already.rsvp !== "pending"){
        setTimeout(function(){ state.joinForm = null; openTrip(trip.id, "overview"); }, 0);
        return '<div class="shell">' + header("YOU\u2019RE INVITED", trip.name, {showBack: false}) + '<div class="content"></div></div>';
      }
    }
    if(!trip) return '<div class="shell">' + header("YOU’RE INVITED", "Loading…", {showBack: true, backFn: "goHome"}) + '<div class="content"></div></div>';
    var f = state.joinForm || (state.joinForm = {rsvp: "going", shirt: ""});
    var me = myMemberRecord(trip);
    var prof = state.profile || {};
    var hcNow = me ? getHcp(trip, me.uid) : null;
    var shirtNow = me ? (((tripSwag(trip).sizes || {})[me.uid] || {}).shirt || "") : "";
    if(f.name === undefined) f.name = prof.name || "";
    if(f.email === undefined) f.email = (me && me.email) || "";
    if(f.phone === undefined) f.phone = (me && me.phone) || "";
    if(f.hcp === undefined) f.hcp = hcNow === null || hcNow === undefined ? "" : (hcNow < 0 ? "+" + (-hcNow) : String(hcNow));
    if(!f.shirt && shirtNow) f.shirt = shirtNow;
    if(me && me.rsvp && !f.rsvpTouched && f.rsvp === "going" && me.rsvp !== "going" && me.rsvp !== "pending") f.rsvp = me.rsvp;
    if(!f.tv) f.tv = travelDefaults(trip, me);

    var org = (trip.members || []).filter(function(m){ return m.role === "organizer"; })[0];
    var going = (trip.members || []).filter(function(m){ return (m.rsvp || "going") === "going"; });
    var dates = trip.startDate ? fmtDateRange(trip.startDate, trip.endDate) : "Dates TBD";
    var itin = (trip.itinerary || []).slice(0, 4).map(function(d){
      var items = sortItemsByTime(d.items || []).filter(function(i){ return i.category !== "lodging"; }).slice(0, 3);
      return '<div class="join-day"><div class="join-day-h">' + esc(d.label) + '</div>' +
        (items.length ? items.map(function(i){
          return '<div class="row" style="gap:10px;padding:3px 0;"><div class="item-time" style="min-width:58px;">' + esc(itemTimeLabel(i.time)) + '</div><div style="font:600 13.5px Inter;min-width:0;">' + (i.what ? esc(i.what) + ' · ' : '') + renderItemTitle(i) + '</div></div>';
        }).join("") : '<div style="font:500 12.5px Inter;color:var(--text-tertiary);">Still being planned</div>') +
      '</div>';
    }).join("");
    var seg = function(v, label){
      return '<button type="button" class="' + (f.rsvp === v ? 'on' : '') + '" onclick="__gt.setJoinRsvp(\'' + v + '\')">' + label + '</button>';
    };
    var chips = JOIN_SHIRTS.map(function(s){
      return '<button type="button" class="join-chip' + (f.shirt === s ? ' on' : '') + '" onclick="__gt.setJoinShirt(\'' + s + '\')">' + s + '</button>';
    }).join("");
    return '<div class="shell">' +
      header("YOU’RE INVITED", trip.name, {showBack: true, backFn: "goHome"}) +
      '<div class="content">' +
        '<div class="hero">' + tripCoverHero(trip).replace(/<button class="cover-btn"[\s\S]*?<\/button>/, "") +
          '<div class="hero-eyebrow">' + (org ? esc(firstName(org.name).toUpperCase()) + ' INVITED YOU' : 'YOU’RE INVITED') + '</div>' +
          '<div class="hero-num" style="font-size:26px;">' + esc(trip.name) + '</div>' +
          '<div class="row" style="color:var(--text-inverse-dim);">' + ICONS.pin + '<span class="hero-sub">' + esc(normalizeDestination(trip.destination) || "Destination TBD") + ' · ' + esc(dates) + '</span></div>' +
        '</div>' +
        (going.length ? '<div style="font:600 13px Inter;color:var(--text-secondary);">' + esc(going.map(function(m){ return firstName(m.name); }).join(", ")) + (going.length === 1 ? ' is' : ' are') + ' in so far</div>' : '') +
        (itin ? '<div class="col" style="gap:8px;"><div class="section-label">The plan so far</div><div class="card col" style="gap:10px;">' + itin + '</div></div>' : '') +
        inviteBanner(trip) +
        inAppBanner() +
        '<form class="col" style="gap:14px;" onsubmit="__gt.submitJoin(event)">' +
          '<div class="section-label">Your details</div>' +
          '<div class="col"><label class="flabel">Are you in?</label><div class="miniseg join-seg">' + seg("going", "I’m in") + seg("maybe", "Maybe") + seg("out", "Can’t go") + '</div></div>' +
          '<div class="col"><label class="flabel" for="join-name">Your name</label><input class="field" id="join-name" autocomplete="name" placeholder="First and last name" value="' + esc(f.name) + '"></div>' +
          (isRound(trip) ? '' : nonGolferToggle("join-nongolf", f.nonGolfer === undefined ? !!(me && me.nonGolfer) : !!f.nonGolfer, "join-hcpwrap")) +
          '<div class="row" style="gap:10px;">' +
            '<div class="col" style="flex:1;min-width:0;"><label class="flabel" for="join-phone">Mobile phone</label><input class="field" id="join-phone" type="tel" autocomplete="tel" placeholder="(555) 555-5555" value="' + esc(f.phone) + '"></div>' +
            '<div id="join-hcpwrap" class="col" style="flex:1;min-width:0;' + ((f.nonGolfer === undefined ? !!(me && me.nonGolfer) : !!f.nonGolfer) ? 'display:none;' : '') + '"><label class="flabel" for="join-hcp">Handicap</label><input class="field" id="join-hcp" inputmode="decimal" placeholder="e.g. 12.4" value="' + esc(f.hcp) + '"></div>' +
          '</div>' +
          '<div class="col"><label class="flabel" for="join-email">Email</label><input class="field" id="join-email" type="email" autocomplete="email" placeholder="you@email.com" value="' + esc(f.email) + '"></div>' +
          '<div class="col"><label class="flabel">Shirt size</label><div class="join-chips">' + chips + '</div></div>' +
          (isRound(trip) ? '' : renderTravelFields(trip, f)) +
          (f.error ? '<div class="banner banner-danger">' + esc(f.error) + '</div>' : '') +
          '<button type="submit" class="btn btn-primary btn-block"' + (f.saving ? ' disabled' : '') + '>' + (f.saving ? 'Saving…' : (me ? 'Update my details' : 'Save and join the trip')) + '</button>' +
          '<div style="font:500 11.5px/1.45 Inter;color:var(--text-tertiary);text-align:center;">Your phone and email are only shared with people on this trip. Handicap sets your strokes on the scorecard; shirt size goes on the trip swag order.</div>' +
        '</form>' +
      '</div></div>';
  }

  // ---------- invite by email ----------
  // Members tab card: name + email (+ optional note) -> adds them to the
  // member list as "Pending" (so their RSVP claims that spot) and emails the
  // invite through the beta's send-invite function (Resend).
  // The form (and its "Invite sent" note) belongs to one trip, so it never
  // carries over when you open a different trip.
  function inviteFormFor(trip){
    var f = state.inviteForm;
    if(!f || !trip || f.tripId !== trip.id) f = state.inviteForm = {tripId: trip ? trip.id : null};
    return f;
  }
  function captureInviteForm(){
    var f = inviteFormFor(state.currentTrip);
    ["name", "email", "note"].forEach(function(k){ var el = document.getElementById("inv-" + k); if(el) f[k] = el.value; });
    return f;
  }
  function sendInvite(){
    var trip = state.currentTrip, db = getDb(); if(!trip || !db) return;
    var f = captureInviteForm();
    var name = String(f.name || "").trim(), email = String(f.email || "").trim().toLowerCase();
    f.result = null;
    if(!name){ f.error = "Add their name."; render(); return; }
    if(!isFullName(name)){ f.error = "Add their first and last name."; render(); return; }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ f.error = "Add a valid email address."; render(); return; }
    if(!window.__gtSendInvite){ f.error = "Email invites work in the GolfTripOS app (golftripos.com), not this preview."; render(); return; }
    if(!state.profile){ requireName("generic"); return; }
    f.error = null; f.sending = true; render();
    var members = (trip.members || []).slice();
    var existing = members.filter(function(m){ return (m.email || "").toLowerCase() === email || sameName(m.name, name); })[0];
    var target = existing || {uid: genId("guest"), name: name, email: email, role: "member", rsvp: "pending", invitedBy: state.profile.name, joinedAt: nowIso()};
    // Put them on the list first so they have their own personal link,
    // then email that link (not a shared trip link).
    var addStep = existing ? Promise.resolve() : db.doc("trips/" + trip.id).update({members: ((state.currentTrip && state.currentTrip.id === trip.id ? state.currentTrip.members : members) || []).concat([target])});
    addStep.then(function(){
      return window.__gtMemberInvite ? window.__gtMemberInvite.code(trip.id, target.uid, false).catch(function(){ return null; }) : null;
    }).then(function(code){
      return window.__gtSendInvite({tripId: trip.id, toEmail: email, toName: name, inviterName: state.profile.name, note: String(f.note || "").trim(), inviteCode: code || undefined});
    }).then(function(){
      state.inviteForm = {tripId: trip.id, result: "Invite sent to " + name + " (" + email + ") for " + (trip.name || "this trip") + ", with their own personal link."};
      render();
    }).catch(function(err){
      f.sending = false; f.error = (err && err.message) || "Couldn’t send the invite."; render();
    });
  }
  // ---------- personal invite links ----------
  // Every player gets their own link: ?trip=<id>&step=details&i=<code>.
  // Opening it puts that phone on the trip AS that player, so nobody picks
  // their name off a list and two people can't end up in the same spot.
  // Codes live server-side (member_invites); the organizer can reset one.
  function personalLinkUrl(trip, code, extra){
    var origin = "";
    try { origin = window.location.origin; } catch(e){}
    if(!/^https?:\/\//.test(origin || "") || /claude|localhost|127\.0\.0\.1/.test(origin)) origin = "https://golftripos.com";
    return origin + "/?trip=" + encodeURIComponent(trip.id) + "&step=details&i=" + encodeURIComponent(code) + (extra || "");
  }
  function canSendLinkTo(trip, m){
    var me = myUid();
    if(!trip || !m || !me || m.uid === me) return false;
    if(!(trip.members || []).some(function(x){ return x.uid === me; })) return false;
    return !memberJoined(m) || isTripOrganizer(trip);
  }
  function openPlayerLink(uid, reset){
    var trip = state.currentTrip; if(!trip) return;
    if(!memberByUid(trip, uid)) return;
    state.playerLink = {uid: uid, busy: true, copied: false};
    render();
    if(!window.__gtMemberInvite){ state.playerLink = {uid: uid, err: "Personal links work in the GolfTripOS app (golftripos.com), not this preview."}; render(); return; }
    window.__gtMemberInvite.code(trip.id, uid, !!reset).then(function(code){
      if(!state.playerLink || state.playerLink.uid !== uid) return;
      state.playerLink = {uid: uid, code: code, wasReset: !!reset}; render();
    }, function(e){
      if(!state.playerLink || state.playerLink.uid !== uid) return;
      var msg = (e && e.message) || "";
      if(/function|does not exist|schema cache/i.test(msg)) msg = "Personal links aren’t switched on yet. Try again in a few minutes.";
      state.playerLink = {uid: uid, err: msg || "Couldn’t make the link. Try again."}; render();
    });
  }
  function closePlayerLink(){ state.playerLink = null; render(); }
  function askResetPlayerLink(){ if(state.playerLink){ state.playerLink.confirmReset = true; render(); } }
  function playerLinkMessage(trip, m, url){
    return "Hey " + firstName(m.name) + ", here’s your link for " + (trip.name || "the trip") + ". It’s just for you, so don’t forward it: " + url;
  }
  function copyPlayerLink(){
    var trip = state.currentTrip, pl = state.playerLink; if(!trip || !pl || !pl.code) return;
    var url = personalLinkUrl(trip, pl.code);
    var done = function(){ if(state.playerLink){ state.playerLink.copied = true; render(); setTimeout(function(){ if(state.playerLink){ state.playerLink.copied = false; render(); } }, 1800); } };
    try { navigator.clipboard.writeText(url).then(done).catch(function(){ fallbackCopy(url, done); }); } catch(e){ fallbackCopy(url, done); }
  }
  function sharePlayerLink(){
    var trip = state.currentTrip, pl = state.playerLink; if(!trip || !pl || !pl.code) return;
    var m = memberByUid(trip, pl.uid); if(!m) return;
    var url = personalLinkUrl(trip, pl.code);
    try { navigator.share({title: trip.name || "GolfTripOS", text: playerLinkMessage(trip, m, "").replace(/:\s*$/, ":"), url: url}).catch(function(){}); } catch(e){ copyPlayerLink(); }
  }
  function renderPlayerLinkModal(){
    var trip = state.currentTrip, pl = state.playerLink;
    if(!trip || !pl) return "";
    var m = memberByUid(trip, pl.uid); if(!m) return "";
    var fn = firstName(m.name), body;
    if(pl.busy) body = '<div class="modal-sub">Making ' + esc(fn) + '’s link…</div>';
    else if(pl.err) body = '<div class="banner banner-danger">' + esc(pl.err) + '</div>';
    else {
      var url = personalLinkUrl(trip, pl.code);
      var msg = playerLinkMessage(trip, m, url);
      var phone = (m.phone || "").replace(/[^\d+]/g, "");
      var btns = '<a class="btn btn-primary" style="flex:1;text-decoration:none;" href="sms:' + esc(phone) + '?&body=' + esc(encodeURIComponent(msg)) + '">Text it</a>' +
        (m.email ? '<a class="btn btn-secondary" style="flex:1;text-decoration:none;" href="mailto:' + esc(m.email) + '?subject=' + esc(encodeURIComponent("Your link for " + (trip.name || "the trip"))) + '&body=' + esc(encodeURIComponent(msg)) + '">Email it</a>' : '') +
        (typeof navigator !== "undefined" && navigator.share ? '<button class="btn btn-secondary" style="flex:1;" onclick="__gt.sharePlayerLink()">Share…</button>' : '');
      body = (pl.wasReset ? '<div class="banner">New link made. ' + esc(fn) + '’s old link no longer works.</div>' : '') +
        '<div class="modal-sub">This link is only for <b>' + esc(m.name) + '</b>. Opening it signs that phone in as ' + esc(fn) + ', so send it to ' + esc(fn) + ' directly, not in the group chat.</div>' +
        '<div class="linkrow"><input class="field" readonly value="' + esc(url) + '" onclick="this.select()">' +
          '<button class="btn btn-secondary btn-sm" onclick="__gt.copyPlayerLink()" aria-label="Copy link">' + ICONS.link + '</button></div>' +
        (pl.copied ? '<div class="copied">Link copied</div>' : '') +
        '<div class="row" style="gap:8px;flex-wrap:wrap;">' + btns + '</div>' +
        (memberJoined(m) ? '<div style="font:500 12px/1.45 Inter;color:var(--text-tertiary);">' + esc(fn) + ' already joined. This same link also signs ' + esc(fn) + ' in on a new phone or iPad.</div>' : '') +
        (isTripOrganizer(trip) ? (pl.confirmReset
          ? '<div class="banner banner-danger" style="font-size:12.5px;">Make a new link? The one you sent ' + esc(fn) + ' will stop working (phones already signed in stay signed in).</div>' +
            '<div class="row" style="gap:8px;"><button class="btn btn-danger" style="flex:1;" onclick="__gt.openPlayerLink(\'' + m.uid + '\', true)">Yes, new link</button><button class="btn btn-secondary" style="flex:1;" onclick="__gt.openPlayerLink(\'' + m.uid + '\')">Keep it</button></div>'
          : '<button class="btn-ghost" style="align-self:flex-start;padding:2px 0;font:600 12px Inter;border:none;" onclick="__gt.askResetPlayerLink()">Sent it to the wrong person? Make a new link</button>') : '');
    }
    return '<div class="overlay" onclick="if(event.target===this)__gt.closePlayerLink()"><div class="modal col" style="gap:12px;" role="dialog" aria-modal="true" aria-label="Personal link">' +
      '<div class="between"><div class="modal-title">' + esc(fn) + '’s personal link</div><button class="iconbtn" onclick="__gt.closePlayerLink()" aria-label="Close">✕</button></div>' +
      body + '</div></div>';
  }
  // Arriving on a personal link: the adapter already put this phone on the
  // trip (window.__GT_INVITE = {trip, uid, name} | {bad} | {gone}). Become
  // that player, unless this phone is already someone else; then ask.
  function applyInviteRedeem(){
    var inv = window.__GT_INVITE;
    if(!inv || inv.applied) return;
    inv.applied = true;
    if(inv.bad || inv.gone || !inv.uid){ state.inviteNote = {bad: !!inv.bad, gone: !!inv.gone, msg: inv.msg || ""}; return; }
    var p = state.profile;
    if(!p || !p.uid || p.uid === inv.uid) adoptInvite(inv);
    else state.inviteAsk = {trip: inv.trip, uid: inv.uid, name: inv.name, mine: p.name || ""};
  }
  function adoptInvite(inv){
    state.profile = {uid: inv.uid, name: inv.name || (state.profile && state.profile.name) || ""};
    storage_set("golftripos_profile", state.profile);
    state.inviteNote = {trip: inv.trip, name: inv.name};
    if(state.joinForm) state.joinForm.name = undefined;
  }
  function inviteAnswer(isThem){
    var a = state.inviteAsk; if(!a) return;
    state.inviteAsk = null;
    if(isThem) adoptInvite(a);
    render();
  }
  function renderInviteAskModal(){
    var a = state.inviteAsk; if(!a) return "";
    var fn = firstName(a.name);
    return '<div class="overlay"><div class="modal col" style="gap:12px;" role="dialog" aria-modal="true" aria-label="Whose link is this">' +
      '<div class="modal-title">This link is for ' + esc(a.name) + '</div>' +
      '<div class="modal-sub">This phone is set up as <b>' + esc(a.mine || "someone else") + '</b>. Are you ' + esc(fn) + '?</div>' +
      '<button class="btn btn-primary" onclick="__gt.inviteAnswer(true)">Yes, I’m ' + esc(fn) + '</button>' +
      '<button class="btn btn-secondary" onclick="__gt.inviteAnswer(false)">No, keep me as ' + esc(firstName(a.mine) || "me") + '</button>' +
      '</div></div>';
  }
  function inviteBanner(trip){
    var n = state.inviteNote; if(!n) return "";
    if(n.bad) return '<div class="banner banner-danger">' + esc(n.msg || "This personal link doesn’t work anymore. Ask the organizer to send you a new one.") + '</div>';
    if(n.gone) return '<div class="banner banner-danger">This link was for someone who’s no longer on the trip. Ask the organizer for your own link.</div>';
    if(trip && n.trip === trip.id && n.name) return '<div class="banner">Hi ' + esc(firstName(n.name)) + ', this is your personal link. Fill in your details below and you’re set.</div>';
    return "";
  }
  function renderInviteByEmail(trip){
    var f = inviteFormFor(trip);
    return '<div class="card col" style="gap:10px;">' +
      '<div style="font:800 15px Inter;">Invite by email</div>' +
      '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);">They get the trip plan and a link to say they’re in and add their phone, handicap and shirt size. They show as Pending until they answer.</div>' +
      '<div class="row" style="gap:8px;">' +
        '<input class="field" style="flex:1;min-width:0;" id="inv-name" placeholder="First and last name" autocomplete="off" value="' + esc(f.name || "") + '">' +
        '<input class="field" style="flex:1.3;min-width:0;" id="inv-email" type="email" placeholder="Their email" autocomplete="off" value="' + esc(f.email || "") + '">' +
      '</div>' +
      '<textarea class="field" id="inv-note" rows="2" placeholder="Add a personal note (optional)">' + esc(f.note || "") + '</textarea>' +
      (f.error ? '<div class="banner banner-danger">' + esc(f.error) + '</div>' : '') +
      (f.result ? '<div class="banner">' + esc(f.result) + '</div>' : '') +
      '<button class="btn btn-primary btn-block" onclick="__gt.sendInvite()"' + (f.sending ? ' disabled' : '') + '>' + (f.sending ? 'Sending…' : 'Send invite') + '</button>' +
      '</div>';
  }

  // ---------- single round (no trip) ----------
  // "Play a round" from the home screen: pick a course, the date, who's
  // playing (with handicaps) and any games + stakes, then go straight to the
  // live scorecard. Stored like a one-day trip with kind:"round" so the
  // scorecard, games, money, leaderboard, chat and photos all just work.
  function todayLocalIso(){
    var d = new Date();
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function isRound(trip){ return !!(trip && trip.kind === "round"); }
  function allKnownCourses(){
    var seen = {}, out = [];
    Object.keys(HOLE_DATA).forEach(function(n){ if(!seen[n]){ seen[n] = 1; out.push(n); } });
    COURSE_DIRECTORIES.forEach(function(e){ (e.courses || []).forEach(function(c){ if(!seen[c.name]){ seen[c.name] = 1; out.push(c.name); } }); });
    return out;
  }
  function courseUrlFor(name){
    for(var i = 0; i < COURSE_DIRECTORIES.length; i++){
      var hit = (COURSE_DIRECTORIES[i].courses || []).filter(function(c){ return c.name === name; })[0];
      if(hit) return hit.url;
    }
    return "";
  }
  function showRoundCreate(){
    if(!state.profile){ requireName("round"); return; }
    state.view = "round";
    state.cc = {target: "draft", q: "", results: null};
    state.roundDraft = {course: "", card: null, date: todayLocalIso(), time: "", players: [{name: state.profile.name, hcp: "", me: true}, {name: "", hcp: ""}], games: [], stakes: {}, error: null, saving: false};
    render();
    try { window.scrollTo(0, 0); } catch(e){}
  }
  function captureRoundDraft(){
    var r = state.roundDraft; if(!r) return;
    r.error = null;
    var c = document.getElementById("rd-course"); if(c) r.course = c.value;
    var dt = document.getElementById("rd-date"); if(dt) r.date = dt.value;
    var tm = document.getElementById("rd-time"); if(tm) r.time = tm.value;
    r.players.forEach(function(p, i){
      var n = document.getElementById("rd-pn-" + i); if(n) p.name = n.value;
      var h = document.getElementById("rd-ph-" + i); if(h) p.hcp = h.value;
    });
    r.games.forEach(function(g){ var s = document.getElementById("rd-stake-" + g); if(s) r.stakes[g] = s.value; });
  }
  function addRoundPlayer(){ captureRoundDraft(); if(state.roundDraft.players.length < 8) state.roundDraft.players.push({name: "", hcp: ""}); render(); }
  function removeRoundPlayer(i){ captureRoundDraft(); var p = state.roundDraft.players; if(p[i] && !p[i].me) p.splice(i, 1); render(); }
  function toggleRoundGame(id){
    captureRoundDraft();
    var g = state.roundDraft.games, k = g.indexOf(id);
    if(k === -1) g.push(id); else g.splice(k, 1);
    render();
  }
  function fmtTimeInput(v){
    var m = String(v || "").match(/^(\d{1,2}):(\d{2})/); if(!m) return "";
    var h = +m[1], ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12;
    return h + ":" + m[2] + " " + ap;
  }
  function startRound(){
    captureRoundDraft();
    var r = state.roundDraft, db = getDb();
    var course = String(r.course || "").trim();
    if(!course){ r.error = "Pick or type the course you’re playing."; render(); return; }
    var players = r.players.filter(function(p){ return String(p.name || "").trim(); });
    if(!players.length){ r.error = "Add at least one player."; render(); return; }
    var short = players.filter(function(p){ return !isFullName(p.name); })[0];
    if(short){ r.error = "Add a first and last name for " + String(short.name).trim() + "."; render(); return; }
    var bad = players.filter(function(p){ return !parseHcpInput(p.hcp).ok; })[0];
    if(bad){ r.error = "Handicap for " + bad.name + " should be a number like 12.4 (use + for plus)."; render(); return; }
    if(!db){ r.error = "Couldn’t connect. Check your connection and try again."; render(); return; }
    r.error = null; r.saving = true; render();
    var dayId = genId("day");
    var members = [], handicaps = {};
    players.forEach(function(p){
      var uid = p.me ? state.profile.uid : genId("guest");
      members.push({uid: uid, name: String(p.name).trim(), role: p.me ? "organizer" : "member", rsvp: "going", joinedAt: nowIso()});
      var hc = parseHcpInput(p.hcp); if(hc.val !== null) handicaps[uid] = hc.val;
    });
    var item = {id: genId("item"), time: fmtTimeInput(r.time), title: course, category: "course", done: false};
    var card = r.card && r.card.name === course ? JSON.parse(JSON.stringify(r.card)) : null;
    var url = courseUrlFor(course); if(url) item.url = url;
    var gameDayMap = {}, stakes = {};
    r.games.forEach(function(g){
      gameDayMap[g] = [dayId];
      var amt = parseFloat(String(r.stakes[g] || "").replace(/[^0-9.]/g, ""));
      if(!isNaN(amt) && amt > 0) stakes[g] = amt;
    });
    var dateLabel = r.date ? fmtDate(r.date) : "";
    var payload = {
      kind: "round",
      name: course + (dateLabel ? " · " + dateLabel : ""),
      destination: "",
      startDate: r.date || "", endDate: r.date || "",
      createdAt: nowIso(), createdBy: state.profile.uid,
      itinerary: [{id: dayId, label: "Round", date: r.date || "", items: [item]}],
      members: members,
      handicaps: handicaps,
      selectedGames: r.games.slice(),
      gameDayMap: gameDayMap
    };
    if(Object.keys(stakes).length){ payload.gameStakes = {}; payload.gameStakes[dayId] = stakes; }
    if(card){ payload.courseCards = {}; payload.courseCards[dayId] = card; }
    db.collection("trips").add(payload).then(function(ref){
      state.roundDraft = null; state.cc = null;
      state.autoPlay = {tripId: ref.id, dayId: dayId};
      openTrip(ref.id, "overview");
    }).catch(function(){
      r.saving = false; r.error = "Couldn’t save the round. Please try again."; render();
    });
  }
  function renderRoundCreate(){
    var r = state.roundDraft;
    if(!r){ state.view = "home"; return renderHome(); }
    if(!state.cc || state.cc.target !== "draft") state.cc = {target: "draft", q: r.course || "", results: null};
    var playersHtml = r.players.map(function(p, i){
      return '<div class="row" style="gap:8px;">' +
        '<input class="field" style="flex:1;min-width:0;" id="rd-pn-' + i + '" placeholder="' + (p.me ? "You" : "First and last name") + '" value="' + esc(p.name) + '">' +
        '<input class="field" style="width:76px;flex:0 0 76px;text-align:center;" id="rd-ph-' + i + '" inputmode="decimal" placeholder="HCP" value="' + esc(p.hcp) + '">' +
        (p.me ? '<div style="width:34px;flex:0 0 34px;"></div>' : '<button type="button" class="item-icon-btn danger" style="width:34px;flex:0 0 34px;" onclick="__gt.removeRoundPlayer(' + i + ')" aria-label="Remove player">' + ICONS.trash + '</button>') +
      '</div>';
    }).join("");
    var popular = ["skins", "nassau", "stableford", "matchplay", "bestball", "wolf", "vegas", "snake"];
    var gamesHtml = GOLF_GAMES.filter(function(g){ return popular.indexOf(g.id) !== -1; }).map(function(g){
      var on = r.games.indexOf(g.id) !== -1;
      return '<button type="button" class="join-chip' + (on ? ' on' : '') + '" onclick="__gt.toggleRoundGame(\'' + g.id + '\')">' + esc(g.name) + '</button>';
    }).join("");
    var stakesHtml = r.games.map(function(id){
      var g = GOLF_GAMES.filter(function(x){ return x.id === id; })[0]; if(!g) return "";
      return '<div class="row" style="gap:10px;align-items:center;"><div style="flex:1;font:700 13.5px Inter;">' + esc(g.name) + '</div>' +
        '<div class="row" style="gap:4px;align-items:center;"><span style="font:700 14px Inter;color:var(--text-secondary);">$</span>' +
        '<input class="field" style="width:84px;text-align:center;" id="rd-stake-' + id + '" inputmode="decimal" placeholder="0" value="' + esc(r.stakes[id] || "") + '"></div></div>';
    }).join("");
    return '<div class="shell">' +
      header("PLAY A ROUND", "Quick round", {showBack: true, backFn: "goHome"}) +
      '<div class="content"><div class="col" style="gap:16px;">' +
        '<div style="font:500 13px/1.5 Inter;color:var(--text-secondary);">A regular round with friends: keep score, run a game and settle up. No trip needed.</div>' +
        '<div class="col"><label class="flabel" for="rd-course">Course</label>' +
          '<input class="field" id="rd-course" placeholder="Search any course" autocomplete="off" oninput="__gt.ccInput(this.value)" value="' + esc(r.course) + '">' +
          '<div id="cc-results">' + ccResultsHtml() + '</div>' +
          '<div id="cc-status">' + ccStatusHtml() + '</div></div>' +
        '<div class="row" style="gap:10px;">' +
          '<div class="col" style="flex:1;"><label class="flabel" for="rd-date">Date</label><input class="field" type="date" id="rd-date" value="' + esc(r.date) + '"></div>' +
          '<div class="col" style="flex:1;"><label class="flabel" for="rd-time">Tee time <span style="text-transform:none;letter-spacing:0;font-weight:500;color:var(--text-tertiary);">(optional)</span></label><input class="field" type="time" id="rd-time" value="' + esc(r.time) + '"></div>' +
        '</div>' +
        '<div class="col" style="gap:8px;"><div class="between"><label class="flabel" style="margin:0;">Players &amp; handicaps</label>' +
          (r.players.length < 8 ? '<button type="button" class="btn-ghost" style="border:none;font:700 13px Inter;" onclick="__gt.addRoundPlayer()">' + ICONS.plus + ' Add player</button>' : '') + '</div>' +
          playersHtml +
          '<div style="font:500 11.5px Inter;color:var(--text-tertiary);">Strokes come off the low man by default; you can switch to full handicaps on the scorecard.</div></div>' +
        '<div class="col" style="gap:8px;"><label class="flabel" style="margin:0;">Games <span style="text-transform:none;letter-spacing:0;font-weight:500;color:var(--text-tertiary);">(optional)</span></label>' +
          '<div class="join-chips">' + gamesHtml + '</div>' +
          (stakesHtml ? '<div class="card col" style="gap:8px;"><div style="font:600 12px Inter;color:var(--text-secondary);">Stakes per game (optional)</div>' + stakesHtml + '</div>' : '') +
          '<div style="font:500 11.5px Inter;color:var(--text-tertiary);">More games are in the Golf Games screen once you start.</div></div>' +
        (r.error ? '<div class="banner banner-danger">' + esc(r.error) + '</div>' : '') +
        '<button class="btn btn-primary btn-block" onclick="__gt.startRound()"' + (r.saving ? ' disabled' : '') + '>' + ICONS.flag.replace(/26/g, "20") + (r.saving ? ' Starting…' : ' Start round') + '</button>' +
      '</div></div></div>';
  }
  // Overview for a round: course + date up top, straight to the scorecard,
  // and only the sections that make sense for one round.
  function renderRoundOverview(trip){
    var members = trip.members || [];
    var day = (trip.itinerary || [])[0];
    var course = day ? courseNameForDay(trip, day.id) : "";
    var tile = function(tab, icon, label, sun){
      return '<a class="tile" href="javascript:void(0)" onclick="__gt.setTab(\'' + tab + '\')"><span class="tile-ic' + (sun ? ' sun' : '') + '">' + icon + '</span><div class="tile-label">' + label + '</div></a>';
    };
    var games = day ? gamesForDay(trip, day.id) : [];
    return '<div class="col ov-grid wide" style="gap:16px;">' +
      inAppBanner() +
      welcomeCard(trip) +
      '<div class="hero">' + tripCoverHero(trip) +
        '<div class="hero-eyebrow">ROUND</div>' +
        '<div class="hero-num" style="font-size:26px;">' + esc(course || trip.name) + '</div>' +
        '<div class="row" style="color:var(--text-inverse-dim);"><span class="hero-sub">' + esc(trip.startDate ? fmtDate(trip.startDate) : "") +
          (day && day.items && day.items[0] && day.items[0].time ? ' · ' + esc(itemTimeLabel(day.items[0].time)) : '') +
          ' · ' + members.length + ' player' + (members.length === 1 ? '' : 's') + (games.length ? ' · ' + esc(games.map(function(g){ return g.name; }).join(", ")) : '') + '</span></div>' +
      '</div>' +
      playCta(trip) +
      (day ? cardPrompt(trip, day.id) : '') +
      '<div class="tilegrid">' +
        tile("play", ICONS.flag.replace(/26/g, "20"), "Scorecard") +
        tile("games", ICONS.dice, "Golf Games", true) +
        tile("leaderboard", ICONS.trophy, "Leaderboard", true) +
        tile("members", ICONS.users, "Players (" + members.length + ")") +
        tile("chat", ICONS.chat, "Chat") +
        tile("photos", ICONS.camera, "Photos", true) +
      '</div>' +
      hcpPrompt(trip) +
      recapOverviewCard(trip) +
      premiumFeaturesSection(trip, [settleOverviewCard(trip), budgetOverviewCard(trip)]) +
      tripFooterActions(trip, 'round') +
      '</div>';
  }

  // ---------- travel: flights & rides ----------
  // Each member can add how they're getting there (on the join/details page).
  // Stored on their member record: m.travel = {mode:"fly"|"drive",
  // arrive:{flight, airport, date, time}, depart:{flight, date, time}, seats}.
  // The Members tab lists arrivals by airport and day and flags people who
  // land within 90 minutes of each other so they can share a ride.
  var TRAVEL_IDS = ["arr-flight", "arr-airport", "arr-date", "arr-time", "dep-flight", "dep-date", "dep-time", "seats"];
  function tripAirports(trip){
    var m = marketProfileFor(trip.destination);
    return m ? (m.airports || []).map(function(a){ return a.code.split(" ")[0]; }).filter(function(c){ return /^[A-Z]{3}$/.test(c); }) : [];
  }
  function travelDefaults(trip, me){
    var t = (me && me.travel) || {};
    var a = t.arrive || {}, d = t.depart || {};
    return {
      mode: t.mode || "",
      "arr-flight": a.flight || "", "arr-airport": a.airport || (tripAirports(trip)[0] || ""), "arr-date": a.date || trip.startDate || "", "arr-time": a.time || "",
      "dep-flight": d.flight || "", "dep-date": d.date || trip.endDate || "", "dep-time": d.time || "",
      seats: t.seats ? String(t.seats) : ""
    };
  }
  function captureTravel(f){
    f.tv = f.tv || {};
    TRAVEL_IDS.forEach(function(k){ var el = document.getElementById("join-" + k); if(el) f.tv[k] = el.value; });
  }
  function setJoinMode(v){ captureJoinForm(); var f = state.joinForm; f.tv = f.tv || {}; f.tv.mode = f.tv.mode === v ? "" : v; render(); }
  function buildTravel(f){
    var tv = f.tv || {};
    if(!tv.mode) return null;
    var up = function(s){ return String(s || "").trim().toUpperCase().replace(/\s+/g, " "); };
    if(tv.mode === "drive"){
      var seats = parseInt(tv.seats, 10);
      return {mode: "drive", arrive: {date: tv["arr-date"] || "", time: tv["arr-time"] || ""}, depart: {date: tv["dep-date"] || "", time: tv["dep-time"] || ""}, seats: isNaN(seats) ? 0 : Math.max(0, Math.min(12, seats))};
    }
    return {mode: "fly",
      arrive: {flight: up(tv["arr-flight"]), airport: up(tv["arr-airport"]).slice(0, 4), date: tv["arr-date"] || "", time: tv["arr-time"] || ""},
      depart: {flight: up(tv["dep-flight"]), date: tv["dep-date"] || "", time: tv["dep-time"] || ""}};
  }
  function renderTravelFields(trip, f){
    var tv = f.tv;
    var mode = tv.mode;
    var chip = function(v, label){ return '<button type="button" class="join-chip' + (mode === v ? ' on' : '') + '" onclick="__gt.setJoinMode(\'' + v + '\')">' + label + '</button>'; };
    var inp = function(id, label, type, ph, extra){
      return '<div class="col" style="flex:1;min-width:0;"><label class="flabel" for="join-' + id + '">' + label + '</label><input class="field" id="join-' + id + '" type="' + type + '"' + (ph ? ' placeholder="' + ph + '"' : '') + (extra || '') + ' value="' + esc(tv[id] || "") + '"></div>';
    };
    var airports = tripAirports(trip);
    var body = "";
    if(mode === "fly"){
      body =
        '<div class="travel-leg"><div class="travel-leg-h">✈️ Arriving</div>' +
          '<div class="row" style="gap:10px;">' + inp("arr-flight", "Flight", "text", "e.g. DL 1234", ' autocapitalize="characters"') +
            inp("arr-airport", "Airport", "text", airports[0] || "e.g. MYR", ' list="join-airports" autocapitalize="characters" maxlength="4" style="text-transform:uppercase;"') + '</div>' +
          '<div class="row" style="gap:10px;">' + inp("arr-date", "Date", "date") + inp("arr-time", "Lands at", "time") + '</div>' +
        '</div>' +
        '<div class="travel-leg"><div class="travel-leg-h">🛫 Heading home</div>' +
          inp("dep-flight", "Flight", "text", "e.g. DL 5678", ' autocapitalize="characters"') +
          '<div class="row" style="gap:10px;">' + inp("dep-date", "Date", "date") + inp("dep-time", "Departs at", "time") + '</div>' +
        '</div>' +
        (airports.length ? '<datalist id="join-airports">' + airports.map(function(a){ return '<option value="' + a + '">'; }).join("") + '</datalist>' : '');
    } else if(mode === "drive"){
      body =
        '<div class="travel-leg"><div class="travel-leg-h">🚗 Driving in</div>' +
          '<div class="row" style="gap:10px;">' + inp("arr-date", "Arriving", "date") + inp("arr-time", "Around", "time") + '</div>' +
          '<div class="row" style="gap:10px;">' + inp("dep-date", "Leaving", "date") + inp("seats", "Open seats", "number", "0", ' min="0" max="12" inputmode="numeric"') + '</div>' +
        '</div>';
    }
    return '<div class="col" style="gap:10px;">' +
      '<div class="section-label" style="margin-top:4px;">Travel <span style="text-transform:none;letter-spacing:0;font-weight:500;color:var(--text-tertiary);">(optional)</span></div>' +
      '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);">Add your flight so the group can see who lands when and share rides from the airport. No flight booked yet? Skip this and come back anytime from <b>Members \u2192 Add my flight</b>.</div>' +
      '<div class="join-chips">' + chip("fly", "✈️ Flying") + chip("drive", "🚗 Driving") + '</div>' +
      body + '</div>';
  }
  function minutesOf(date, time){
    if(!date) return null;
    var p = date.split("-").map(Number), t = String(time || "").split(":").map(Number);
    return Date.UTC(p[0], p[1] - 1, p[2], t[0] || 0, t[1] || 0) / 60000;
  }
  function fmtClock(t){
    var m = String(t || "").match(/^(\d{1,2}):(\d{2})/); if(!m) return "";
    var h = +m[1], ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12; return h + ":" + m[2] + " " + ap;
  }
  function renderRidesCard(trip){
    if(isRound(trip)) return "";
    var members = (trip.members || []).filter(function(m){ return m.rsvp !== "out"; });
    var me = myMemberRecord(trip);
    var flyers = members.filter(function(m){ return m.travel && m.travel.mode === "fly" && m.travel.arrive && m.travel.arrive.date; });
    var drivers = members.filter(function(m){ return m.travel && m.travel.mode === "drive"; });
    var noInfo = members.filter(function(m){ return !m.travel || !m.travel.mode; });
    flyers.sort(function(a, b){ return (minutesOf(a.travel.arrive.date, a.travel.arrive.time) || 0) - (minutesOf(b.travel.arrive.date, b.travel.arrive.time) || 0); });
    // Group by airport + day, then mark anyone within 90 minutes of someone else.
    var groups = {}, order = [];
    flyers.forEach(function(m){
      var k = (m.travel.arrive.airport || "Airport TBD") + "|" + m.travel.arrive.date;
      if(!groups[k]){ groups[k] = []; order.push(k); }
      groups[k].push(m);
    });
    var groupsHtml = order.map(function(k){
      var list = groups[k], parts = k.split("|");
      var rows = list.map(function(m, i){
        var t = minutesOf(m.travel.arrive.date, m.travel.arrive.time);
        var buddies = m.travel.arrive.time ? list.filter(function(o){ return o !== m && o.travel.arrive.time && Math.abs(minutesOf(o.travel.arrive.date, o.travel.arrive.time) - t) <= 90; }) : [];
        return '<div class="ride-row' + (buddies.length ? ' match' : '') + '">' +
          '<div class="ride-time">' + esc(fmtClock(m.travel.arrive.time) || "Time TBD") + '</div>' +
          '<div style="flex:1;min-width:0;"><div style="font:700 13.5px Inter;">' + esc(m.name) + (me && me.uid === m.uid ? ' <span style="color:var(--text-tertiary);font-weight:600;">(you)</span>' : '') + '</div>' +
            '<div style="font:500 12px Inter;color:var(--text-secondary);">' + esc(m.travel.arrive.flight || "Flight TBD") +
            (m.travel.depart && m.travel.depart.date ? ' · leaves ' + esc(fmtDate(m.travel.depart.date)) + (m.travel.depart.time ? ' ' + esc(fmtClock(m.travel.depart.time)) : '') : '') + '</div>' +
            (buddies.length ? '<div class="ride-tag">Share a ride with ' + esc(buddies.map(function(b){ return firstName(b.name); }).join(", ")) + '</div>' : '') +
          '</div>' +
          (m.phone && !(me && me.uid === m.uid) ? '<a class="ride-call" href="sms:' + esc(m.phone.replace(/[^\d+]/g, "")) + '" aria-label="Text ' + esc(m.name) + '">' + ICONS.chat + '</a>' : '') +
        '</div>';
      }).join("");
      return '<div class="ride-group"><div class="ride-group-h">' + esc(parts[0]) + ' · ' + esc(fmtDate(parts[1])) + '</div>' + rows + '</div>';
    }).join("");
    var driversHtml = drivers.length ? '<div class="ride-group"><div class="ride-group-h">Driving</div>' + drivers.map(function(m){
      var tr = m.travel, a = tr.arrive || {};
      return '<div class="ride-row"><div class="ride-time">🚗</div><div style="flex:1;min-width:0;"><div style="font:700 13.5px Inter;">' + esc(m.name) + '</div>' +
        '<div style="font:500 12px Inter;color:var(--text-secondary);">' + (a.date ? 'Arrives ' + esc(fmtDate(a.date)) + (a.time ? ' ~' + esc(fmtClock(a.time)) : '') : 'Arrival TBD') + '</div>' +
        (tr.seats ? '<div class="ride-tag">' + tr.seats + ' open seat' + (tr.seats === 1 ? '' : 's') + '</div>' : '') + '</div></div>';
    }).join("") + '</div>' : '';
    var mine = me && me.travel && me.travel.mode;
    return '<div class="card col" style="gap:10px;">' +
      '<div class="between"><div style="font:800 15px Inter;">Flights &amp; rides</div>' +
        (flyers.length || drivers.length ? '<button class="cc-link" onclick="__gt.openArrivals(\'arrive\')">Timeline ›</button>' : '') +
        (me ? '<button class="btn btn-secondary btn-sm" onclick="__gt.openJoin(\'' + trip.id + '\')">' + (mine ? 'Edit my travel' : 'Add my flight') + '</button>' : '') + '</div>' +
      (flyers.length || drivers.length ? groupsHtml + driversHtml
        : '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);">No one has added travel yet. Add your flight so the group can plan rides from the airport.</div>') +
      (noInfo.length && (flyers.length || drivers.length) ? '<div style="font:500 11.5px Inter;color:var(--text-tertiary);">Still need travel from: ' + esc(noInfo.map(function(m){ return firstName(m.name); }).join(", ")) + '</div>' : '') +
      '</div>';
  }

  // ---------- Ryder Cup–style team format ----------
  // Suggested on any trip with 3+ rounds. Two captains, a draft (captains
  // alternate picks, ideally on night one over dinner), a format for each
  // round, and a running team score. Stored at trip.cup:
  //   {captains:{a,b}, names:{a,b}, first:"a"|"b", picks:[{uid,team}],
  //    formats:{dayId:fmt}, points:{dayId:{a,b}}, dismissed:bool}
  var CUP_FORMATS = [
    {id: "fourball", name: "Four-ball (best ball)", short: "Best ball", team: true,
      how: "2 vs 2. Everyone plays his own ball; the better score on each pair counts. Match play, 1 point per match."},
    {id: "scramble", name: "Scramble", short: "Scramble", team: true,
      how: "2 vs 2. Both hit, pick the best shot, both play from there. Quick and social. 1 point per match."},
    {id: "foursomes", name: "Alternate shot (foursomes)", short: "Alt shot", team: true,
      how: "2 vs 2, one ball per pair, partners alternate shots and tee off on alternate holes. The real pressure format. 1 point per match."},
    {id: "singles", name: "Singles", short: "Singles", team: false,
      how: "1 vs 1 match play. Captains send out their order, every match is worth 1 point. Usually the last day decides it."}
  ];
  function cupFormat(id){ return CUP_FORMATS.filter(function(f){ return f.id === id; })[0] || CUP_FORMATS[0]; }
  function roundDays(trip){
    return (trip.itinerary || []).filter(function(d){ return !!courseNameForDay(trip, d.id); });
  }
  function cupEligible(trip){ return !isRound(trip) && roundDays(trip).length >= 3; }
  // Trip Recap needs at least one round with a resolved course to have
  // anything to recap — far less restrictive than the Ryder Cup's 3+.
  function recapEligible(trip){ return roundDays(trip).length >= 1; }
  function tripCup(trip){ return trip.cup || {}; }
  function cupStarted(trip){ var c = tripCup(trip); return !!(c.captains && c.captains.a && c.captains.b); }
  function cupRosters(trip){
    var c = tripCup(trip), r = {a: [], b: []};
    if(c.captains){ if(c.captains.a) r.a.push(c.captains.a); if(c.captains.b) r.b.push(c.captains.b); }
    (c.picks || []).forEach(function(p){ if(r[p.team] && r[p.team].indexOf(p.uid) === -1) r[p.team].push(p.uid); });
    return r;
  }
  function cupTeamName(trip, t){
    var c = tripCup(trip), n = c.names && c.names[t];
    if(n) return n;
    var cap = c.captains && memberByUid(trip, c.captains[t]);
    return cap ? "Team " + firstName(cap.name) : (t === "a" ? "Team 1" : "Team 2");
  }
  function cupPool(trip){
    var r = cupRosters(trip), taken = r.a.concat(r.b);
    return golfers(trip).filter(function(m){ return m.rsvp !== "out" && taken.indexOf(m.uid) === -1; });
  }
  function cupOnClock(trip){
    var c = tripCup(trip), n = (c.picks || []).length, first = c.first || "a";
    return n % 2 === 0 ? first : (first === "a" ? "b" : "a");
  }
  function defaultFormat(i, n){
    if(i === n - 1) return "singles";
    if(i === 0) return "fourball";
    return i % 2 === 1 ? "scramble" : "foursomes";
  }
  function cupFormatFor(trip, dayId){
    var c = tripCup(trip), days = roundDays(trip);
    var idx = days.map(function(d){ return d.id; }).indexOf(dayId);
    return (c.formats && c.formats[dayId]) || defaultFormat(Math.max(0, idx), days.length);
  }
  function cupPointsAvailable(trip, dayId){
    var r = cupRosters(trip), size = Math.min(r.a.length, r.b.length);
    if(!size) return 0;
    return cupFormat(cupFormatFor(trip, dayId)).team ? Math.floor(size / 2) || 1 : size;
  }
  function cupTotals(trip){
    var c = tripCup(trip), pts = c.points || {}, tot = {a: 0, b: 0, avail: 0};
    roundDays(trip).forEach(function(d){
      var p = pts[d.id] || {};
      tot.a += +p.a || 0; tot.b += +p.b || 0; tot.avail += cupPointsAvailable(trip, d.id);
    });
    tot.toWin = tot.avail ? Math.floor(tot.avail / 2) + 0.5 : 0;
    return tot;
  }
  function fmtPts(n){ n = +n || 0; var w = Math.floor(n); return (n - w) ? (w ? w + "½" : "½") : String(w); }
  function cupSave(patch){
    var trip = state.currentTrip, db = getDb(); if(!trip || !db) return;
    trip.cup = Object.assign({}, trip.cup || {}, patch);
    render();
    db.doc("trips/" + trip.id).update({cup: patch}).catch(function(){});
  }
  function openCup(){ setTab("cup"); try { window.scrollTo(0, 0); } catch(e){} }
  function dismissCup(){ cupSave({dismissed: true}); }
  function setCupCaptain(team, uid){
    var trip = state.currentTrip; if(!trip) return;
    var caps = Object.assign({a: "", b: ""}, tripCup(trip).captains || {});
    caps[team] = uid || "";
    var other = team === "a" ? "b" : "a";
    if(uid && caps[other] === uid) caps[other] = "";
    cupSave({captains: caps, picks: []}); // changing captains restarts the draft
  }
  function setCupName(team){
    var el = document.getElementById("cup-name-" + team); if(!el) return;
    var names = Object.assign({}, tripCup(state.currentTrip).names || {});
    names[team] = el.value.trim().slice(0, 30);
    // No immediate re-render: this fires on blur, often as the user taps the
    // next button, and redrawing would swallow that tap.
    var trip = state.currentTrip, db = getDb(); if(!trip || !db) return;
    trip.cup = Object.assign({}, trip.cup || {}, {names: names});
    db.doc("trips/" + trip.id).update({cup: {names: names}}).catch(function(){});
  }
  function cupCoinFlip(){
    var t = Math.random() < 0.5 ? "a" : "b";
    state.cupFlip = t;
    cupSave({first: t});
  }
  function cupPick(uid){
    var trip = state.currentTrip; if(!trip || !cupStarted(trip)) return;
    var c = tripCup(trip);
    var picks = (c.picks || []).concat([{uid: uid, team: cupOnClock(trip)}]);
    cupSave({picks: picks});
  }
  function cupUndo(){
    var c = tripCup(state.currentTrip), picks = (c.picks || []).slice(0, -1);
    cupSave({picks: picks});
  }
  function cupResetDraft(){ state.cupConfirmReset = false; cupSave({picks: []}); }
  function setCupFormat(dayId, fmt){
    var f = Object.assign({}, tripCup(state.currentTrip).formats || {}); f[dayId] = fmt; cupSave({formats: f});
  }
  function cupAdjust(dayId, team, delta){
    var trip = state.currentTrip; if(!trip) return;
    var all = Object.assign({}, tripCup(trip).points || {});
    var p = Object.assign({a: 0, b: 0}, all[dayId] || {});
    var avail = cupPointsAvailable(trip, dayId);
    var other = team === "a" ? "b" : "a";
    var next = Math.max(0, Math.round(((+p[team] || 0) + delta) * 2) / 2);
    if(next + (+p[other] || 0) > avail) return;
    p[team] = next; all[dayId] = p;
    cupSave({points: all});
  }

  // Overview card: a suggestion before setup, the live score after.

  // ---------- premium (Trip Pass) ----------
  // Premium features carry a gold "Trip Pass" badge wherever they appear.
  // A Trip Pass is per trip and covers everyone on it (trip.premium.active).
  // Payments aren't wired up yet, so during the beta any member can unlock a
  // trip for free; the same button will open checkout later.
  var PREMIUM_PRICE_LABEL = "Free during the beta";
  function isPremium(trip){ return !!(trip && trip.premium && trip.premium.active); }
  function premiumBadge(){ return '<span class="pro-badge" title="Trip Pass feature">\u2605 Trip Pass</span>'; }
  function unlockPremium(){
    var trip = state.currentTrip, db = getDb(); if(!trip || !db) return;
    if(!state.profile){ requireName("generic"); return; }
    var prem = {active: true, by: state.profile.name, at: nowIso(), via: "beta"};
    trip.premium = prem;
    db.doc("trips/" + trip.id).update({premium: prem}).catch(function(){});
    render();
  }
  function premiumLock(trip, title, pitch, bullets){
    return '<div class="card col pro-lock" style="gap:10px;">' +
      '<div class="row" style="gap:8px;align-items:center;justify-content:space-between;"><div style="font:800 16px Inter;">' + esc(title) + '</div>' + premiumBadge() + '</div>' +
      '<div style="font:500 13px/1.5 Inter;color:var(--text-secondary);">' + esc(pitch) + '</div>' +
      (bullets && bullets.length ? '<ul class="mkt-list" style="margin:0;">' + bullets.map(function(b){ return '<li>' + esc(b) + '</li>'; }).join("") + '</ul>' : '') +
      '<div style="font:600 12.5px Inter;color:var(--text-secondary);">One Trip Pass unlocks every premium feature for everyone on this trip.</div>' +
      '<button class="btn btn-primary btn-block" onclick="__gt.unlockPremium()">Unlock Trip Pass \u00b7 ' + esc(PREMIUM_PRICE_LABEL) + '</button>' +
    '</div>';
  }
  // Groups every premium feature's Overview card under one clearly-labeled
  // "Premium Features" section, below everything every trip already gets.
  // Each card still opens its own tab, which shows the full pitch for
  // whoever hasn't unlocked Trip Pass yet. Cards that opt out (e.g. the
  // Ryder Cup suggestion before 3+ rounds exist) return "" and are dropped.
  function premiumFeaturesSection(trip, cards){
    var list = cards.filter(function(h){ return h; });
    if(!list.length) return "";
    var sub = isPremium(trip) ? "Included with this trip's Trip Pass." : "One Trip Pass unlocks everything below \u2014 tap a card to see what it includes.";
    return '<div class="col" style="gap:10px;">' +
      '<div class="row" style="gap:8px;align-items:center;">' + premiumBadge() + '<div class="section-label" style="margin:0;">Premium Features</div></div>' +
      '<div style="font:500 12px Inter;color:var(--text-tertiary);margin-top:-6px;">' + esc(sub) + '</div>' +
      list.join("") +
    '</div>';
  }
  // Ryder Cup is premium; a cup already under way before the paywall keeps working.
  function cupUnlocked(trip){ return isPremium(trip) || cupStarted(trip); }

  function cupOverviewCard(trip){
    if(!cupEligible(trip)) return "";
    var c = tripCup(trip);
    if(!cupStarted(trip)){
      if(c.dismissed) return "";
      var n = roundDays(trip).length;
      return '<div class="card cup-suggest">' +
        '<div class="row" style="gap:12px;align-items:flex-start;">' +
          '<span class="tile-ic sun" style="flex-shrink:0;">' + ICONS.trophy + '</span>' +
          '<div style="flex:1;min-width:0;"><div class="row" style="gap:8px;align-items:center;flex-wrap:wrap;"><div style="font:800 15px Inter;">Make it a Ryder Cup</div>' + (cupUnlocked(trip) ? '' : premiumBadge()) + '</div>' +
          '<div style="font:500 12.5px/1.5 Inter;color:var(--text-secondary);margin-top:2px;">You’ve got ' + n + ' rounds, perfect for a team competition. Pick two captains, draft teams over drinks on night one, and play for the cup all trip. Let the trash talk begin.</div></div>' +
        '</div>' +
        '<div class="row" style="gap:8px;margin-top:10px;">' +
          '<button class="btn btn-primary btn-sm" style="flex:1;" onclick="__gt.openCup()">Show me how</button>' +
          '<button class="btn-ghost" style="border:none;font:600 12.5px Inter;" onclick="__gt.dismissCup()">Not this trip</button>' +
        '</div></div>';
    }
    var t = cupTotals(trip);
    return '<button type="button" class="card cup-score-card" onclick="__gt.openCup()">' +
      '<div class="cup-score-h">' + ICONS.trophy + ' RYDER CUP</div>' +
      '<div class="cup-score-row"><div class="cup-team a"><div>' + esc(cupTeamName(trip, "a")) + '</div><b>' + fmtPts(t.a) + '</b></div>' +
        '<div class="cup-vs">vs</div>' +
        '<div class="cup-team b"><div>' + esc(cupTeamName(trip, "b")) + '</div><b>' + fmtPts(t.b) + '</b></div></div>' +
      '<div class="cup-score-sub">' + (t.toWin ? fmtPts(t.toWin) + ' points wins the cup' : 'Draft the teams to get started') + ' ›</div>' +
      '</button>';
  }

  function renderCupTab(trip){
    var c = tripCup(trip), members = golfers(trip).filter(function(m){ return m.rsvp !== "out"; });
    var days = roundDays(trip);
    var caps = c.captains || {};
    var sec = function(label, inner){ return '<div class="col" style="gap:8px;"><div class="section-label">' + label + '</div>' + inner + '</div>'; };
    var how = '<div class="card col" style="gap:8px;">' +
      '<div style="font:800 16px Inter;">How it works</div>' +
      '<ol class="mkt-list" style="margin:0;">' +
        '<li><b>Pick two captains.</b> Usually the two best players, or the two loudest.</li>' +
        '<li><b>Flip for first pick,</b> then captains take turns drafting players. Do it on night one over drinks or dinner.</li>' +
        '<li><b>Set a format for each round.</b> Team formats early (best ball, scramble, alt shot), singles on the last day.</li>' +
        '<li><b>Every match is worth 1 point</b> (½ each for a tie). First team past half the points takes the cup and the bragging rights.</li>' +
      '</ol>' +
      (days.length < 3 ? '<div class="note">Works best with 3+ rounds. You have ' + days.length + ' so far.</div>' : '') +
      '</div>';

    var capOpts = function(team){
      return '<select class="field" onchange="__gt.setCupCaptain(\'' + team + '\',this.value)"><option value="">Pick a captain</option>' +
        members.map(function(m){ return '<option value="' + esc(m.uid) + '"' + (caps[team] === m.uid ? ' selected' : '') + '>' + esc(m.name) + '</option>'; }).join("") + '</select>';
    };
    var step1 = sec("1 · Captains",
      '<div class="card col" style="gap:10px;">' +
        ['a', 'b'].map(function(t){
          return '<div class="col" style="gap:6px;"><div class="cup-chip ' + t + '">' + (t === "a" ? "Team 1" : "Team 2") + '</div>' + capOpts(t) +
            (caps[t] ? '<input class="field" id="cup-name-' + t + '" placeholder="Team name (optional), e.g. ' + esc(cupTeamName(trip, t)) + '" value="' + esc((c.names || {})[t] || "") + '" onchange="__gt.setCupName(\'' + t + '\')">' : '') +
          '</div>';
        }).join("") +
        (members.length < 4 ? '<div class="note">Add at least 4 players to the trip for a real match.</div>' : '') +
      '</div>');

    var draft = "";
    if(cupStarted(trip)){
      var r = cupRosters(trip), pool = cupPool(trip), clock = cupOnClock(trip);
      var nm = function(uid){ var m = memberByUid(trip, uid); return m ? m.name : "?"; };
      var hcp = function(uid){ var h = getHcp(trip, uid); return h === null || h === undefined ? "" : ' <span class="cup-hcp">' + (h < 0 ? "+" + (-h) : h) + '</span>'; };
      var roster = function(t){
        return '<div class="cup-roster ' + t + (pool.length && clock === t ? ' clock' : '') + '"><div class="cup-roster-h">' + esc(cupTeamName(trip, t)) + '</div>' +
          r[t].map(function(uid, i){ return '<div class="cup-player">' + (i === 0 ? '<span class="cup-c">C</span>' : '') + esc(nm(uid)) + hcp(uid) + '</div>'; }).join("") + '</div>';
      };
      var flip = c.first ? '<div style="font:600 12.5px Inter;color:var(--text-secondary);">' + esc(cupTeamName(trip, c.first)) + ' won the flip and picks first.</div>'
        : '<button class="btn btn-secondary btn-sm" onclick="__gt.cupCoinFlip()">🪙 Flip for first pick</button>';
      draft = sec("2 · The draft",
        '<div class="card col" style="gap:12px;">' +
          flip +
          '<div class="cup-rosters">' + roster("a") + roster("b") + '</div>' +
          (pool.length ? '<div class="cup-clock">On the clock: <b>' + esc(cupTeamName(trip, clock)) + '</b>. Tap a player to draft him.</div>' +
            '<div class="join-chips">' + pool.map(function(m){ return '<button type="button" class="join-chip" onclick="__gt.cupPick(\'' + m.uid + '\')">' + esc(m.name) + hcp(m.uid) + '</button>'; }).join("") + '</div>'
            : '<div class="cup-clock">Teams are set. ' + (r.a.length !== r.b.length ? 'Uneven teams: someone on the short side plays an extra match on singles day, or give that team a ½-point head start.' : 'Let the razzing begin.') + '</div>') +
          ((c.picks || []).length ? '<div class="row" style="gap:12px;"><button class="btn-ghost" style="border:none;font:600 12.5px Inter;" onclick="__gt.cupUndo()">Undo last pick</button><button class="btn-ghost" style="border:none;font:600 12.5px Inter;color:var(--danger);" onclick="__gt.cupResetDraft()">Restart draft</button></div>' : '') +
        '</div>');
    }

    var sched = "";
    if(cupStarted(trip) && days.length){
      var t = cupTotals(trip);
      sched = sec("3 · Rounds &amp; score",
        '<div class="card cup-total"><div class="cup-score-row"><div class="cup-team a"><div>' + esc(cupTeamName(trip, "a")) + '</div><b>' + fmtPts(t.a) + '</b></div><div class="cup-vs">vs</div><div class="cup-team b"><div>' + esc(cupTeamName(trip, "b")) + '</div><b>' + fmtPts(t.b) + '</b></div></div>' +
          '<div class="cup-score-sub">' + (t.a >= t.toWin && t.toWin ? esc(cupTeamName(trip, "a")) + ' wins the cup! 🏆' : t.b >= t.toWin && t.toWin ? esc(cupTeamName(trip, "b")) + ' wins the cup! 🏆' : fmtPts(t.toWin) + ' of ' + t.avail + ' points wins') + '</div></div>' +
        days.map(function(d, i){
          var fid = cupFormatFor(trip, d.id), f = cupFormat(fid), avail = cupPointsAvailable(trip, d.id);
          var p = ((c.points || {})[d.id]) || {};
          var stepper = function(team){
            return '<div class="cup-step ' + team + '"><div class="cup-step-l">' + esc(cupTeamName(trip, team)) + '</div><div class="row" style="gap:6px;align-items:center;">' +
              '<button class="cup-btn" onclick="__gt.cupAdjust(\'' + d.id + '\',\'' + team + '\',-0.5)" aria-label="Minus half point">−</button><b>' + fmtPts(p[team]) + '</b>' +
              '<button class="cup-btn" onclick="__gt.cupAdjust(\'' + d.id + '\',\'' + team + '\',0.5)" aria-label="Plus half point">+</button></div></div>';
          };
          return '<div class="card col" style="gap:8px;">' +
            '<div class="between"><div style="font:800 13px Inter;">' + esc(d.label) + ' · ' + esc(courseNameForDay(trip, d.id)) + '</div><div style="font:700 12px Inter;color:var(--text-tertiary);">' + avail + ' pt' + (avail === 1 ? '' : 's') + '</div></div>' +
            '<select class="field" onchange="__gt.setCupFormat(\'' + d.id + '\',this.value)">' + CUP_FORMATS.map(function(x){ return '<option value="' + x.id + '"' + (x.id === fid ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join("") + '</select>' +
            '<div style="font:500 12px/1.45 Inter;color:var(--text-secondary);">' + esc(f.how) + '</div>' +
            '<div class="row" style="gap:8px;">' + stepper("a") + stepper("b") + '</div>' +
          '</div>';
        }).join("") +
        '<div style="font:500 11.5px Inter;color:var(--text-tertiary);">Enter points after each round: 1 for a win, ½ each for a tie. Use the scorecard as usual for strokes and side bets.</div>');
    }
    if(!cupUnlocked(trip)) return '<div class="col" style="gap:16px;">' + how +
      premiumLock(trip, "Ryder Cup mode", "Turn the trip into a team competition with live team points all weekend.",
        ["Captain draft with a coin flip for first pick", "A format for each round: best ball, scramble, alt shot, singles", "Live Ryder Cup scoreboard on the trip page and the leaderboard"]) + '</div>';
    return '<div class="col" style="gap:16px;">' + how + step1 + draft + sched + '</div>';
  }


  // ---------- course scorecards for any course ----------
  // Round setup (and any course day without a card) can search US courses
  // through the course-lookup function (OpenGolfAPI data, cached in Supabase)
  // and load par, stroke index and yardage per hole. Courses with no hole data
  // can be typed in by hand from the paper card. A loaded card is stored on
  // the trip as trip.courseCards[dayId] = {name, pars[18], par, strokeIndex?,
  // yards?, tee?, rating?, slope?, nine?, source, courseId?} and used
  // everywhere HOLE_DATA is (net scores, games, handicap dots, leaderboard).
  var CC_ATTR = "Course data © OpenStreetMap contributors (ODbL 1.0) via OpenGolfAPI";
  var ccTimer = null, ccSeq = 0;
  function ccLookup(){ return (typeof window.__gtCourseLookup === "object" && window.__gtCourseLookup) || null; }
  function holeInfoFor(trip, dayId){
    var name = courseNameForDay(trip, dayId);
    var c = trip && trip.courseCards && trip.courseCards[dayId];
    if(c && c.pars && c.pars.length === 18 && (!name || c.name === name)) return c;
    return HOLE_DATA[name] || null;
  }
  function isSiPerm(si, n){
    if(!si || si.length !== n) return false;
    var seen = {};
    for(var i = 0; i < n; i++){ var v = si[i]; if(typeof v !== "number" || v < 1 || v > n || v % 1 || seen[v]) return false; seen[v] = 1; }
    return true;
  }
  // Turn a looked-up course into a card. Nine-hole courses are played twice
  // (odd handicap numbers on the first nine, even on the second).
  function cardFromCourse(c, teeIdx){
    if(!c) return null;
    var holes = (c.holes || []).filter(function(h){ return typeof h.par === "number"; });
    var tee = (c.tees || [])[teeIdx || 0] || null;
    var nine = holes.length === 9;
    if(holes.length !== 18 && !nine) return null;
    var pars = holes.map(function(h){ return h.par; });
    if(pars.some(function(p){ return !(p >= 3 && p <= 6); })) return null;
    var si = holes.map(function(h){ return h.si; });
    var yards = tee && tee.yards && tee.yards.length >= holes.length ? tee.yards.slice(0, holes.length) : null;
    if(yards && yards.some(function(y){ return !(typeof y === "number" && y > 40 && y < 800); })) yards = null;
    if(nine){
      pars = pars.concat(pars);
      var ok = si.every(function(v){ return typeof v === "number"; }) && si.filter(function(v, i){ return si.indexOf(v) === i; }).length === 9;
      if(ok){
        var order = si.slice().sort(function(a, b){ return a - b; });
        var rank = si.map(function(v){ return order.indexOf(v) + 1; });
        si = rank.map(function(r){ return 2 * r - 1; }).concat(rank.map(function(r){ return 2 * r; }));
      } else si = null;
      if(yards) yards = yards.concat(yards);
    }
    var card = {name: c.name, pars: pars, par: pars.reduce(function(a, b){ return a + b; }, 0), source: "opengolfapi"};
    if(c.id) card.courseId = String(c.id);
    if(isSiPerm(si, 18)) card.strokeIndex = si;
    if(yards) card.yards = yards;
    if(tee && tee.name){ card.tee = tee.name; if(typeof tee.rating === "number") card.rating = tee.rating; if(typeof tee.slope === "number") card.slope = tee.slope; }
    if(nine) card.nine = true;
    return card;
  }
  function cardFromLocal(name){
    var h = HOLE_DATA[name]; if(!h) return null;
    var card = {name: name, pars: h.pars.slice(), par: h.par || h.pars.reduce(function(a, b){ return a + b; }, 0), source: "guide"};
    if(h.strokeIndex) card.strokeIndex = h.strokeIndex.slice();
    if(h.yards) card.yards = h.yards.slice();
    if(h.tee) card.tee = h.tee;
    if(h.rating && h.slope){ card.rating = h.rating; card.slope = h.slope; }
    return card;
  }
  function ccDefaultTee(c){
    var tees = (c && c.tees) || [];
    // Prefer a middle tee that has yardages: most groups don't play the tips.
    var withY = tees.map(function(t, i){ return {t: t, i: i}; }).filter(function(x){ return x.t.yards && x.t.yards.length; });
    if(!withY.length) return 0;
    withY.sort(function(a, b){ return (b.t.total || 0) - (a.t.total || 0); });
    return withY[Math.min(1, withY.length - 1)].i;
  }

  // ----- search -----
  function ccLocalMatches(q){
    q = q.toLowerCase();
    return Object.keys(HOLE_DATA).filter(function(n){ return n.toLowerCase().indexOf(q) !== -1; }).slice(0, 5)
      .map(function(n){ return {local: true, name: n, par: HOLE_DATA[n].par}; });
  }
  function ccInput(v){
    var cc = state.cc; if(!cc) return;
    cc.q = v;
    if(cc.target === "draft" && state.roundDraft){
      var r = state.roundDraft; r.course = v;
      if(r.card && r.card.name !== v){ r.card = null; cc.detail = null; cc.missing = false; }
    }
    clearTimeout(ccTimer);
    ccTimer = setTimeout(ccSearch, 350);
    ccPaint();
  }
  function ccSearch(){
    var cc = state.cc; if(!cc) return;
    var q = String(cc.q || "").trim();
    var seq = ++ccSeq;
    if(q.length < 3){ cc.results = null; cc.searching = false; cc.searchErr = null; ccPaint(); return; }
    var local = ccLocalMatches(q);
    var api = ccLookup();
    cc.results = local; cc.searchErr = null;
    if(!api){ ccPaint(); return; }
    cc.searching = true; ccPaint();
    api.search(q).then(function(list){
      if(seq !== ccSeq || state.cc !== cc) return;
      var names = {}; local.forEach(function(l){ names[l.name.toLowerCase()] = 1; });
      cc.results = local.concat((list || []).filter(function(c){ return c && c.id && c.name && !names[c.name.toLowerCase()]; }).slice(0, 10));
      cc.searching = false; ccPaint();
    }).catch(function(){
      if(seq !== ccSeq || state.cc !== cc) return;
      cc.searching = false; cc.searchErr = "Course search isn’t responding right now. You can still enter the card yourself."; ccPaint();
    });
  }
  // Update only the results/status areas so the search box keeps focus.
  function ccPaint(){
    var a = document.getElementById("cc-results"); if(a) a.innerHTML = ccResultsHtml();
    var b = document.getElementById("cc-status"); if(b) b.innerHTML = ccStatusHtml();
  }
  function ccResultsHtml(){
    var cc = state.cc; if(!cc) return "";
    if(cc.searching && !(cc.results && cc.results.length)) return '<div class="cc-note">Searching courses…</div>';
    if(!cc.results) return "";
    if(!cc.results.length) return cc.searching ? '<div class="cc-note">Searching courses…</div>' : (cc.searchErr ? "" : '<div class="cc-note">No matches. Try fewer words, or keep what you typed and enter the card yourself.</div>');
    return '<div class="cc-list">' + cc.results.map(function(c, i){
      var where = [c.city, c.state].filter(Boolean).join(", ");
      return '<button type="button" class="cc-item" onclick="__gt.ccPick(' + i + ')">' +
        '<div style="min-width:0;"><div class="cc-item-n">' + esc(c.name) + '</div>' +
        (where || c.par ? '<div class="cc-item-s">' + esc([where, c.par ? "Par " + c.par : ""].filter(Boolean).join(" · ")) + '</div>' : '') + '</div>' +
        (c.local ? '<span class="cc-badge">Full card</span>' : '') +
      '</button>';
    }).join("") + (cc.searching ? '<div class="cc-note">Still searching…</div>' : '') + '</div>';
  }
  function ccPick(i){
    var cc = state.cc; if(!cc || !cc.results) return;
    var item = cc.results[i]; if(!item) return;
    if(cc.target === "draft") captureRoundDraft();
    cc.results = null; cc.missing = false; cc.err = null; cc.detail = null;
    clearTimeout(ccTimer); ccSeq++;
    if(item.local){
      cc.q = item.name;
      if(cc.target === "draft"){ state.roundDraft.course = item.name; state.roundDraft.card = null; render(); }
      else { cc.card = cardFromLocal(item.name); render(); }
      return;
    }
    var api = ccLookup(); if(!api) return;
    cc.loading = true; cc.picked = item; cc.q = item.name;
    if(cc.target === "draft"){ state.roundDraft.course = item.name; state.roundDraft.card = null; }
    render();
    api.get(item.id).then(function(course){
      if(state.cc !== cc) return;
      cc.loading = false; cc.detail = course;
      cc.teeIdx = ccDefaultTee(course);
      var card = cardFromCourse(course, cc.teeIdx);
      if(card) card.name = cc.target === "draft" ? item.name : card.name;
      if(!card) cc.missing = true;
      if(cc.target === "draft") state.roundDraft.card = card; else cc.card = card;
      render();
    }).catch(function(){
      if(state.cc !== cc) return;
      cc.loading = false; cc.missing = true; cc.err = "Couldn’t load that course’s card right now.";
      render();
    });
  }
  function ccSetTee(i){
    var cc = state.cc; if(!cc || !cc.detail) return;
    if(cc.target === "draft") captureRoundDraft();
    cc.teeIdx = i;
    var card = cardFromCourse(cc.detail, i);
    if(cc.target === "draft"){ if(card) card.name = state.roundDraft.course; state.roundDraft.card = card; }
    else cc.card = card;
    render();
  }
  function ccClear(){
    var cc = state.cc; if(!cc) return;
    if(cc.target === "draft"){ captureRoundDraft(); state.roundDraft.card = null; }
    cc.card = null; cc.detail = null; cc.missing = false; cc.err = null;
    render();
  }
  function ccSkip(){ var cc = state.cc; if(!cc) return; if(cc.target === "draft") captureRoundDraft(); cc.missing = false; cc.skipped = true; render(); }
  function ccTeeChips(cc){
    var tees = ((cc.detail && cc.detail.tees) || []).map(function(t, i){ return {t: t, i: i}; }).filter(function(x){ return x.t.yards && x.t.yards.length; });
    if(tees.length < 2) return "";
    return '<div class="join-chips" style="margin-top:8px;">' + tees.map(function(x){
      return '<button type="button" class="join-chip' + (x.i === cc.teeIdx ? ' on' : '') + '" onclick="__gt.ccSetTee(' + x.i + ')">' + esc(x.t.name) + ' · ' + (x.t.yards.reduce(function(a, b){ return a + (b || 0); }, 0) || x.t.total || 0).toLocaleString() + '</button>';
    }).join("") + '</div>';
  }
  function ccCardSummary(card){
    var bits = ["Par " + card.par];
    bits.push(card.strokeIndex ? "handicap holes" : "no handicap holes");
    if(card.tee) bits.push(card.tee + " tees" + (card.yards ? " " + card.yards.reduce(function(a, b){ return a + b; }, 0).toLocaleString() + " yds" : ""));
    if(card.rating && card.slope) bits.push(card.rating + " / " + card.slope);
    return bits.join(" · ");
  }
  function ccLoadedBox(cc, card, onDraft){
    return '<div class="cc-loaded">' +
      '<div class="between" style="gap:8px;"><div style="font:800 13.5px Inter;">✓ Scorecard loaded</div>' +
        (onDraft ? '<button type="button" class="cc-link" onclick="__gt.ccClear()">Remove</button>' : '') + '</div>' +
      '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);">' + esc(ccCardSummary(card)) + (card.nine ? ' · 9 holes played twice' : '') + '</div>' +
      (card.strokeIndex ? '' : '<div style="font:500 12px/1.45 Inter;color:var(--text-secondary);">Handicap strokes need the hole handicap numbers. <button type="button" class="cc-link" onclick="__gt.ccOpenManual()">Add them</button></div>') +
      ccTeeChips(cc) +
      (card.source === "opengolfapi" ? '<div class="cc-attr">' + esc(CC_ATTR) + '</div>' : '') +
    '</div>';
  }
  // Status area under the course box on the round setup screen.
  function ccStatusHtml(){
    var cc = state.cc, r = state.roundDraft;
    if(!cc) return "";
    if(cc.target === "draft"){
      if(!r) return "";
      if(cc.loading) return '<div class="cc-note">Loading the scorecard…</div>';
      if(r.card && r.card.name === r.course) return ccLoadedBox(cc, r.card, true);
      if(HOLE_DATA[r.course]) return '<div class="cc-loaded"><div style="font:800 13.5px Inter;">✓ Full scorecard on file</div><div style="font:500 12.5px Inter;color:var(--text-secondary);">' + esc(ccCardSummary(cardFromLocal(r.course))) + '</div></div>';
      if(cc.missing) return '<div class="banner banner-warn col" style="gap:8px;align-items:stretch;">' +
          '<div>' + esc(cc.err || ("We don’t have hole-by-hole pars for " + (r.course || "this course") + ".")) + ' Enter them from the scorecard (takes a minute) or skip and track strokes only.</div>' +
          '<div class="row" style="gap:8px;"><button type="button" class="btn btn-secondary btn-sm" onclick="__gt.ccOpenManual()">Enter the scorecard</button><button type="button" class="btn btn-ghost btn-sm" onclick="__gt.ccSkip()">Skip</button></div></div>';
      var hint = ccLookup() ? "Search any US course to load par and handicap holes." : "Pick a course with a full card, or enter the card yourself.";
      return (cc.searchErr ? '<div class="cc-note">' + esc(cc.searchErr) + '</div>' : '<div class="cc-note">' + hint + '</div>') +
        (String(r.course || "").trim() ? '<button type="button" class="cc-link" style="margin-top:4px;" onclick="__gt.ccOpenManual()">Enter the scorecard yourself</button>' : '');
    }
    // Modal for an existing course day.
    if(cc.loading) return '<div class="cc-note">Loading the scorecard…</div>';
    if(cc.card) return ccLoadedBox(cc, cc.card, false) +
      (cc.err ? '<div class="banner banner-danger">' + esc(cc.err) + '</div>' : '') +
      '<div class="place-actions"><button type="button" class="btn btn-primary" onclick="__gt.ccUseCard()"' + (cc.saving ? ' disabled' : '') + '>' + (cc.saving ? 'Saving…' : 'Use this card') + '</button>' +
      '<button type="button" class="btn btn-secondary" onclick="__gt.ccClear()">Search again</button></div>';
    if(cc.missing) return '<div class="banner banner-warn">' + esc(cc.err || "That course doesn’t have hole-by-hole pars in the course database.") + ' You can enter them from the scorecard instead.</div>';
    return cc.searchErr ? '<div class="cc-note">' + esc(cc.searchErr) + '</div>' : '';
  }

  // ----- add a card to an existing round / course day -----
  function openCardPick(dayId){
    var trip = state.currentTrip; if(!trip) return;
    state.cc = {target: "day", dayId: dayId, q: courseNameForDay(trip, dayId) || "", results: null};
    render();
    if(ccLookup() && state.cc.q.length >= 3) ccSearch();
  }
  function closeCardPick(){
    var cc = state.cc; if(!cc) return;
    if(cc.manual && cc.target === "draft"){ cc.manual = false; render(); return; }
    if(cc.manual && cc.fromModal){ cc.manual = false; render(); return; }
    state.cc = cc.target === "draft" ? Object.assign(cc, {manual: false}) : null;
    render();
  }
  function ccSaveDay(card){
    var trip = state.currentTrip, db = getDb(), cc = state.cc;
    if(!trip || !db || !cc) return;
    var c = Object.assign({}, card, {name: courseNameForDay(trip, cc.dayId) || card.name});
    var cards = Object.assign({}, trip.courseCards || {}); cards[cc.dayId] = c;
    cc.saving = true; cc.err = null; render();
    db.doc("trips/" + trip.id).update({courseCards: cards}).then(function(){
      if(state.cc === cc) state.cc = null;
      if(state.currentTrip && state.currentTrip.id === trip.id) state.currentTrip.courseCards = cards;
      render();
    }).catch(function(){
      cc.saving = false; cc.err = "Couldn’t save the card. Check your connection and try again."; render();
    });
  }
  function ccUseCard(){ var cc = state.cc; if(cc && cc.card) ccSaveDay(cc.card); }
  function renderCardPickModal(){
    var cc = state.cc;
    if(!cc || cc.target !== "day" || cc.manual) return "";
    var trip = state.currentTrip; if(!trip) return "";
    var course = courseNameForDay(trip, cc.dayId);
    var api = ccLookup();
    return '<div class="overlay" onclick="if(event.target===this){__gt.closeCardPick()}">' +
      '<div class="modal" role="dialog" aria-modal="true" aria-label="Add the scorecard">' +
        '<div class="between"><div class="modal-title">Add the scorecard</div><button class="iconbtn" onclick="__gt.closeCardPick()" aria-label="Close">✕</button></div>' +
        '<div class="modal-sub">' + (course ? 'For ' + esc(course) + '. ' : '') + 'Par and handicap holes make net scores, strokes and games work.</div>' +
        (api && !cc.card && !cc.loading ? '<input class="field" id="cc-q" placeholder="Search US courses" autocomplete="off" value="' + esc(cc.q || "") + '" oninput="__gt.ccInput(this.value)">' : '') +
        '<div id="cc-results">' + ccResultsHtml() + '</div>' +
        '<div id="cc-status">' + ccStatusHtml() + '</div>' +
        (cc.card ? '' : '<button type="button" class="btn btn-secondary btn-block" onclick="__gt.ccOpenManual()">Enter it from the paper card</button>') +
      '</div></div>';
  }

  // ----- enter a card by hand -----
  function ccOpenManual(){
    var cc = state.cc; if(!cc) return;
    if(cc.target === "draft") captureRoundDraft();
    var base = cc.target === "draft" ? state.roundDraft.card : cc.card;
    var pars = [], si = [];
    for(var i = 0; i < 18; i++){
      pars.push(base && base.pars ? String(base.pars[i]) : "");
      si.push(base && base.strokeIndex ? String(base.strokeIndex[i]) : "");
    }
    // A looked-up course with some holes known: start from what we have.
    if(!base && cc.detail && cc.detail.holes){
      cc.detail.holes.forEach(function(h){ var k = (h.n || 0) - 1; if(k >= 0 && k < 18){ if(h.par) pars[k] = String(h.par); if(h.si) si[k] = String(h.si); } });
    }
    cc.manualPars = pars; cc.manualSi = si; cc.manualErr = null;
    cc.fromModal = cc.target === "day";
    cc.manual = true;
    render();
  }
  function ccCaptureManual(){
    var cc = state.cc;
    for(var i = 0; i < 18; i++){
      var p = document.getElementById("cc-p-" + i); if(p) cc.manualPars[i] = p.value;
      var s = document.getElementById("cc-s-" + i); if(s) cc.manualSi[i] = s.value;
    }
  }
  function ccSaveManual(){
    var cc = state.cc; if(!cc || !cc.manual) return;
    ccCaptureManual();
    var pars = cc.manualPars.map(function(v){ v = String(v || "").trim(); return v === "" ? 4 : parseInt(v, 10); });
    var bad = pars.map(function(p, i){ return (p >= 3 && p <= 6) ? -1 : i; }).filter(function(i){ return i !== -1; });
    if(bad.length){ cc.manualErr = "Par on hole " + (bad[0] + 1) + " should be 3, 4, 5 or 6."; render(); return; }
    var siRaw = cc.manualSi.map(function(v){ return String(v || "").trim(); });
    var filled = siRaw.filter(function(v){ return v !== ""; }).length;
    var si = null;
    if(filled){
      if(filled !== 18){ cc.manualErr = "Fill in all 18 handicap numbers, or leave them all blank."; render(); return; }
      si = siRaw.map(function(v){ return parseInt(v, 10); });
      if(!isSiPerm(si, 18)){ cc.manualErr = "Handicap numbers should use 1 to 18, each once (1 = hardest hole)."; render(); return; }
    }
    var name = cc.target === "draft" ? String(state.roundDraft.course || "").trim() : (courseNameForDay(state.currentTrip, cc.dayId) || "");
    var card = {name: name, pars: pars, par: pars.reduce(function(a, b){ return a + b; }, 0), source: "manual"};
    if(si) card.strokeIndex = si;
    cc.manual = false; cc.missing = false; cc.manualErr = null;
    if(cc.target === "draft"){ state.roundDraft.card = card; render(); }
    else { cc.card = card; ccSaveDay(card); }
  }
  function renderCardManualModal(){
    var cc = state.cc;
    if(!cc || !cc.manual) return "";
    var nine = function(start, label){
      var cells = function(fn){ var o = ""; for(var i = start; i < start + 9; i++) o += fn(i); return o; };
      return '<div class="cc-grid-wrap"><table class="cc-grid"><tr><th>' + label + '</th>' + cells(function(i){ return '<th>' + (i + 1) + '</th>'; }) + '</tr>' +
        '<tr><td>Par</td>' + cells(function(i){ return '<td><input id="cc-p-' + i + '" inputmode="numeric" maxlength="1" placeholder="4" aria-label="Par hole ' + (i + 1) + '" value="' + esc(cc.manualPars[i]) + '"></td>'; }) + '</tr>' +
        '<tr><td>Hcp</td>' + cells(function(i){ return '<td><input id="cc-s-' + i + '" inputmode="numeric" maxlength="2" aria-label="Handicap hole ' + (i + 1) + '" value="' + esc(cc.manualSi[i]) + '"></td>'; }) + '</tr></table></div>';
    };
    return '<div class="overlay" onclick="if(event.target===this){__gt.closeCardPick()}">' +
      '<div class="modal" role="dialog" aria-modal="true" aria-label="Enter the scorecard">' +
        '<div class="between"><div class="modal-title">Enter the scorecard</div><button class="iconbtn" onclick="__gt.closeCardPick()" aria-label="Close">✕</button></div>' +
        '<div class="modal-sub">Copy par and the handicap row from the course’s card. Blank par counts as 4. Handicap numbers are optional but needed for strokes.</div>' +
        nine(0, "Out") + nine(9, "In") +
        (cc.manualErr ? '<div class="banner banner-danger">' + esc(cc.manualErr) + '</div>' : '') +
        '<button type="button" class="btn btn-primary btn-block" onclick="__gt.ccSaveManual()"' + (cc.saving ? ' disabled' : '') + '>' + (cc.saving ? 'Saving…' : 'Save scorecard') + '</button>' +
      '</div></div>';
  }
  function renderCardModals(){ return renderCardPickModal() + renderCardManualModal(); }
  // Prompt on a round (or play screen) whose course has no card yet.
  function cardPrompt(trip, dayId){
    if(!dayId || holeInfoFor(trip, dayId)) return "";
    var course = courseNameForDay(trip, dayId); if(!course) return "";
    return '<div class="card col" style="gap:8px;">' +
      '<div style="font:800 15px Inter;">No scorecard for ' + esc(course) + ' yet</div>' +
      '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);">Add par and handicap holes so net scores, strokes and games count right.</div>' +
      '<button class="btn btn-secondary btn-sm" style="align-self:flex-start;" onclick="__gt.openCardPick(\'' + dayId + '\')">Add the scorecard</button>' +
    '</div>';
  }


  // ---------- member details form (add + edit) ----------
  // The Members tab's "+ Add member" and edit forms collect the same details
  // the invite page does: contact, handicap, shirt size and travel. All but
  // the name are optional and can be filled in later from the edit button.
  var MF_TRAVEL = ["arr-flight", "arr-airport", "arr-date", "arr-time", "dep-flight", "dep-date", "dep-time", "seats"];
  function mfToggleMode(v){
    var fly = document.getElementById("mf-fly"), drive = document.getElementById("mf-drive");
    if(fly) fly.style.display = v === "fly" ? "" : "none";
    if(drive) drive.style.display = v === "drive" ? "" : "none";
  }
  function memberFormHtml(trip, m, saveCall, cancelCall){
    var hc = m ? getHcp(trip, m.uid) : null;
    var shirt = m ? (((tripSwag(trip).sizes || {})[m.uid] || {}).shirt || "") : "";
    var tv = travelDefaults(trip, m);
    var draft = state.mfDraft || null;
    if(draft){ shirt = draft.shirt || ""; tv = Object.assign({}, tv, {mode: draft.mode || ""}); }
    var airports = tripAirports(trip);
    var enter = ' onkeydown="if(event.key===\'Escape\'){' + cancelCall + '}"';
    var inp = function(id, label, type, ph, val, extra){
      if(draft && draft[id] !== undefined) val = draft[id];
      return '<div class="col" style="flex:1;min-width:0;gap:4px;"><label class="flabel" for="mf-' + id + '">' + label + '</label><input class="field" id="mf-' + id + '" type="' + type + '"' + (ph ? ' placeholder="' + ph + '"' : '') + (extra || '') + ' value="' + esc(val || "") + '"' + enter + '></div>';
    };
    var opt = function(v, label, cur){ return '<option value="' + v + '"' + (cur === v ? ' selected' : '') + '>' + label + '</option>'; };
    var dd = function(id, fallback){ return tv[id] || fallback || ""; };
    // For a new member, don't pre-pick an airport/date unless they choose Flying.
    return '<div class="card col mf" style="gap:10px;">' +
      inp("name", "Name", "text", "First and last name", m ? m.name : "", ' autocomplete="off"') +
      nonGolferToggle("mf-nongolf", draft ? draft.nongolf === "1" : !!(m && m.nonGolfer), "mf-hcpwrap") +
      '<div class="row" style="gap:10px;">' + inp("phone", "Mobile", "tel", "(555) 555-5555", m && m.phone) + '<div id="mf-hcpwrap" class="col" style="flex:1;min-width:0;' + ((draft ? draft.nongolf === "1" : !!(m && m.nonGolfer)) ? 'display:none;' : '') + '">' + inp("hcp", "Handicap", "text", (m && !canEditHcp(trip, m.uid)) ? "Set by " + firstName(m.name) : "e.g. 12.4", hc === null ? "" : fmtHcp(hc), ' inputmode="decimal" style="text-align:center;"' + ((m && !canEditHcp(trip, m.uid)) ? ' readonly disabled title="Only ' + esc(firstName(m.name)) + ' can change their handicap"' : '')) + '</div></div>' +
      inp("email", "Email", "email", "name@email.com", m && m.email) +
      '<div class="row" style="gap:10px;">' +
        '<div class="col" style="flex:1;min-width:0;gap:4px;"><label class="flabel" for="mf-shirt">Shirt size</label><select class="field" id="mf-shirt">' + opt("", "Not sure", shirt) + JOIN_SHIRTS.map(function(s){ return opt(s, s, shirt); }).join("") + '</select></div>' +
        '<div class="col" style="flex:1;min-width:0;gap:4px;"><label class="flabel" for="mf-mode">Travel</label><select class="field" id="mf-mode" onchange="__gt.mfToggleMode(this.value)">' + opt("", "Add later", tv.mode) + opt("fly", "✈️ Flying", tv.mode) + opt("drive", "🚗 Driving", tv.mode) + '</select></div>' +
      '</div>' +
      '<div id="mf-fly" class="travel-leg" style="' + (tv.mode === "fly" ? '' : 'display:none;') + '">' +
        '<div class="travel-leg-h">✈️ Arriving</div>' +
        '<div class="row" style="gap:10px;">' + inp("arr-flight", "Flight", "text", "e.g. DL 1234", tv.mode === "fly" ? tv["arr-flight"] : "", ' autocapitalize="characters"') +
          inp("arr-airport", "Airport", "text", airports[0] || "e.g. MYR", dd("arr-airport"), ' list="mf-airports" autocapitalize="characters" maxlength="4" style="text-transform:uppercase;"') + '</div>' +
        '<div class="row" style="gap:10px;">' + inp("arr-date", "Date", "date", "", dd("arr-date")) + inp("arr-time", "Lands at", "time", "", tv["arr-time"]) + '</div>' +
        '<div class="travel-leg-h" style="margin-top:4px;">🛫 Heading home</div>' +
        inp("dep-flight", "Flight", "text", "e.g. DL 5678", tv.mode === "fly" ? tv["dep-flight"] : "", ' autocapitalize="characters"') +
        '<div class="row" style="gap:10px;">' + inp("dep-date", "Date", "date", "", dd("dep-date")) + inp("dep-time", "Departs at", "time", "", tv["dep-time"]) + '</div>' +
        (airports.length ? '<datalist id="mf-airports">' + airports.map(function(a){ return '<option value="' + a + '">'; }).join("") + '</datalist>' : '') +
      '</div>' +
      '<div id="mf-drive" class="travel-leg" style="' + (tv.mode === "drive" ? '' : 'display:none;') + '">' +
        '<div class="travel-leg-h">🚗 Driving in</div>' +
        '<div class="row" style="gap:10px;">' + inp("drv-arr-date", "Arriving", "date", "", dd("arr-date")) + inp("drv-arr-time", "Around", "time", "", tv.mode === "drive" ? tv["arr-time"] : "") + '</div>' +
        '<div class="row" style="gap:10px;">' + inp("drv-dep-date", "Leaving", "date", "", dd("dep-date")) + inp("seats", "Open seats", "number", "0", tv.seats, ' min="0" max="12" inputmode="numeric"') + '</div>' +
      '</div>' +
      (state.memberFormErr ? '<div class="banner banner-danger">' + esc(state.memberFormErr) + '</div>' : '') +
      '<div class="row" style="gap:8px;">' +
        '<button class="btn btn-primary btn-sm" style="flex:1;" onclick="' + saveCall + '">' + (m ? 'Save' : 'Add member') + '</button>' +
        '<button class="btn btn-secondary btn-sm" style="flex:1;" onclick="' + cancelCall + '">Cancel</button>' +
      '</div>' +
      '<div style="font:500 11.5px/1.45 Inter;color:var(--text-tertiary);">Only the name is required. Handicap goes on the scorecard, shirt size on the swag order, and flights on Flights &amp; rides.</div>' +
    '</div>';
  }
  // Checkbox shared by the member form and the join page.
  function nonGolferToggle(id, on, hideId){
    return '<label style="display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--border);border-radius:12px;background:var(--surface-2, transparent);cursor:pointer;">' +
      '<input type="checkbox" id="' + id + '" value="1"' + (on ? ' checked' : '') + ' style="width:20px;height:20px;flex:0 0 auto;" ' +
        'onchange="var w=document.getElementById(\'' + hideId + '\'); if(w) w.style.display=this.checked?\'none\':\'\';">' +
      '<span style="display:flex;flex-direction:column;gap:1px;"><span style="font:700 13.5px Inter;">Not golfing — here for the fun</span>' +
      '<span style="font:500 11.5px Inter;color:var(--text-tertiary);">Stays on the trip, plans and costs, but off the scorecards and games.</span></span></label>';
  }
  function mfVal(id){ var el = document.getElementById("mf-" + id); return el ? String(el.value || "").trim() : ""; }
  // Read the form and build the trip update for this member. Returns null
  // (and shows an error) when something doesn't validate.
  function mfCapture(){
    var d = {};
    Array.prototype.forEach.call(document.querySelectorAll(".mf input[id^=mf-], .mf select[id^=mf-]"), function(el){ d[el.id.slice(3)] = el.type === "checkbox" ? (el.checked ? "1" : "") : el.value; });
    state.mfDraft = d;
  }
  function readMemberForm(trip, base){
    mfCapture();
    var name = mfVal("name");
    if(!name){ state.memberFormErr = "Add their name."; return null; }
    if(!isFullName(name)){ state.memberFormErr = "Add their first and last name."; return null; }
    var email = mfVal("email");
    if(email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ state.memberFormErr = "That email doesn’t look right."; return null; }
    var ngEl = document.getElementById("mf-nongolf"), nonGolf = !!(ngEl && ngEl.checked);
    var hc = nonGolf ? {ok: true, val: null} : parseHcpInput(mfVal("hcp"));
    if(!hc.ok){ state.memberFormErr = "Handicap should be a number like 12.4 (use + for a plus handicap)."; return null; }
    var mode = mfVal("mode");
    var tv = {mode: mode};
    if(mode === "fly") ["arr-flight", "arr-airport", "arr-date", "arr-time", "dep-flight", "dep-date", "dep-time"].forEach(function(k){ tv[k] = mfVal(k); });
    if(mode === "drive"){ tv["arr-date"] = mfVal("drv-arr-date"); tv["arr-time"] = mfVal("drv-arr-time"); tv["dep-date"] = mfVal("drv-dep-date"); tv.seats = mfVal("seats"); }
    var rec = Object.assign({}, base, {name: name});
    if(nonGolf) rec.nonGolfer = true; else delete rec.nonGolfer;
    if(email) rec.email = email; else delete rec.email;
    var phone = mfVal("phone");
    if(phone) rec.phone = phone; else delete rec.phone;
    var travel = buildTravel({tv: tv});
    if(travel) rec.travel = travel; else delete rec.travel;
    var extra = {};
    if(hc.val !== null && (!base.uid || !memberByUid(trip, base.uid) || canEditHcp(trip, base.uid))){ extra.handicaps = {}; extra.handicaps[rec.uid] = hc.val; }
    var shirt = mfVal("shirt");
    if(shirt){ extra.swag = {sizes: {}}; extra.swag.sizes[rec.uid] = {shirt: shirt}; }
    state.memberFormErr = null; state.mfDraft = null;
    return {rec: rec, extra: extra};
  }
  function memberDetailsLine(trip, m){
    var bits = [];
    if(m.nonGolfer) bits.push("🍹 Not golfing");
    var hc = m.nonGolfer ? null : getHcp(trip, m.uid); if(hc !== null) bits.push("HCP " + fmtHcp(hc));
    var shirt = (((tripSwag(trip).sizes || {})[m.uid] || {}).shirt); if(shirt) bits.push("Shirt " + shirt);
    var t = m.travel;
    if(t && t.mode === "fly"){
      var a = t.arrive || {};
      bits.push("✈️ " + [a.flight, a.airport, a.date ? fmtDate(a.date) : "", fmtClock(a.time)].filter(Boolean).join(" "));
    } else if(t && t.mode === "drive") bits.push("🚗 Driving" + (t.seats ? " · " + t.seats + " seat" + (t.seats === 1 ? "" : "s") : ""));
    return bits.length ? '<div style="font:600 11.5px Inter;color:var(--text-secondary);margin-top:1px;">' + esc(bits.join(" · ")) + '</div>' : '';
  }


  // ---------- arrivals board ----------
  // Built from each member's travel (m.travel). On the day before the trip,
  // the first day and the last day, the overview shows a scrolling ticker of
  // who's coming in (or heading home) with live status, and the "arrivals"
  // tab shows the full timeline for each travel day with a "now" line.
  // Times are entered in destination local time and compared to this phone's
  // clock, which is right once the group is there.
  function arrNowDate(){ return window.__gtNow ? new Date(window.__gtNow) : new Date(); }
  function arrNowMins(){ var d = arrNowDate(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes()) / 60000; }
  function arrTodayIso(){ var d = arrNowDate(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function arrAddDays(iso, n){ var p = iso.split("-").map(Number); var d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + n)); return d.toISOString().slice(0, 10); }
  function arrEvents(trip, kind){
    var out = [];
    (trip.members || []).forEach(function(m){
      if(m.rsvp === "out" || !m.travel || !m.travel.mode) return;
      var t = m.travel, leg = (kind === "depart" ? t.depart : t.arrive) || {};
      if(!leg.date) return;
      out.push({m: m, mode: t.mode, date: leg.date, time: leg.time || "", mins: leg.time ? minutesOf(leg.date, leg.time) : null,
        flight: t.mode === "fly" ? (leg.flight || "") : "", airport: t.mode === "fly" ? ((kind === "depart" ? (t.arrive || {}).airport : leg.airport) || "") : "",
        seats: t.mode === "drive" ? (t.seats || 0) : 0});
    });
    out.sort(function(a, b){
      if(a.date !== b.date) return a.date < b.date ? -1 : 1;
      if(a.mins === null) return 1; if(b.mins === null) return -1;
      return a.mins - b.mins;
    });
    return out;
  }
  function arrStatus(ev, kind, now){
    if(ev.mins === null) return {cls: "tbd", text: "Time TBD"};
    var diff = ev.mins - now, fly = ev.mode === "fly";
    var clock = fmtClock(ev.time);
    if(diff <= 0){
      if(kind === "depart") return {cls: "done", text: fly ? "Departed" : "On the road"};
      return {cls: "done", text: diff > -30 ? (fly ? "Just landed" : "Just got in") : (fly ? "Landed" : "Here")};
    }
    if(diff <= 60){
      var mm = Math.max(1, Math.round(diff));
      return {cls: "soon", text: (kind === "depart" ? (fly ? "Takes off in " : "Leaves in ") : (fly ? "Lands in " : "Due in ")) + mm + " min"};
    }
    if(diff < 24 * 60 && ev.date === arrTodayIso()){
      var h = Math.floor(diff / 60), r = Math.round(diff % 60);
      return {cls: "later", text: "In " + h + "h" + (r ? " " + r + "m" : "") + " · " + clock};
    }
    return {cls: "later", text: (kind === "depart" ? (fly ? "Departs " : "Leaves ") : (fly ? "Lands " : "Arrives ~")) + clock};
  }
  function arrDetail(ev){
    if(ev.mode === "fly") return [ev.flight || "Flight TBD", ev.airport].filter(Boolean).join(" · ");
    return "Driving" + (ev.seats ? " · " + ev.seats + " open seat" + (ev.seats === 1 ? "" : "s") : "");
  }
  // Which day/kind the overview ticker should show right now, if any.
  function arrFocus(trip){
    var today = arrTodayIso();
    if(!trip.startDate || isRound(trip)) return null;
    var end = trip.endDate || trip.startDate;
    if(today < arrAddDays(trip.startDate, -1) || today > end) return null;
    var arr = arrEvents(trip, "arrive"), dep = arrEvents(trip, "depart");
    var onDay = function(list, d){ return list.filter(function(e){ return e.date === d; }); };
    if(onDay(arr, today).length) return {kind: "arrive", date: today, events: onDay(arr, today), title: "Arrivals today"};
    if(onDay(dep, today).length) return {kind: "depart", date: today, events: onDay(dep, today), title: "Heading home today"};
    var tmr = arrAddDays(today, 1);
    if(onDay(arr, tmr).length) return {kind: "arrive", date: tmr, events: onDay(arr, tmr), title: "Arriving tomorrow"};
    return null;
  }
  function arrTicker(events, kind){
    var now = arrNowMins();
    var items = events.map(function(ev){
      var st = arrStatus(ev, kind, now);
      return '<span class="arr-tk"><b>' + esc(fmtClock(ev.time) || "TBD") + '</b> ' + (ev.mode === "fly" ? "✈️" : "🚗") + ' ' + esc(firstName(ev.m.name)) +
        (ev.mode === "fly" && ev.flight ? ' <i>' + esc(ev.flight) + '</i>' : '') + ' <em class="st-' + st.cls + '">' + esc(st.text) + '</em></span>';
    }).join("");
    if(!items) return "";
    // Two copies so the loop scrolls seamlessly.
    var dur = Math.max(14, events.length * 5);
    return '<div class="arr-ticker" aria-label="Arrivals ticker"><div class="arr-track" style="animation-duration:' + dur + 's;">' + items + '<span class="arr-gap"></span>' + items + '<span class="arr-gap"></span></div></div>';
  }
  function arrCardInner(trip){
    var f = arrFocus(trip); if(!f) return "";
    var now = arrNowMins();
    var done = f.events.filter(function(e){ return e.mins !== null && e.mins <= now; }).length;
    var next = f.events.filter(function(e){ return e.mins !== null && e.mins > now; })[0];
    var sub = f.date === arrTodayIso()
      ? (done + " of " + f.events.length + (f.kind === "depart" ? " on their way" : " in") + (next ? " · Next: " + firstName(next.m.name) + " " + arrStatus(next, f.kind, now).text.replace(/^(\w)/, function(c){ return c.toLowerCase(); }) : ""))
      : (f.events.length + " coming in · first at " + (fmtClock((f.events[0] || {}).time) || "TBD"));
    return '<div class="between" style="gap:8px;"><div><div style="font:800 15px Inter;">' + esc(f.title) + '</div>' +
        '<div style="font:500 12.5px Inter;color:var(--text-secondary);">' + esc(sub) + '</div></div>' +
        '<button class="btn btn-secondary btn-sm" onclick="__gt.openArrivals(\'' + f.kind + '\',\'' + f.date + '\')">Timeline</button></div>' +
      arrTicker(f.events, f.kind);
  }
  function arrivalsCard(trip){
    var inner = arrCardInner(trip); if(!inner) return "";
    return '<div class="card col arr-card" id="arr-card" style="gap:10px;">' + inner + '</div>';
  }
  function openArrivals(kind, date){
    state.arrKind = kind === "depart" ? "depart" : "arrive";
    state.arrDate = date || null;
    setTab("arrivals");
    try { window.scrollTo(0, 0); } catch(e){}
  }
  function setArrKind(k){ state.arrKind = k; state.arrDate = null; render(); }
  function setArrDate(d){ state.arrDate = d; render(); }
  function arrBoardBody(trip){
    var kind = state.arrKind || "arrive";
    var all = arrEvents(trip, kind);
    var dates = all.map(function(e){ return e.date; }).filter(function(d, i, a){ return a.indexOf(d) === i; });
    var today = arrTodayIso();
    var date = state.arrDate && dates.indexOf(state.arrDate) !== -1 ? state.arrDate : (dates.indexOf(today) !== -1 ? today : (dates.filter(function(d){ return d > today; })[0] || dates[0]));
    var events = all.filter(function(e){ return e.date === date; });
    var now = arrNowMins();
    var dateChips = dates.length > 1 ? '<div class="join-chips">' + dates.map(function(d){
      return '<button type="button" class="join-chip' + (d === date ? ' on' : '') + '" onclick="__gt.setArrDate(\'' + d + '\')">' + esc((d === today ? "Today · " : "") + fmtDate(d)) + '</button>';
    }).join("") + '</div>' : '';
    if(!events.length){
      return dateChips + '<div class="card col" style="gap:6px;"><div style="font:700 14px Inter;">No ' + (kind === "depart" ? "departures" : "arrivals") + ' yet</div>' +
        '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);">When members add their flight or drive times, they’ll show up here in order.</div></div>';
    }
    var isToday = date === today, nowPlaced = !isToday;
    var rows = "";
    var nowLine = function(){ var d = arrNowDate(); return '<div class="arr-now"><span>NOW ' + esc(fmtClock(d.getHours() + ":" + ("0" + d.getMinutes()).slice(-2))) + '</span></div>'; };
    events.forEach(function(ev){
      if(!nowPlaced && (ev.mins === null || ev.mins > now)){ rows += nowLine(); nowPlaced = true; }
      var st = arrStatus(ev, kind, now);
      var buddies = (kind === "arrive" && ev.mode === "fly" && ev.mins !== null) ? events.filter(function(o){
        return o !== ev && o.mode === "fly" && o.mins !== null && (o.airport || "") === (ev.airport || "") && Math.abs(o.mins - ev.mins) <= 90;
      }) : [];
      var me = state.profile && state.profile.uid === ev.m.uid;
      rows += '<div class="arr-row st-' + st.cls + '">' +
        '<div class="arr-time">' + esc(fmtClock(ev.time) || "TBD") + '</div>' +
        '<div class="arr-dot"></div>' +
        '<div class="arr-main"><div class="arr-name">' + (ev.mode === "fly" ? "✈️ " : "🚗 ") + esc(ev.m.name) + (me ? ' <span class="youtag">YOU</span>' : '') + '</div>' +
          '<div class="arr-det">' + esc(arrDetail(ev)) + '</div>' +
          '<span class="arr-pill st-' + st.cls + '">' + esc(st.text) + '</span>' +
          (buddies.length ? '<div class="ride-tag">Share a ride with ' + esc(buddies.map(function(b){ return firstName(b.m.name); }).join(", ")) + '</div>' : '') +
        '</div>' +
        (ev.m.phone && !me ? '<a class="ride-call" href="sms:' + esc(ev.m.phone.replace(/[^\d+]/g, "")) + '" aria-label="Text ' + esc(ev.m.name) + '">' + ICONS.chat + '</a>' : '') +
      '</div>';
    });
    if(!nowPlaced) rows += nowLine();
    var done = events.filter(function(e){ return e.mins !== null && e.mins <= now; }).length;
    var summary = isToday ? done + " of " + events.length + (kind === "depart" ? " gone" : " here") : events.length + (kind === "depart" ? " heading home" : " coming in") + " on " + fmtDate(date);
    return dateChips +
      arrTicker(events, kind) +
      '<div class="section-label" style="margin-top:2px;">' + esc(summary) + '</div>' +
      '<div class="card arr-timeline">' + rows + '</div>';
  }
  function renderArrivalsTab(trip){
    var kind = state.arrKind || "arrive";
    var noTravel = (trip.members || []).filter(function(m){ return m.rsvp !== "out" && !(m.travel && m.travel.mode); });
    var me = myMemberRecord(trip);
    return '<div class="col" style="gap:14px;">' +
      '<div class="miniseg"><button class="' + (kind === "arrive" ? "on" : "") + '" onclick="__gt.setArrKind(\'arrive\')">Arrivals</button><button class="' + (kind === "depart" ? "on" : "") + '" onclick="__gt.setArrKind(\'depart\')">Departures</button></div>' +
      '<div class="col" id="arr-board" style="gap:14px;">' + arrBoardBody(trip) + '</div>' +
      (noTravel.length ? '<div style="font:500 12px/1.45 Inter;color:var(--text-tertiary);">No travel yet from ' + esc(noTravel.map(function(m){ return firstName(m.name); }).join(", ")) + '.</div>' : '') +
      (me ? '<button class="btn btn-secondary btn-block" onclick="__gt.openJoin(\'' + trip.id + '\')">' + (me.travel && me.travel.mode ? 'Edit my travel' : 'Add my flight') + '</button>' : '') +
      '<div style="font:500 11.5px/1.45 Inter;color:var(--text-tertiary);">Times are local to the destination. Status updates every minute.</div>' +
    '</div>';
  }
  // Refresh the live parts once a minute without a full re-render, so
  // nothing someone is typing or scrolling gets disturbed.
  setInterval(function(){
    try {
      if(state.view !== "trip" || !state.currentTrip) return;
      var card = document.getElementById("arr-card");
      if(card){ var inner = arrCardInner(state.currentTrip); if(inner) card.innerHTML = inner; }
      var board = document.getElementById("arr-board");
      if(board) board.innerHTML = arrBoardBody(state.currentTrip);
    } catch(e){}
  }, 60000);


  // ---------- edit trip details ----------
  // Name, destination, dates and group size after the trip is created.
  // Moving the start date shifts every itinerary day by the same number of
  // days (optional, on by default). Members' own flight info is left alone.
  function teDaysBetween(a, b){
    var pa = a.split("-").map(Number), pb = b.split("-").map(Number);
    return Math.round((Date.UTC(pb[0], pb[1] - 1, pb[2]) - Date.UTC(pa[0], pa[1] - 1, pa[2])) / 86400000);
  }
  function openTripEdit(){
    var trip = state.currentTrip; if(!trip) return;
    state.tripEdit = {name: trip.name || "", dest: trip.destination || "", start: trip.startDate || "", end: trip.endDate || "", size: trip.groupSize ? String(trip.groupSize) : "", shift: true, error: null, saving: false};
    render();
  }
  function closeTripEdit(){ state.tripEdit = null; render(); }
  function captureTripEdit(){
    var e = state.tripEdit; if(!e) return;
    [["name", "te-name"], ["dest", "te-dest"], ["start", "te-start"], ["end", "te-end"], ["size", "te-size"]].forEach(function(p){
      var el = document.getElementById(p[1]); if(el) e[p[0]] = el.value;
    });
    var sh = document.getElementById("te-shift"); if(sh) e.shift = sh.checked;
  }
  function teStartChanged(){
    // Keep the trip length when only the start moves.
    var e = state.tripEdit, trip = state.currentTrip; if(!e || !trip) return;
    var s = document.getElementById("te-start"), en = document.getElementById("te-end");
    if(s && en && s.value && trip.startDate && trip.endDate && en.value === (e.end || trip.endDate)){
      var len = teDaysBetween(trip.startDate, trip.endDate);
      var p = s.value.split("-").map(Number);
      en.value = new Date(Date.UTC(p[0], p[1] - 1, p[2] + len)).toISOString().slice(0, 10);
    }
    captureTripEdit();
    var box = document.getElementById("te-shift-row"); if(box) box.style.display = (trip.startDate && e.start && e.start !== trip.startDate && (trip.itinerary || []).some(function(d){ return d.date; })) ? "" : "none";
  }
  function saveTripEdit(){
    var trip = state.currentTrip, db = getDb(), e = state.tripEdit;
    if(!trip || !db || !e) return;
    captureTripEdit();
    var round = isRound(trip);
    if(round) e.end = e.start;
    var name = String(e.name || "").trim();
    if(!name){ e.error = "Give the " + (round ? "round" : "trip") + " a name."; render(); return; }
    if(e.start && e.end && e.end < e.start){ e.error = "The end date is before the start date."; render(); return; }
    var size = String(e.size || "").trim() === "" ? null : parseInt(e.size, 10);
    if(size !== null && (isNaN(size) || size < 1 || size > 200)){ e.error = "Group size should be a number of golfers."; render(); return; }
    var patch = {name: name, startDate: e.start || "", endDate: e.end || ""};
    if(!round){ patch.destination = normalizeDestination(String(e.dest || "").trim()); patch.groupSize = size; }
    var itin = trip.itinerary || [];
    if(round){
      if(itin.length) patch.itinerary = itin.map(function(d, i){ return i === 0 ? Object.assign({}, d, {date: e.start || ""}) : d; });
    } else if(e.start && trip.startDate && e.start !== trip.startDate && e.shift && itin.some(function(d){ return d.date; })){
      var delta = teDaysBetween(trip.startDate, e.start);
      patch.itinerary = itin.map(function(d){
        if(!d.date) return d;
        var p = d.date.split("-").map(Number);
        return Object.assign({}, d, {date: new Date(Date.UTC(p[0], p[1] - 1, p[2] + delta)).toISOString().slice(0, 10)});
      });
    } else if(e.start && itin.length && !itin.some(function(d){ return d.date; }) && !trip.startDate){
      // First time the trip gets dates: date the days in order.
      var ps = e.start.split("-").map(Number);
      patch.itinerary = itin.map(function(d, i){ return Object.assign({}, d, {date: new Date(Date.UTC(ps[0], ps[1] - 1, ps[2] + i)).toISOString().slice(0, 10)}); });
    }
    e.saving = true; e.error = null; render();
    db.doc("trips/" + trip.id).update(patch).then(function(){
      state.tripEdit = null;
      if(state.currentTrip && state.currentTrip.id === trip.id) Object.assign(state.currentTrip, patch);
      render();
    }).catch(function(){
      e.saving = false; e.error = "Couldn’t save. Check your connection and try again."; render();
    });
  }
  function renderTripEditModal(){
    var e = state.tripEdit, trip = state.currentTrip;
    if(!e || !trip) return "";
    var round = isRound(trip);
    var hasTravel = (trip.members || []).some(function(m){ return m.travel && m.travel.mode; });
    var showShift = !round && trip.startDate && e.start && e.start !== trip.startDate && (trip.itinerary || []).some(function(d){ return d.date; });
    return '<div class="overlay" onclick="if(event.target===this){__gt.closeTripEdit()}">' +
      '<div class="modal" role="dialog" aria-modal="true" aria-label="Edit ' + (round ? 'round' : 'trip') + ' details" style="max-height:90vh;overflow-y:auto;">' +
        '<div class="between"><div class="modal-title">Edit ' + (round ? 'round' : 'trip') + ' details</div><button class="iconbtn" onclick="__gt.closeTripEdit()" aria-label="Close">✕</button></div>' +
        '<div class="col" style="gap:4px;"><label class="flabel" for="te-name">' + (round ? 'Round name' : 'Trip name') + '</label><input class="field" id="te-name" value="' + esc(e.name) + '"></div>' +
        (round ? '' : '<div class="col" style="gap:4px;"><label class="flabel" for="te-dest">Destination</label><input class="field" id="te-dest" placeholder="Region or course" value="' + esc(e.dest) + '"></div>') +
        (round
          ? '<div class="col" style="gap:4px;"><label class="flabel" for="te-start">Date</label><input class="field" type="date" id="te-start" value="' + esc(e.start) + '"></div>'
          : '<div class="row" style="gap:10px;">' +
              '<div class="col" style="flex:1;min-width:0;gap:4px;"><label class="flabel" for="te-start">Start date</label><input class="field" type="date" id="te-start" value="' + esc(e.start) + '" onchange="__gt.teStartChanged()"></div>' +
              '<div class="col" style="flex:1;min-width:0;gap:4px;"><label class="flabel" for="te-end">End date</label><input class="field" type="date" id="te-end" value="' + esc(e.end) + '"></div>' +
            '</div>' +
            '<label id="te-shift-row" class="row" style="gap:8px;align-items:flex-start;font:500 12.5px/1.45 Inter;color:var(--text-secondary);' + (showShift ? '' : 'display:none;') + '"><input type="checkbox" id="te-shift"' + (e.shift ? ' checked' : '') + ' style="margin-top:2px;"> Move the itinerary days to match the new dates</label>' +
            '<div class="col" style="gap:4px;"><label class="flabel" for="te-size">Group size</label><input class="field" type="number" min="1" id="te-size" placeholder="Approx. number of golfers" value="' + esc(e.size) + '"></div>') +
        (hasTravel && !round ? '<div style="font:500 12px/1.45 Inter;color:var(--text-tertiary);">Flights members already entered stay as they are. If the dates move, ask everyone to update theirs on Flights &amp; rides.</div>' : '') +
        (e.error ? '<div class="banner banner-danger">' + esc(e.error) + '</div>' : '') +
        '<button class="btn btn-primary btn-block" onclick="__gt.saveTripEdit()"' + (e.saving ? ' disabled' : '') + '>' + (e.saving ? 'Saving…' : 'Save changes') + '</button>' +
      '</div></div>';
  }


  // ---------- swag reminder ----------
  // From 30 days out until the trip starts, the organizer sees a card on the
  // trip overview nudging them to order swag, until someone marks the order
  // placed on the Swag tab (trip.swag.orderedAt) or the organizer hides the
  // reminder for this trip (trip.swag.remindOff). The same rule drives the
  // swag-reminder email sent once at 30 days.
  function swagDaysOut(trip){ return trip && trip.startDate ? daysUntil(trip.startDate) : null; }
  function swagReminderDue(trip){
    if(!trip || isRound(trip) || !isTripOrganizer(trip)) return false;
    var s = tripSwag(trip), d = swagDaysOut(trip);
    return d !== null && d >= 1 && d <= 30 && !s.orderedAt && !s.remindOff;
  }
  function swagReminderCard(trip){
    if(!swagReminderDue(trip)) return "";
    var d = swagDaysOut(trip), s = tripSwag(trip), sizes = s.sizes || {};
    var members = (trip.members || []).filter(function(m){ return m.rsvp !== "out"; });
    var withSizes = members.filter(function(m){ var z = sizes[m.uid] || {}; return z.hat || z.shirt || z.jacket; }).length;
    return '<div class="card col swag-remind" style="gap:8px;">' +
      '<div class="row" style="gap:10px;align-items:flex-start;"><div class="tile-ic sun" style="flex-shrink:0;">' + ICONS.shirt + '</div>' +
        '<div style="flex:1;min-width:0;"><div style="font:800 15px Inter;">' + d + ' day' + (d === 1 ? '' : 's') + ' out: still time for trip swag</div>' +
        '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);">Custom hats and shirts take time to make and ship, so order soon to have them for the trip. ' +
          withSizes + ' of ' + members.length + ' golfers have entered sizes.</div></div></div>' +
      '<div class="row" style="gap:8px;flex-wrap:wrap;">' +
        '<button class="btn btn-primary btn-sm" onclick="__gt.setTab(\'swag\')">Order swag</button>' +
        '<button class="btn btn-secondary btn-sm" onclick="__gt.setSwagOrdered(true)">Already ordered</button>' +
        '<button class="btn-ghost" style="border:none;font:600 12.5px Inter;" onclick="__gt.swagRemindOff()">Not this trip</button>' +
      '</div></div>';
  }
  function setSwagOrdered(on){
    var trip = state.currentTrip, db = getDb(); if(!trip || !db) return;
    var who = state.profile ? state.profile.name : "";
    var patch = {swag: on ? {orderedAt: nowIso(), orderedBy: who} : {orderedAt: "", orderedBy: ""}};
    trip.swag = Object.assign({}, trip.swag || {}, patch.swag);
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
    render();
  }
  function swagRemindOff(){
    var trip = state.currentTrip, db = getDb(); if(!trip || !db) return;
    trip.swag = Object.assign({}, trip.swag || {}, {remindOff: true});
    db.doc("trips/" + trip.id).update({swag: {remindOff: true}}).catch(function(){});
    render();
  }
  function swagOrderedRow(trip){
    var s = tripSwag(trip);
    if(s.orderedAt) return '<div class="row" style="gap:8px;align-items:center;justify-content:space-between;background:var(--success-bg);border-radius:10px;padding:10px 12px;">' +
      '<div style="font:700 13px Inter;color:var(--success);">✓ Swag ordered' + (s.orderedBy ? ' by ' + esc(firstName(s.orderedBy)) : '') + ' on ' + esc(fmtDate(String(s.orderedAt).slice(0, 10))) + '</div>' +
      '<button class="cc-link" onclick="__gt.setSwagOrdered(false)">Undo</button></div>';
    return '<button class="btn btn-secondary btn-block" onclick="__gt.setSwagOrdered(true)">We’ve placed our swag order</button>' +
      '<div style="font:500 11.5px Inter;color:var(--text-tertiary);text-align:center;">Marks it done so the organizer stops getting swag reminders.</div>';
  }


  // ---------- settle up (Trip Pass) ----------
  // One place to square up the whole trip: every side bet from every day and
  // group (same math as the live bet cards), plus shared costs someone
  // fronted (trip.expenses = [{id, desc, amount, paidBy, split:[uid], by, at}]).
  // It nets it all per person and shows the fewest payments, with a Venmo
  // button when the person being paid has added their Venmo (member.venmo)
  // and a "paid" tick per payment (trip.settlePaid["from>to"] = amount).
  function settleGroupsForDay(trip, dayId){
    var gs = dayGroups(trip, dayId).filter(function(g){ return g.uids.length >= 2; })
      .map(function(g){ return {label: groupLabel(trip, dayId, g), uids: g.uids}; });
    if(gs.length) return gs;
    var scored = (trip.members || []).filter(function(m){ return playHoles(trip, dayId, m.uid).some(function(x){ return typeof x === "number"; }); })
      .map(function(m){ return m.uid; });
    return scored.length >= 2 ? [{label: "", uids: scored}] : [];
  }
  function settleGameItems(trip){
    var out = [];
    (trip.itinerary || []).forEach(function(d){
      var games = gamesForDay(trip, d.id).filter(function(g){ return gameStake(trip, d.id, g.id); });
      if(!games.length) return;
      var info = holeInfoFor(trip, d.id);
      settleGroupsForDay(trip, d.id).forEach(function(gr){
        var players = gr.uids.map(function(u){ return memberByUid(trip, u); }).filter(Boolean);
        games.forEach(function(g){
          var m = gameMoney(trip, d.id, g.id, players, info);
          if(!m) return;
          out.push({day: d.label || "", game: g.name, group: gr.label, net: m.net, final: m.final});
        });
      });
    });
    return out;
  }
  function tripExpenses(trip){ return (trip.expenses || []).filter(function(e){ return e && e.amount > 0 && e.paidBy; }); }
  function settleTotals(trip){
    var total = {}, games = {}, costs = {};
    (trip.members || []).forEach(function(m){ total[m.uid] = 0; games[m.uid] = 0; costs[m.uid] = 0; });
    var add = function(map, u, v){ map[u] = (map[u] || 0) + v; total[u] = (total[u] || 0) + v; };
    settleGameItems(trip).forEach(function(it){ Object.keys(it.net).forEach(function(u){ add(games, u, it.net[u]); }); });
    tripExpenses(trip).forEach(function(e){
      var split = (e.split || []).filter(function(u){ return total.hasOwnProperty(u); });
      if(!split.length) return;
      add(costs, e.paidBy, e.amount);
      var share = e.amount / split.length;
      split.forEach(function(u){ add(costs, u, -share); });
    });
    return {total: total, games: games, costs: costs};
  }
  function settlePayments(net){
    var pos = [], neg = [];
    Object.keys(net).forEach(function(u){ var v = Math.round(net[u] * 100) / 100; if(v > 0) pos.push({u: u, v: v}); else if(v < 0) neg.push({u: u, v: -v}); });
    pos.sort(function(a, b){ return b.v - a.v; }); neg.sort(function(a, b){ return b.v - a.v; });
    var out = [];
    while(pos.length && neg.length){
      var amt = Math.round(Math.min(pos[0].v, neg[0].v) * 100) / 100;
      if(amt >= 0.01) out.push({from: neg[0].u, to: pos[0].u, amt: amt});
      pos[0].v -= amt; neg[0].v -= amt;
      if(pos[0].v < 0.005) pos.shift(); if(neg[0].v < 0.005) neg.shift();
    }
    return out;
  }
  function money2(n){ var r = Math.round(n * 100) / 100; return "$" + (r % 1 ? r.toFixed(2) : String(r)); }
  function venmoUrl(handle, amt, note){
    var h = String(handle || "").replace(/^@/, "").trim();
    return "https://venmo.com/" + encodeURIComponent(h) + "?txn=pay&amount=" + encodeURIComponent((Math.round(amt * 100) / 100).toFixed(2)) + "&note=" + encodeURIComponent(note);
  }
  function settleText(trip){
    var st = settleTotals(trip), pays = settlePayments(st.total);
    var nm = function(u){ return (memberByUid(trip, u) || {}).name || "?"; };
    var lines = [(trip.name || "Trip") + " · Settle up", ""];
    if(!pays.length) lines.push("Everyone's square.");
    pays.forEach(function(p){ lines.push(nm(p.from) + " pays " + nm(p.to) + " " + money2(p.amt)); });
    lines.push("", "Sent from GolfTripOS");
    return lines.join("\n");
  }

  // ----- actions -----
  function settleSaveExpenses(list){
    var trip = state.currentTrip, db = getDb(); if(!trip || !db) return;
    trip.expenses = list;
    db.doc("trips/" + trip.id).update({expenses: list}).catch(function(){});
    render();
  }
  function openExpenseForm(){
    var trip = state.currentTrip; if(!trip) return;
    var going = (trip.members || []).filter(function(m){ return m.rsvp !== "out"; }).map(function(m){ return m.uid; });
    state.expenseForm = {desc: "", amount: "", paidBy: myUid() && going.indexOf(myUid()) !== -1 ? myUid() : (going[0] || ""), split: going.slice(), error: null};
    render();
    setTimeout(function(){ var el = document.getElementById("ex-desc"); if(el) el.focus(); }, 30);
  }
  function closeExpenseForm(){ state.expenseForm = null; render(); }
  function captureExpense(){
    var f = state.expenseForm; if(!f) return;
    var d = document.getElementById("ex-desc"); if(d) f.desc = d.value;
    var a = document.getElementById("ex-amt"); if(a) f.amount = a.value;
    var p = document.getElementById("ex-paid"); if(p) f.paidBy = p.value;
  }
  function toggleExpenseSplit(uid){
    captureExpense(); var f = state.expenseForm; if(!f) return;
    var i = f.split.indexOf(uid); if(i === -1) f.split.push(uid); else f.split.splice(i, 1);
    render();
  }
  function saveExpense(){
    captureExpense(); var f = state.expenseForm, trip = state.currentTrip; if(!f || !trip) return;
    var desc = String(f.desc || "").trim();
    var amt = parseFloat(String(f.amount || "").replace(/[^0-9.]/g, ""));
    if(!desc){ f.error = "What was it for? (e.g. the house, Friday dinner)"; render(); return; }
    if(isNaN(amt) || amt <= 0 || amt > 100000){ f.error = "Enter the total amount paid."; render(); return; }
    if(!f.paidBy){ f.error = "Pick who paid."; render(); return; }
    if(!f.split.length){ f.error = "Pick at least one person to split it with."; render(); return; }
    var list = (trip.expenses || []).slice();
    list.push({id: genId("ex"), desc: desc.slice(0, 80), amount: Math.round(amt * 100) / 100, paidBy: f.paidBy, split: f.split.slice(), by: state.profile ? state.profile.name : "", at: nowIso()});
    state.expenseForm = null;
    settleSaveExpenses(list);
  }
  function deleteExpense(id){
    var trip = state.currentTrip; if(!trip) return;
    settleSaveExpenses((trip.expenses || []).filter(function(e){ return e.id !== id; }));
  }
  function togglePaid(from, to, amt){
    var trip = state.currentTrip, db = getDb(); if(!trip || !db) return;
    var key = from + ">" + to, cur = (trip.settlePaid || {})[key];
    var val = cur === amt ? 0 : amt;
    trip.settlePaid = Object.assign({}, trip.settlePaid || {}); trip.settlePaid[key] = val;
    var patch = {settlePaid: {}}; patch.settlePaid[key] = val;
    db.doc("trips/" + trip.id).update(patch).catch(function(){});
    render();
  }
  function saveMyVenmo(){
    var trip = state.currentTrip, db = getDb(), me = myUid(); if(!trip || !db || !me) return;
    var el = document.getElementById("my-venmo"); if(!el) return;
    var v = String(el.value || "").trim().replace(/^@/, "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 30);
    var members = (trip.members || []).map(function(m){ if(m.uid !== me) return m; var r = Object.assign({}, m); if(v) r.venmo = v; else delete r.venmo; return r; });
    trip.members = members;
    db.doc("trips/" + trip.id).update({members: members}).catch(function(){});
    state.venmoSaved = true; render();
    setTimeout(function(){ state.venmoSaved = false; render(); }, 1500);
  }
  function copySettle(){
    var trip = state.currentTrip; if(!trip) return;
    var t = settleText(trip);
    var done = function(){ state.settleCopied = true; render(); setTimeout(function(){ state.settleCopied = false; render(); }, 1600); };
    try { navigator.clipboard.writeText(t).then(done, done); } catch(e){ done(); }
  }

  // ----- views -----
  function settleOverviewCard(trip){
    var st = isPremium(trip) ? settlePayments(settleTotals(trip).total) : [];
    var sub = !isPremium(trip) ? "Side bets and shared costs in one tab, squared up in the fewest payments."
      : (st.length ? st.length + " payment" + (st.length === 1 ? "" : "s") + " to square up" : "Everyone’s square so far");
    return '<button type="button" class="card settle-card" onclick="__gt.setTab(\'settle\')">' +
      '<span class="tile-ic sun" style="flex-shrink:0;">' + ICONS.money + '</span>' +
      '<div style="flex:1;min-width:0;text-align:left;"><div class="row" style="gap:8px;align-items:center;flex-wrap:wrap;"><div style="font:800 15px Inter;">Settle up</div>' + (isPremium(trip) ? '' : premiumBadge()) + '</div>' +
        '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);">' + esc(sub) + '</div></div>' +
      '<div style="color:var(--text-tertiary);transform:rotate(-90deg);">' + ICONS.chevron + '</div></button>';
  }
  function renderExpenseForm(trip){
    var f = state.expenseForm;
    var going = (trip.members || []).filter(function(m){ return m.rsvp !== "out"; });
    var amt = parseFloat(String(f.amount || "").replace(/[^0-9.]/g, ""));
    var each = !isNaN(amt) && amt > 0 && f.split.length ? money2(amt / f.split.length) + " each" : "";
    return '<div class="card col" style="gap:10px;">' +
      '<div class="row" style="gap:10px;">' +
        '<div class="col" style="flex:2;min-width:0;gap:4px;"><label class="flabel" for="ex-desc">What for</label><input class="field" id="ex-desc" placeholder="The house, Friday dinner…" value="' + esc(f.desc) + '"></div>' +
        '<div class="col" style="flex:1;min-width:0;gap:4px;"><label class="flabel" for="ex-amt">Total $</label><input class="field" id="ex-amt" inputmode="decimal" placeholder="0" value="' + esc(f.amount) + '" oninput="this.value=this.value.replace(/[^0-9.]/g,\'\')"></div>' +
      '</div>' +
      '<div class="col" style="gap:4px;"><label class="flabel" for="ex-paid">Paid by</label><select class="field" id="ex-paid">' +
        going.map(function(m){ return '<option value="' + esc(m.uid) + '"' + (f.paidBy === m.uid ? ' selected' : '') + '>' + esc(m.name) + '</option>'; }).join("") + '</select></div>' +
      '<div class="col" style="gap:6px;"><div class="between"><label class="flabel" style="margin:0;">Split between</label><span style="font:600 12px Inter;color:var(--text-secondary);">' + esc(each) + '</span></div>' +
        '<div class="join-chips">' + going.map(function(m){ var on = f.split.indexOf(m.uid) !== -1; return '<button type="button" class="join-chip' + (on ? ' on' : '') + '" onclick="__gt.toggleExpenseSplit(\'' + m.uid + '\')">' + esc(firstName(m.name)) + '</button>'; }).join("") + '</div></div>' +
      (f.error ? '<div class="banner banner-danger">' + esc(f.error) + '</div>' : '') +
      '<div class="row" style="gap:8px;"><button class="btn btn-primary btn-sm" style="flex:1;" onclick="__gt.saveExpense()">Add cost</button><button class="btn btn-secondary btn-sm" style="flex:1;" onclick="__gt.closeExpenseForm()">Cancel</button></div>' +
    '</div>';
  }
  function renderSettleTab(trip){
    if(!isPremium(trip)) return '<div class="col" style="gap:16px;">' +
      premiumLock(trip, "Settle up", "Square up the whole trip at the end: every side bet plus the house, dinners and carts, in the fewest payments.",
        ["Every game with a bet, from every day and group, added up automatically", "Shared costs split however you want", "Who pays who, with Venmo buttons and a paid check-off", "One summary to text the group"]) + '</div>';
    var me = myUid(), meRec = myMemberRecord(trip);
    var nm = function(u){ return (memberByUid(trip, u) || {}).name || "?"; };
    var st = settleTotals(trip), pays = settlePayments(st.total), paid = trip.settlePaid || {};
    var items = settleGameItems(trip), costs = tripExpenses(trip);
    var paidCount = pays.filter(function(p){ return paid[p.from + ">" + p.to] === p.amt; }).length;
    var note = (trip.name || "Golf trip") + " settle up";
    var payHtml = pays.length ? pays.map(function(p){
      var key = p.from + ">" + p.to, isPaid = paid[key] === p.amt;
      var rec = memberByUid(trip, p.to) || {};
      var venmo = !isPaid && rec.venmo && me === p.from ? '<a class="btn btn-secondary btn-sm venmo-btn" href="' + esc(venmoUrl(rec.venmo, p.amt, note)) + '" target="_blank" rel="noopener noreferrer">Venmo</a>' : '';
      return '<div class="pay-row' + (isPaid ? ' paid' : '') + '">' +
        '<button class="pay-check" onclick="__gt.togglePaid(\'' + p.from + '\',\'' + p.to + '\',' + p.amt + ')" aria-label="Mark paid">' + (isPaid ? ICONS.check : '') + '</button>' +
        '<div style="flex:1;min-width:0;"><div style="font:700 14px Inter;">' + esc(firstName(nm(p.from))) + (p.from === me ? ' (you)' : '') + ' pays ' + esc(firstName(nm(p.to))) + (p.to === me ? ' (you)' : '') + '</div>' +
          (rec.venmo ? '<div style="font:500 11.5px Inter;color:var(--text-tertiary);">Venmo @' + esc(rec.venmo) + '</div>' : '') + '</div>' +
        '<div class="pay-amt">' + money2(p.amt) + '</div>' + venmo + '</div>';
    }).join("") : '<div style="font:600 13.5px Inter;">Everyone’s square. Nobody owes anything yet.</div>';
    var netRows = Object.keys(st.total).filter(function(u){ return Math.abs(st.total[u]) >= 0.005 || Math.abs(st.games[u]) >= 0.005 || Math.abs(st.costs[u]) >= 0.005; })
      .sort(function(a, b){ return st.total[b] - st.total[a]; }).map(function(u){
        var v = st.total[u];
        var bits = []; if(Math.abs(st.games[u]) >= 0.005) bits.push("bets " + fmtMoney(st.games[u])); if(Math.abs(st.costs[u]) >= 0.005) bits.push("costs " + fmtMoney(st.costs[u]));
        return '<div class="lbrow"><div class="lb-name">' + esc(nm(u)) + '<div class="lb-sub">' + esc(bits.join(" · ")) + '</div></div><div class="lb-score money ' + (v > 0.004 ? "up" : v < -0.004 ? "down" : "") + '">' + fmtMoney(v) + '</div></div>';
      }).join("");
    var costHtml = costs.length ? costs.map(function(e){
      var n = (e.split || []).length;
      return '<div class="row" style="gap:10px;padding:8px 0;border-top:1px solid var(--border-subtle);">' +
        '<div style="flex:1;min-width:0;"><div style="font:700 13.5px Inter;">' + esc(e.desc) + '</div>' +
          '<div style="font:500 12px Inter;color:var(--text-secondary);">' + esc(firstName(nm(e.paidBy))) + ' paid · split ' + n + ' way' + (n === 1 ? '' : 's') + ' (' + money2(e.amount / Math.max(1, n)) + ' each)</div></div>' +
        '<div style="font:800 14px Inter;">' + money2(e.amount) + '</div>' +
        '<button class="item-icon-btn danger" onclick="__gt.deleteExpense(\'' + e.id + '\')" aria-label="Remove ' + esc(e.desc) + '">' + ICONS.trash + '</button></div>';
    }).join("") : '<div style="font:500 12.5px Inter;color:var(--text-secondary);">Add the house, dinners, carts or anything someone fronted.</div>';
    var gameHtml = items.length ? items.map(function(it){
      var w = Object.keys(it.net).filter(function(u){ return Math.abs(it.net[u]) >= 0.005; }).sort(function(a, b){ return it.net[b] - it.net[a]; })
        .map(function(u){ return firstName(nm(u)) + " " + fmtMoney(it.net[u]); });
      return '<div style="padding:8px 0;border-top:1px solid var(--border-subtle);"><div class="between"><div style="font:700 13.5px Inter;">' + esc([it.day, it.game, it.group].filter(Boolean).join(" · ")) + '</div>' +
        '<span class="arr-pill ' + (it.final ? 'st-done' : 'st-soon') + '">' + (it.final ? 'Final' : 'In progress') + '</span></div>' +
        '<div style="font:500 12.5px Inter;color:var(--text-secondary);">' + esc(w.length ? w.join(" · ") : "Even so far") + '</div></div>';
    }).join("") : '<div style="font:500 12.5px Inter;color:var(--text-secondary);">No bets yet. Set a dollar amount on any game in the scorecard’s Game tab and it shows up here.</div>';
    var sms = "sms:?&body=" + encodeURIComponent(settleText(trip));
    return '<div class="col" style="gap:16px;">' +
      '<div class="card col" style="gap:10px;">' +
        '<div class="between"><div style="font:800 16px Inter;">Who pays who</div>' + (pays.length ? '<span style="font:600 12px Inter;color:var(--text-secondary);">' + paidCount + ' of ' + pays.length + ' paid</span>' : '') + '</div>' +
        payHtml +
        (pays.length ? '<div class="row" style="gap:8px;"><a class="btn btn-secondary btn-sm" style="flex:1;" href="' + esc(sms) + '">' + ICONS.chat + ' Text the group</a><button class="btn btn-secondary btn-sm" style="flex:1;" onclick="__gt.copySettle()">' + (state.settleCopied ? 'Copied!' : 'Copy') + '</button></div>' : '') +
      '</div>' +
      (netRows ? '<div class="col" style="gap:8px;"><div class="section-label">Up and down</div><div class="card" style="padding:4px 12px;">' + netRows + '</div></div>' : '') +
      '<div class="col" style="gap:8px;"><div class="between"><div class="section-label">Shared costs</div>' + (state.expenseForm ? '' : '<button class="btn-ghost" style="border:none;font:700 13px Inter;" onclick="__gt.openExpenseForm()">' + ICONS.plus + ' Add cost</button>') + '</div>' +
        (state.expenseForm ? renderExpenseForm(trip) : '') +
        '<div class="card col" style="gap:0;padding:6px 14px;">' + costHtml + '</div></div>' +
      '<div class="col" style="gap:8px;"><div class="section-label">Side bets</div><div class="card col" style="gap:0;padding:6px 14px;">' + gameHtml + '</div></div>' +
      (meRec ? '<div class="col" style="gap:6px;"><label class="flabel" for="my-venmo">Your Venmo (so people can pay you)</label>' +
        '<div class="row" style="gap:8px;"><input class="field" id="my-venmo" placeholder="@username" autocapitalize="none" value="' + esc(meRec.venmo ? "@" + meRec.venmo : "") + '"><button class="btn btn-secondary btn-sm" onclick="__gt.saveMyVenmo()">' + (state.venmoSaved ? 'Saved' : 'Save') + '</button></div></div>' : '') +
      '<div style="font:500 11.5px/1.45 Inter;color:var(--text-tertiary);">Bets use the same Gross or Net setting as the scorecard. Payments happen in Venmo or however your group pays; this just keeps the tab.</div>' +
    '</div>';
  }

  // ----- Budget Tool: pre-trip cost estimate, split per person -----
  // trip.budgetItems = [{id, category, desc, amount, split:[uid...], by, at}]
  // This is a planning estimate only — nobody has "paid" anything here.
  // Real costs and bets, once the trip happens, still live in Settle Up.
  var BUDGET_CATEGORIES = [
    {id: "lodging", label: "Lodging"},
    {id: "golf", label: "Golf"},
    {id: "travel", label: "Travel"},
    {id: "food", label: "Food & drinks"},
    {id: "misc", label: "Misc."}
  ];
  function budgetCategoryLabel(cat){
    var found = BUDGET_CATEGORIES.filter(function(c){ return c.id === cat; })[0];
    return found ? found.label : (cat ? cat : "Other");
  }
  function tripBudgetItems(trip){ return (trip.budgetItems || []).filter(function(e){ return e && e.amount > 0 && e.split && e.split.length; }); }
  function budgetTotals(trip){
    var total = 0, perPerson = {};
    (trip.members || []).forEach(function(m){ perPerson[m.uid] = 0; });
    tripBudgetItems(trip).forEach(function(it){
      total += it.amount;
      var share = it.amount / it.split.length;
      it.split.forEach(function(u){ perPerson[u] = (perPerson[u] || 0) + share; });
    });
    return {total: total, perPerson: perPerson};
  }
  function budgetByCategory(trip){
    var sums = {};
    tripBudgetItems(trip).forEach(function(it){
      var k = it.category || "";
      sums[k] = (sums[k] || 0) + it.amount;
    });
    var order = BUDGET_CATEGORIES.map(function(c){ return c.id; }).concat([""]);
    return order.filter(function(k){ return sums[k] > 0; }).map(function(k){ return {id: k, label: budgetCategoryLabel(k), amount: sums[k]}; });
  }
  function budgetSaveItems(list){
    var trip = state.currentTrip, db = getDb(); if(!trip || !db) return;
    trip.budgetItems = list;
    db.doc("trips/" + trip.id).update({budgetItems: list}).catch(function(){});
    render();
  }
  function openBudgetForm(){
    var trip = state.currentTrip; if(!trip) return;
    var going = (trip.members || []).filter(function(m){ return m.rsvp !== "out"; }).map(function(m){ return m.uid; });
    state.budgetForm = {category: "", desc: "", amount: "", split: going.slice(), error: null};
    render();
    setTimeout(function(){ var el = document.getElementById("bud-desc"); if(el) el.focus(); }, 30);
  }
  function closeBudgetForm(){ state.budgetForm = null; render(); }
  function captureBudget(){
    var f = state.budgetForm; if(!f) return;
    var d = document.getElementById("bud-desc"); if(d) f.desc = d.value;
    var a = document.getElementById("bud-amt"); if(a) f.amount = a.value;
  }
  function setBudgetCategory(cat){
    captureBudget(); var f = state.budgetForm; if(!f) return;
    f.category = f.category === cat ? "" : cat;
    if(f.category && !f.desc) f.desc = budgetCategoryLabel(f.category);
    render();
  }
  function toggleBudgetSplit(uid){
    captureBudget(); var f = state.budgetForm; if(!f) return;
    var i = f.split.indexOf(uid); if(i === -1) f.split.push(uid); else f.split.splice(i, 1);
    render();
  }
  function saveBudgetItem(){
    captureBudget(); var f = state.budgetForm, trip = state.currentTrip; if(!f || !trip) return;
    var desc = String(f.desc || "").trim();
    var amt = parseFloat(String(f.amount || "").replace(/[^0-9.]/g, ""));
    if(!desc){ f.error = "What's this estimate for? (e.g. lodging, flights)"; render(); return; }
    if(isNaN(amt) || amt <= 0 || amt > 1000000){ f.error = "Enter the estimated total cost."; render(); return; }
    if(!f.split.length){ f.error = "Pick at least one person this applies to."; render(); return; }
    var list = (trip.budgetItems || []).slice();
    list.push({id: genId("bud"), category: f.category || "", desc: desc.slice(0, 80), amount: Math.round(amt * 100) / 100, split: f.split.slice(), by: state.profile ? state.profile.name : "", at: nowIso()});
    state.budgetForm = null;
    budgetSaveItems(list);
  }
  function deleteBudgetItem(id){
    var trip = state.currentTrip; if(!trip) return;
    budgetSaveItems((trip.budgetItems || []).filter(function(e){ return e.id !== id; }));
  }
  function budgetOverviewCard(trip){
    var sub;
    if(isPremium(trip)){
      var items = tripBudgetItems(trip);
      if(!items.length) sub = "Add estimated costs to build a per-person budget.";
      else {
        var tot = budgetTotals(trip);
        var going = (trip.members || []).filter(function(m){ return m.rsvp !== "out"; });
        var avg = going.length ? tot.total / going.length : tot.total;
        sub = money2(tot.total) + " total · " + money2(avg) + "/person avg";
      }
    } else {
      sub = "Plan the trip's costs before anyone pays a dime — lodging, golf, travel, food, split however you want.";
    }
    return '<button type="button" class="card budget-card" onclick="__gt.setTab(\'budget\')">' +
      '<span class="tile-ic sun" style="flex-shrink:0;">' + ICONS.wallet + '</span>' +
      '<div style="flex:1;min-width:0;text-align:left;"><div class="row" style="gap:8px;align-items:center;flex-wrap:wrap;"><div style="font:800 15px Inter;">Budget</div>' + (isPremium(trip) ? '' : premiumBadge()) + '</div>' +
        '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);">' + esc(sub) + '</div></div>' +
      '<div style="color:var(--text-tertiary);transform:rotate(-90deg);">' + ICONS.chevron + '</div></button>';
  }
  function renderBudgetForm(trip){
    var f = state.budgetForm;
    var going = (trip.members || []).filter(function(m){ return m.rsvp !== "out"; });
    var amt = parseFloat(String(f.amount || "").replace(/[^0-9.]/g, ""));
    var each = !isNaN(amt) && amt > 0 && f.split.length ? money2(amt / f.split.length) + " each" : "";
    return '<div class="card col" style="gap:10px;">' +
      '<div class="col" style="gap:6px;"><label class="flabel">Category (optional)</label><div class="miniseg" style="flex-wrap:wrap;">' +
        BUDGET_CATEGORIES.map(function(c){ return '<button class="' + (f.category === c.id ? "on" : "") + '" onclick="__gt.setBudgetCategory(\'' + c.id + '\')">' + esc(c.label) + '</button>'; }).join("") +
      '</div></div>' +
      '<div class="row" style="gap:10px;">' +
        '<div class="col" style="flex:2;min-width:0;gap:4px;"><label class="flabel" for="bud-desc">What for</label><input class="field" id="bud-desc" placeholder="Lodging, flights, green fees…" value="' + esc(f.desc) + '"></div>' +
        '<div class="col" style="flex:1;min-width:0;gap:4px;"><label class="flabel" for="bud-amt">Estimated $</label><input class="field" id="bud-amt" inputmode="decimal" placeholder="0" value="' + esc(f.amount) + '" oninput="this.value=this.value.replace(/[^0-9.]/g,\'\')"></div>' +
      '</div>' +
      '<div class="col" style="gap:6px;"><div class="between"><label class="flabel" style="margin:0;">Split between</label><span style="font:600 12px Inter;color:var(--text-secondary);">' + esc(each) + '</span></div>' +
        '<div class="join-chips">' + going.map(function(m){ var on = f.split.indexOf(m.uid) !== -1; return '<button type="button" class="join-chip' + (on ? ' on' : '') + '" onclick="__gt.toggleBudgetSplit(\'' + m.uid + '\')">' + esc(firstName(m.name)) + '</button>'; }).join("") + '</div></div>' +
      (f.error ? '<div class="banner banner-danger">' + esc(f.error) + '</div>' : '') +
      '<div class="row" style="gap:8px;"><button class="btn btn-primary btn-sm" style="flex:1;" onclick="__gt.saveBudgetItem()">Add to budget</button><button class="btn btn-secondary btn-sm" style="flex:1;" onclick="__gt.closeBudgetForm()">Cancel</button></div>' +
    '</div>';
  }
  function renderBudgetTab(trip){
    if(!isPremium(trip)) return '<div class="col" style="gap:16px;">' +
      premiumLock(trip, "Budget", "Plan the trip's costs before anyone pays a dime: lodging, golf, travel and food, split out per person so everyone knows what to set aside.",
        ["Estimate every cost category up front", "See each person's share before you collect a dime", "One place to update as real numbers come in"]) + '</div>';
    var items = tripBudgetItems(trip);
    var tot = budgetTotals(trip);
    var going = (trip.members || []).filter(function(m){ return m.rsvp !== "out"; });
    var avg = going.length ? tot.total / going.length : 0;

    var summary = '<div class="card col" style="gap:4px;align-items:center;text-align:center;padding:20px 16px;">' +
      '<div style="font:700 11.5px Inter;letter-spacing:.06em;color:var(--text-tertiary);">ESTIMATED TRIP COST</div>' +
      '<div style="font:800 26px Inter;">' + money2(tot.total) + '</div>' +
      '<div style="font:600 13px Inter;color:var(--text-secondary);">' + (going.length ? money2(avg) + ' per person avg · ' + going.length + ' going' : 'Add members to split the cost') + '</div>' +
    '</div>';

    var perPersonRows = going.map(function(m){ return {uid: m.uid, name: m.name, share: tot.perPerson[m.uid] || 0}; })
      .sort(function(a, b){ return b.share - a.share; })
      .map(function(r){ return '<div class="lbrow"><div class="lb-name">' + esc(r.name) + '</div><div class="lb-score">' + money2(r.share) + '</div></div>'; }).join("");

    var byCat = budgetByCategory(trip);
    var catRows = byCat.length ? byCat.map(function(c){
      return '<div class="row" style="padding:8px 0;border-top:1px solid var(--border-subtle);"><div style="flex:1;font:700 13.5px Inter;">' + esc(c.label) + '</div><div style="font:800 14px Inter;">' + money2(c.amount) + '</div></div>';
    }).join("") : "";

    var itemHtml = items.length ? items.map(function(it){
      var n = it.split.length;
      return '<div class="row" style="gap:10px;padding:8px 0;border-top:1px solid var(--border-subtle);">' +
        '<div style="flex:1;min-width:0;"><div style="font:700 13.5px Inter;">' + esc(it.desc) + '</div>' +
          '<div style="font:500 12px Inter;color:var(--text-secondary);">' + (it.category ? esc(budgetCategoryLabel(it.category)) + ' · ' : '') + 'split ' + n + ' way' + (n === 1 ? '' : 's') + ' (' + money2(it.amount / Math.max(1, n)) + ' each)</div></div>' +
        '<div style="font:800 14px Inter;">' + money2(it.amount) + '</div>' +
        '<button class="item-icon-btn danger" onclick="__gt.deleteBudgetItem(\'' + it.id + '\')" aria-label="Remove ' + esc(it.desc) + '">' + ICONS.trash + '</button></div>';
    }).join("") : '<div style="font:500 12.5px Inter;color:var(--text-secondary);">Add lodging, golf, travel or food to start building the estimate.</div>';

    return '<div class="col" style="gap:16px;">' +
      summary +
      (going.length ? '<div class="col" style="gap:8px;"><div class="section-label">Per person</div><div class="card" style="padding:2px 12px;">' + perPersonRows + '</div></div>' : '') +
      (catRows ? '<div class="col" style="gap:8px;"><div class="section-label">By category</div><div class="card col" style="gap:0;padding:6px 14px;">' + catRows + '</div></div>' : '') +
      '<div class="col" style="gap:8px;"><div class="between"><div class="section-label">Line items</div>' + (state.budgetForm ? '' : '<button class="btn-ghost" style="border:none;font:700 13px Inter;" onclick="__gt.openBudgetForm()">' + ICONS.plus + ' Add cost</button>') + '</div>' +
        (state.budgetForm ? renderBudgetForm(trip) : '') +
        '<div class="card col" style="gap:0;padding:6px 14px;">' + itemHtml + '</div></div>' +
      '<div style="font:500 11.5px/1.45 Inter;color:var(--text-tertiary);">This is a planning estimate, not real charges. Once the trip happens, actual costs and bets live in Settle Up.</div>' +
    '</div>';
  }

  // ----- Trip Recap: final standings + each day's low round, members-only -----
  function recapOverviewCard(trip){
    if(!recapEligible(trip)) return "";
    // Free (not part of the Trip Pass): the recap is what people forward to
    // friends after the trip, so it's built to be shared.
    var played = tripStandings(trip).filter(function(r){ return r.rounds; });
    var sub = played.length ? played[0].name + " leads the clubhouse · tap to see and share the recap" : "The final leaderboard and each day's low round, ready to share.";
    return '<button type="button" class="card recap-card" onclick="__gt.setTab(\'recap\')">' +
      '<span class="tile-ic sun" style="flex-shrink:0;">' + ICONS.medal + '</span>' +
      '<div style="flex:1;min-width:0;text-align:left;"><div class="row" style="gap:8px;align-items:center;flex-wrap:wrap;"><div style="font:800 15px Inter;">Trip Recap</div></div>' +
        '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);">' + esc(sub) + '</div></div>' +
      '<div style="color:var(--text-tertiary);transform:rotate(-90deg);">' + ICONS.chevron + '</div></button>';
  }
  function renderRecapTab(trip){
    var me = myUid();
    var net = scoringMode() === "net";
    var tr = tripStandings(trip);
    var played = tr.filter(function(r){ return r.rounds; });
    var champ = played[0];
    var days = roundDays(trip);

    var champCard = champ ? '<div class="card col recap-champ" style="gap:4px;align-items:center;text-align:center;padding:22px 16px;">' +
        '<div style="font:700 11.5px Inter;letter-spacing:.06em;color:var(--text-tertiary);">TRIP CHAMPION</div>' +
        '<div style="font:800 22px Inter;">' + esc(champ.name) + '</div>' +
        '<div style="font:600 13px Inter;color:var(--text-secondary);">' + champ.rounds + ' round' + (champ.rounds === 1 ? '' : 's') + ' · ' + fmtToPar(net ? champ.netToPar : champ.toPar) + (net ? ' net' : ' gross') + '</div>' +
      '</div>' : '';

    var colHead = '<div class="lbrow lbhead"><div class="lb-pos"></div><div class="lb-name">Ranked by ' + (net ? "net" : "gross") + '</div><div class="lb-col' + (!net ? " sel" : "") + '">Gross</div><div class="lb-col' + (net ? " sel" : "") + '">Net</div></div>';
    var rows = tr.map(function(r){
      return '<div class="lbrow' + (r.uid === me ? " me" : "") + '"><div class="lb-pos">' + esc(r.pos) + '</div>' +
        '<div class="lb-name">' + esc(r.name) + '<div class="lb-sub">' + (r.rounds ? r.rounds + ' round' + (r.rounds === 1 ? '' : 's') + ' · ' + r.strokes + ' gross · ' + r.net + ' net' : 'No rounds played') + '</div></div>' +
        lbCols(r.rounds ? fmtToPar(r.toPar) : "–", r.rounds ? fmtToPar(r.netToPar) : "–", r.rounds && r.toPar < 0, r.rounds && r.netToPar < 0) + '</div>';
    }).join("");

    var dayCards = days.length ? days.map(function(d){
      var st = dayStandings(trip, d.id);
      var winner = st.rows.filter(function(r){ return r.thru; })[0];
      var course = courseNameForDay(trip, d.id);
      var winnerScore = winner ? (st.info ? fmtToPar(net ? winner.netToPar : winner.toPar) : String(net ? winner.net : winner.strokes)) + (net ? ' net' : ' gross') : "";
      return '<div class="card row" style="gap:10px;align-items:center;' + (winner ? 'cursor:pointer;' : '') + '"' + (winner ? ' role="button" onclick="__gt.openDayRecap(\'' + esc(d.id) + '\')"' : '') + '>' +
        '<div style="flex:1;min-width:0;"><div style="font:700 13.5px Inter;">' + esc(d.label) + '</div>' +
          '<div style="font:500 12px Inter;color:var(--text-secondary);">' + esc(course || "") + '</div></div>' +
        (winner ? '<div style="text-align:right;flex-shrink:0;"><div style="font:800 14px Inter;">' + esc(winner.name) + '</div>' +
          '<div style="font:600 12px Inter;color:var(--text-secondary);">' + esc(winnerScore) + '</div></div>'
          : '<div style="font:500 12px Inter;color:var(--text-tertiary);flex-shrink:0;">No scores yet</div>') +
        '</div>';
    }).join("") : '<div class="emptylist">No rounds with scores yet.</div>';

    return '<div class="col" style="gap:16px;">' +
      champCard +
      '<div class="col" style="gap:8px;"><div class="section-label">Final standings</div><div class="card" style="padding:2px 12px;">' + colHead + rows + '</div></div>' +
      '<div class="col" style="gap:8px;"><div class="section-label">Day by day</div>' + dayCards + '</div>' +
      (played.length ? '<button class="btn btn-primary btn-block" onclick="__gt.openShareRecap()">' + ICONS.share + ' Share the recap</button>' +
        '<div style="font:500 11.5px/1.45 Inter;color:var(--text-tertiary);text-align:center;margin-top:-8px;">Text or email it to friends who weren’t on the trip.</div>' : '') +
      (isRound(trip) ? '' : '<div style="font:500 11.5px/1.45 Inter;color:var(--text-tertiary);text-align:center;">📧 Everyone on the trip with an email gets this recap the day after the trip ends.</div>') +
    '</div>';
  }
  function recapText(trip){
    var net = scoringMode() === "net";
    var played = tripStandings(trip).filter(function(r){ return r.rounds; });
    var lines = ["\uD83C\uDFC6 " + (trip.name || "Golf trip") + " \u2014 Trip Recap"];
    var where = normalizeDestination(trip.destination) || "";
    var when = trip.startDate ? fmtDateRange(trip.startDate, trip.endDate) : "";
    if(where || when) lines.push([where, when].filter(Boolean).join(" \u00b7 "));
    if(played.length){
      var c = played[0];
      lines.push(""); lines.push("Champion: " + c.name + " (" + fmtToPar(net ? c.netToPar : c.toPar) + (net ? " net" : " gross") + ")");
      lines.push(""); lines.push("Final standings (" + (net ? "net" : "gross") + ")");
      played.forEach(function(r){ lines.push(r.pos + ". " + r.name + " " + fmtToPar(net ? r.netToPar : r.toPar) + " \u00b7 " + r.rounds + " round" + (r.rounds === 1 ? "" : "s")); });
    }
    var days = roundDays(trip), dl = [];
    days.forEach(function(d){
      var st = dayStandings(trip, d.id);
      var w = st.rows.filter(function(r){ return r.thru; })[0];
      if(!w) return;
      var course = courseNameForDay(trip, d.id);
      dl.push(d.label + (course ? " \u2014 " + course : "") + ": " + w.name + " " + (net ? w.net + " net" : w.strokes));
    });
    if(dl.length){ lines.push(""); lines.push("Low round each day"); dl.forEach(function(x){ lines.push(x); }); }
    var site = "";
    try { site = window.__GT_BETA ? window.location.origin : ""; } catch(e){}
    lines.push(""); lines.push("Planned with GolfTripOS" + (site ? ": " + site : ""));
    return lines.join("\n");
  }
  function openShareRecap(){
    var trip = state.currentTrip; if(!trip) return;
    var text = recapText(trip);
    if(navigator.share && window.__GT_BETA){
      navigator.share({title: (trip.name || "Golf trip") + " recap", text: text}).catch(function(err){
        if(err && err.name === "AbortError") return;
        state.lbShare = "recap"; render();
      });
      return;
    }
    state.lbShare = "recap"; state.lbCopied = false; render();
  }

  // ---------- daily recap ----------
  // After each round: the day's winner, low gross and low net, high and low
  // in each group, games and money, where the trip leaderboard stands now,
  // and a few fun facts. The day-recap edge function pushes a heads-up to
  // every phone on the trip about 30 minutes after the last group posts a
  // final score (email for anyone without phone alerts).
  function dayIndex(trip, dayId){
    var itin = trip.itinerary || [];
    for(var i = 0; i < itin.length; i++) if(itin[i].id === dayId) return i;
    return -1;
  }
  function dayLabelOf(trip, dayId){
    var i = dayIndex(trip, dayId); var d = (trip.itinerary || [])[i];
    return d ? (d.label || ("Day " + (i + 1))) : "Round";
  }
  function dayRecapData(trip, dayId){
    var st = dayStandings(trip, dayId), info = st.info;
    var rows = st.rows;
    var groups = dayGroups(trip, dayId).filter(function(g){ return g.uids.length; });
    var inGroup = function(uid){ return groups.some(function(g){ return g.uids.indexOf(uid) !== -1; }); };
    var expected = rows.filter(function(r){ return r.thru > 0 || (groups.length && inGroup(r.uid)); });
    var done = rows.filter(function(r){ return r.thru >= 18; });
    var waiting = expected.filter(function(r){ return r.thru < 18; });
    var complete = done.length > 0 && waiting.length === 0;
    var byGross = done.slice().sort(function(a, b){ return a.strokes - b.strokes; });
    var byNet = done.slice().sort(function(a, b){ return a.net - b.net; });
    var lowGross = byGross.length ? byGross.filter(function(r){ return r.strokes === byGross[0].strokes; }) : [];
    var lowNet = byNet.length ? byNet.filter(function(r){ return r.net === byNet[0].net; }) : [];
    var useNet = scoringMode() === "net";
    var winners = useNet ? lowNet : lowGross;

    var grpList = groups.length
      ? groups.map(function(g){ return {label: groupLabel(trip, dayId, g), uids: g.uids}; })
      : (done.length ? [{label: "", uids: done.map(function(r){ return r.uid; })}] : []);
    var groupsOut = grpList.map(function(g){
      var gr = done.filter(function(r){ return g.uids.indexOf(r.uid) !== -1; }).sort(function(a, b){ return a.strokes - b.strokes || a.net - b.net; });
      return {label: g.label, rows: gr, low: gr[0] || null, high: gr.length > 1 ? gr[gr.length - 1] : null};
    }).filter(function(g){ return g.rows.length; });

    // Games and money (same math as the scorecard's bet cards and Settle Up).
    var games = gamesForDay(trip, dayId), gameLines = [], money = {}, anyMoney = false;
    settleGroupsForDay(trip, dayId).forEach(function(gr){
      var players = gr.uids.map(function(u){ return memberByUid(trip, u); }).filter(Boolean);
      games.forEach(function(g){
        var m = gameMoney(trip, dayId, g.id, players, info);
        if(m){
          anyMoney = true;
          Object.keys(m.net).forEach(function(u){ money[u] = (money[u] || 0) + m.net[u]; });
          gameLines.push({game: g.name, group: gr.label, lines: m.lines});
        }
      });
    });
    games.forEach(function(g){
      var w = ((trip.gameResults || {})[dayId] || {})[g.id];
      if(w && memberByUid(trip, w) && !gameLines.some(function(x){ return x.game === g.name; }))
        gameLines.push({game: g.name, group: "", lines: [memberByUid(trip, w).name + " won"]});
    });
    var moneyRowsOut = anyMoney ? Object.keys(money).filter(function(u){ return Math.abs(money[u]) >= 0.005; })
      .sort(function(a, b){ return money[b] - money[a]; })
      .map(function(u){ var m = memberByUid(trip, u); return {uid: u, name: m ? m.name : "?", amt: money[u]}; }) : [];

    // Trip leaderboard after this day, with moves since the day before.
    var idx = dayIndex(trip, dayId), itin = trip.itinerary || [];
    var through = function(n){ return tripStandings(Object.assign({}, trip, {itinerary: itin.slice(0, n)})); };
    var posNum = function(p){ var n = parseInt(String(p).replace(/^T/, ""), 10); return isNaN(n) ? null : n; };
    var before = {}; if(idx > 0) through(idx).forEach(function(r){ if(r.rounds) before[r.uid] = posNum(r.pos); });
    var standings = idx < 0 ? [] : through(idx + 1).filter(function(r){ return r.rounds; }).map(function(r){
      var now = posNum(r.pos), was = before[r.uid];
      return {uid: r.uid, name: r.name, pos: r.pos, rounds: r.rounds, strokes: r.strokes, net: r.net, toPar: r.toPar, netToPar: r.netToPar,
        move: (was && now) ? was - now : 0};
    });
    var multiDay = standings.some(function(r){ return r.rounds > 1; });

    // Fun facts (need the course card for par).
    var facts = [];
    if(info){
      var birdies = {}, eagles = [], worst = null, bestHole = null;
      done.forEach(function(r){
        var h = playHoles(trip, dayId, r.uid);
        h.forEach(function(s, i){
          if(typeof s !== "number") return;
          var d = s - info.pars[i];
          if(d <= -2) eagles.push({name: r.name, hole: i + 1, s: s, d: d});
          else if(d === -1) birdies[r.uid] = (birdies[r.uid] || 0) + 1;
          if(d >= 3 && (!worst || d > worst.d)) worst = {name: r.name, hole: i + 1, s: s, d: d};
        });
      });
      eagles.forEach(function(e){ facts.push("🦅 " + firstName(e.name) + " made " + (e.d === -2 ? "eagle" : "albatross") + " on #" + e.hole); });
      var bk = Object.keys(birdies).sort(function(a, b){ return birdies[b] - birdies[a]; });
      if(bk.length){
        var top = birdies[bk[0]], who = bk.filter(function(u){ return birdies[u] === top; }).map(function(u){ return firstName(memberByUid(trip, u).name); });
        facts.push("🐦 Most birdies: " + who.join(" & ") + " (" + top + ")");
        var total = bk.reduce(function(a, u){ return a + birdies[u]; }, 0);
        if(total > top) facts.push("The group made " + total + " birdies");
      }
      if(worst) facts.push("💥 Blow-up hole: " + firstName(worst.name) + "’s " + worst.s + " on #" + worst.hole + " (par " + info.pars[worst.hole - 1] + ")");
    }
    var putters = done.map(function(r){ return {r: r, pt: puttTotals(trip, dayId, r.uid)}; }).filter(function(x){ return x.pt.holes === 18; });
    if(putters.length >= 2){
      var lowP = Math.min.apply(null, putters.map(function(x){ return x.pt.total; }));
      facts.push("🎯 Fewest putts: " + putters.filter(function(x){ return x.pt.total === lowP; }).map(function(x){ return firstName(x.r.name); }).join(" & ") + " (" + lowP + ")");
      var hi3 = Math.max.apply(null, putters.map(function(x){ return x.pt.three; }));
      if(hi3 >= 2) facts.push("😬 3-putt king: " + putters.filter(function(x){ return x.pt.three === hi3; }).map(function(x){ return firstName(x.r.name); }).join(" & ") + " (" + hi3 + ")");
    }

    return {dayId: dayId, label: dayLabelOf(trip, dayId), course: courseNameForDay(trip, dayId), info: info,
      complete: complete, done: done, waiting: waiting, lowGross: lowGross, lowNet: lowNet, winners: winners, useNet: useNet,
      groups: groupsOut, gameLines: gameLines, money: moneyRowsOut, standings: standings, multiDay: multiDay, facts: facts.slice(0, 6)};
  }
  // Days with at least one finished round, newest first.
  function recapDays(trip){
    return (trip.itinerary || []).filter(function(d){
      return dayStandings(trip, d.id).rows.some(function(r){ return r.thru >= 18; });
    }).reverse();
  }
  function scoreStr(r, info){ return info && r.toPar !== null ? r.strokes + " (" + fmtToPar(r.toPar) + ")" : String(r.strokes); }
  function netStr(r, info){ return info && r.netToPar !== null ? r.net + " (" + fmtToPar(r.netToPar) + ")" : String(r.net); }
  function namesOf(list){ return list.map(function(r){ return r.name; }).join(" & "); }
  function openDayRecap(dayId){
    state.recapDayId = dayId || null;
    state.tripTab = "dayrecap";
    render();
    try { window.scrollTo(0, 0); } catch(e){}
  }
  function dayRecapOverviewCard(trip){
    if(isRound(trip)) return "";
    var end = trip.endDate || trip.startDate;
    if(end && daysUntil(end) !== null && daysUntil(end) < -1) return ""; // after the trip, the Trip Recap takes over
    var days = recapDays(trip);
    if(!days.length) return "";
    var r = dayRecapData(trip, days[0].id);
    if(!r.winners.length) return "";
    var w = r.winners;
    var sub = (r.complete ? "" : "Still out: " + r.waiting.map(function(x){ return firstName(x.name); }).join(", ") + " · ") +
      firstName(w[0].name) + (w.length > 1 ? " +" + (w.length - 1) : "") + " " + (r.complete ? "wins" : "leads") + " with " + (r.useNet ? w[0].net + " net" : w[0].strokes);
    return '<button type="button" class="card recap-card" onclick="__gt.openDayRecap(\'' + esc(r.dayId) + '\')">' +
      '<span class="tile-ic sun" style="flex-shrink:0;">' + ICONS.trophy + '</span>' +
      '<div style="flex:1;min-width:0;text-align:left;"><div style="font:800 15px Inter;">' + esc(r.label) + ' recap' + (r.complete ? '' : ' · in progress') + '</div>' +
        '<div style="font:500 12.5px/1.45 Inter;color:var(--text-secondary);">' + esc(sub) + '</div></div>' +
      '<div style="color:var(--text-tertiary);transform:rotate(-90deg);">' + ICONS.chevron + '</div></button>';
  }
  function renderDayRecapTab(trip){
    var days = recapDays(trip);
    if(!days.length) return '<div class="col" style="gap:12px;"><div class="emptylist">No finished rounds yet. The recap appears here once someone posts a full 18.</div></div>';
    var dayId = state.recapDayId && days.some(function(d){ return d.id === state.recapDayId; }) ? state.recapDayId : days[0].id;
    var r = dayRecapData(trip, dayId), info = r.info, me = myUid();
    var chips = days.length > 1 ? '<div class="row" style="gap:6px;flex-wrap:wrap;">' + days.slice().reverse().map(function(d){
      return '<button class="join-chip' + (d.id === dayId ? ' on' : '') + '" onclick="__gt.openDayRecap(\'' + esc(d.id) + '\')">' + esc(d.label || "Round") + '</button>';
    }).join("") + '</div>' : '';
    var section = function(title, inner){ return '<div class="col" style="gap:8px;"><div class="section-label">' + title + '</div>' + inner + '</div>'; };
    var line = function(left, right, isMe, small){
      return '<div class="lbrow' + (isMe ? ' me' : '') + '"><div class="lb-name">' + left + '</div><div class="lb-score" style="text-align:right;' + (small ? 'font-size:15px;' : '') + '">' + right + '</div></div>';
    };
    var w = r.winners;
    var hero = '<div class="card col recap-champ" style="gap:4px;align-items:center;text-align:center;padding:20px 16px;">' +
      '<div style="font:700 11.5px Inter;letter-spacing:.06em;color:var(--text-tertiary);">' + esc(r.label.toUpperCase()) + (r.course ? ' · ' + esc(r.course.toUpperCase()) : '') + '</div>' +
      '<div style="font:800 22px Inter;">' + (w.length ? esc(namesOf(w)) : '—') + '</div>' +
      '<div style="font:600 13px Inter;color:var(--text-secondary);">' + (w.length ? (r.complete ? (w.length > 1 ? 'Tied for the day' : 'Wins the day') : 'Leads so far') + ' · ' + esc(r.useNet ? netStr(w[0], info) + ' net' : scoreStr(w[0], info) + ' gross') : '') + '</div>' +
      '</div>';
    var waiting = r.complete ? '' : '<div class="banner">Still out on the course: ' + esc(r.waiting.map(function(x){ return x.name + (x.thru ? " (thru " + x.thru + ")" : ""); }).join(", ")) + '. The recap fills in as they post.</div>';
    var lows = '<div class="card" style="padding:2px 12px;">' +
      line('Low gross', esc(namesOf(r.lowGross)) + ' · ' + esc(scoreStr(r.lowGross[0], info)), false, true) +
      line('Low net', esc(namesOf(r.lowNet)) + ' · ' + esc(netStr(r.lowNet[0], info)), false, true) +
      '</div>';
    var groupsHtml = r.groups.map(function(g){
      var head = g.label ? '<div style="font:700 13px Inter;padding:8px 0 2px;">' + esc(g.label) + '</div>' : '';
      var all = g.rows.map(function(x, i){
        var tag = i === 0 && g.rows.length > 1 ? ' <span class="grptag">Low</span>' : (g.high && x.uid === g.high.uid ? ' <span class="grptag">High</span>' : '');
        return line(esc(x.name) + tag, esc(String(x.strokes)) + ' <span style="color:var(--text-tertiary);font-weight:600;">/ ' + esc(String(x.net)) + ' net</span>', x.uid === me);
      }).join("");
      return '<div class="card" style="padding:2px 12px 6px;">' + head + all + '</div>';
    }).join("");
    var gamesHtml = r.gameLines.length ? '<div class="card col" style="gap:8px;">' + r.gameLines.map(function(g){
      return '<div><div style="font:700 13px Inter;">' + esc(g.game) + (g.group ? ' <span class="grptag">' + esc(g.group) + '</span>' : '') + '</div>' +
        g.lines.map(function(l){ return '<div style="font:500 12.5px/1.5 Inter;color:var(--text-secondary);">' + esc(l) + '</div>'; }).join("") + '</div>';
    }).join("") + '</div>' : '';
    var moneyHtml = r.money.length ? '<div class="card" style="padding:2px 12px;">' + r.money.map(function(m){
      return '<div class="lbrow' + (m.uid === me ? ' me' : '') + '"><div class="lb-name">' + esc(m.name) + '</div><div class="lb-score money ' + (m.amt > 0 ? "up" : m.amt < 0 ? "down" : "") + '">' + fmtMoney(m.amt) + '</div></div>';
    }).join("") + '</div>' : '';
    var standHtml = r.multiDay ? '<div class="card" style="padding:2px 12px;">' + r.standings.map(function(s){
      var mv = s.move > 0 ? ' <span style="color:var(--success,#1a7f37);font-weight:700;">▲' + s.move + '</span>' : (s.move < 0 ? ' <span style="color:var(--danger,#c0392b);font-weight:700;">▼' + (-s.move) + '</span>' : '');
      var val = r.useNet ? (info ? fmtToPar(s.netToPar) : s.net) + ' net' : (info ? fmtToPar(s.toPar) : s.strokes);
      return '<div class="lbrow' + (s.uid === me ? ' me' : '') + '"><div class="lb-pos">' + esc(s.pos) + '</div><div class="lb-name">' + esc(s.name) + mv +
        '<div class="lb-sub">' + s.rounds + ' round' + (s.rounds === 1 ? '' : 's') + ' · ' + s.strokes + ' gross</div></div><div class="lb-score">' + esc(String(val)) + '</div></div>';
    }).join("") + '</div>' : '';
    var factsHtml = r.facts.length ? '<div class="card col" style="gap:6px;">' + r.facts.map(function(f){ return '<div style="font:500 13.5px/1.45 Inter;">' + esc(f) + '</div>'; }).join("") + '</div>' : '';
    return '<div class="col" style="gap:16px;">' +
      chips + hero + waiting + ghinPostCard(trip, dayId) +
      section("The day’s best", lows) +
      section(r.groups.length > 1 || (r.groups[0] && r.groups[0].label) ? "Group by group" : "Every score", groupsHtml) +
      (gamesHtml ? section("Games", gamesHtml) : '') +
      (moneyHtml ? section("Money today", moneyHtml) : '') +
      (standHtml ? section("Trip leaderboard after " + esc(r.label), standHtml) : '') +
      (factsHtml ? section("Stories from the round", factsHtml) : '') +
      '<button class="btn btn-primary btn-block" onclick="__gt.openShareDayRecap()">' + ICONS.share + ' Share the ' + esc(r.label) + ' recap</button>' +
      '<div style="font:500 11.5px/1.45 Inter;color:var(--text-tertiary);text-align:center;">' + (isRound(trip) ? '' : '📲 Everyone on the trip gets this on their phone about 30 minutes after the last group posts its final score.') + '</div>' +
      '</div>';
  }
  function dayRecapText(trip, dayId){
    var r = dayRecapData(trip, dayId), info = r.info;
    var L = ["⛳ " + (trip.name || "Golf trip") + " — " + r.label + " recap" + (r.course ? " (" + r.course + ")" : "")];
    if(!r.complete && r.waiting.length) L.push("Still out: " + r.waiting.map(function(x){ return x.name; }).join(", "));
    if(r.winners.length) L.push("", "🏆 " + namesOf(r.winners) + " " + (r.complete ? (r.winners.length > 1 ? "tie for the day" : "wins the day") : "leads") + " — " + (r.useNet ? netStr(r.winners[0], info) + " net" : scoreStr(r.winners[0], info)));
    if(r.lowGross.length) L.push("Low gross: " + namesOf(r.lowGross) + " " + scoreStr(r.lowGross[0], info));
    if(r.lowNet.length) L.push("Low net: " + namesOf(r.lowNet) + " " + netStr(r.lowNet[0], info));
    r.groups.forEach(function(g){
      L.push("", (g.label || "Scores") + ":");
      g.rows.forEach(function(x){ L.push("  " + x.name + " " + x.strokes + " / " + x.net + " net"); });
    });
    if(r.gameLines.length){ L.push("", "Games:"); r.gameLines.forEach(function(g){ L.push("  " + g.game + (g.group ? " (" + g.group + ")" : "") + ": " + g.lines.join("; ")); }); }
    if(r.money.length){ L.push("", "Money today:"); r.money.forEach(function(m){ L.push("  " + m.name + " " + fmtMoney(m.amt)); }); }
    if(r.multiDay){ L.push("", "Trip leaderboard:"); r.standings.forEach(function(s){ L.push("  " + s.pos + ". " + s.name + " " + (r.useNet ? (info ? fmtToPar(s.netToPar) : s.net) + " net" : (info ? fmtToPar(s.toPar) : s.strokes)) + (s.move > 0 ? " ▲" + s.move : s.move < 0 ? " ▼" + (-s.move) : "")); }); }
    if(r.facts.length){ L.push(""); r.facts.forEach(function(f){ L.push(f); }); }
    var site = ""; try { site = window.__GT_BETA ? window.location.origin : ""; } catch(e){}
    L.push("", "Planned with GolfTripOS" + (site ? ": " + site : ""));
    return L.join("\n");
  }
  function openShareDayRecap(){
    var trip = state.currentTrip; if(!trip) return;
    var days = recapDays(trip); if(!days.length) return;
    var dayId = state.recapDayId && days.some(function(d){ return d.id === state.recapDayId; }) ? state.recapDayId : days[0].id;
    state.recapDayId = dayId;
    var text = dayRecapText(trip, dayId);
    if(navigator.share && window.__GT_BETA){
      navigator.share({title: (trip.name || "Golf trip") + " " + dayLabelOf(trip, dayId) + " recap", text: text}).catch(function(err){
        if(err && err.name === "AbortError") return;
        state.lbShare = "dayrecap"; render();
      });
      return;
    }
    state.lbShare = "dayrecap"; state.lbCopied = false; render();
  }

  function renderTrip(){
    var trip = state.currentTrip;
    if(trip === undefined) return renderTripNotFound();
    if(!trip) return '<div class="shell">' + header("GOLFTRIPOS", "Loading…", {showBack:true, backFn:"goHome"}) + '<div class="content"></div></div>';

    var body;
    if(state.tripTab === "itinerary") body = renderItineraryTab(trip);
    else if(state.tripTab === "vote" && FEATURES.vote) body = renderVoteTab(trip);
    else if(state.tripTab === "chat") body = renderChatTab(trip);
    else if(state.tripTab === "games") body = renderGamesTab(trip);
    else if(state.tripTab === "leaderboard") body = renderLeaderboardTab(trip);
    else if(state.tripTab === "members") body = renderMembersTab(trip);
    else if(state.tripTab === "photos") body = renderPhotosTab(trip);
    else if(state.tripTab === "swag") body = renderSwagTab(trip);
    else if(state.tripTab === "cup") body = renderCupTab(trip);
    else if(state.tripTab === "arrivals") body = renderArrivalsTab(trip);
    else if(state.tripTab === "settle") body = renderSettleTab(trip);
    else if(state.tripTab === "recap") body = renderRecapTab(trip);
    else if(state.tripTab === "dayrecap") body = renderDayRecapTab(trip);
    else if(state.tripTab === "budget") body = renderBudgetTab(trip);
    else body = renderOverviewTab(trip);

    var errBanner = state.dbError ? renderDbErrorBanner() : "";
    var isChat = state.tripTab === "chat";

    // No bottom tab bar: the Overview's feature buttons are the navigation.
    // On any other section, the header shows the section name and Back
    // returns to the trip Overview (Back on Overview goes home).
    var TAB_TITLES = {itinerary:"Itinerary", vote:"Vote", chat:"Chat", photos:"Photos", games:"Golf Games", leaderboard:"Leaderboard", members:"Members", swag:"Swag", cup:"Ryder Cup", arrivals:"Arrivals board", settle:"Settle Up", recap:"Trip Recap", dayrecap:"Day Recap", budget:"Budget"};
    var onOverview = !TAB_TITLES[state.tripTab];
    return '<div class="shell">' +
      (onOverview
        ? header(isRound(trip) ? "ROUND" : "TRIP HUB", trip.name, {showBack:true, backFn:"goHome", right: '<button class="hdr-edit" onclick="__gt.openTripEdit()" aria-label="Edit trip details">' + ICONS.edit + '<span>Edit</span></button>'})
        : header(String(trip.name || "").toUpperCase(), TAB_TITLES[state.tripTab], {showBack:true, backFn:"backToOverview"})) +
      '<div class="content trip-content"' + (isChat ? ' style="padding-bottom:18px;"' : '') + '>' + errBanner + body + feedbackFooter() + '</div>' +
      '</div>';
  }
  function backToOverview(){
    setTab("overview");
    try { window.scrollTo(0, 0); var c = document.querySelector(".content"); if(c) c.scrollTop = 0; } catch(e){}
  }

  // Big "on the course" button on the trip Overview — opens play mode on
  // today's round (or the first day with a course).
  function hcpPrompt(trip){
    var members = golfers(trip);
    if(!members.length) return "";
    var have = members.filter(function(m){ return getHcp(trip, m.uid) !== null; }).length;
    if(have === members.length) return "";
    var me = myUid();
    var mineMissing = me && memberByUid(trip, me) && getHcp(trip, me) === null;
    return '<div class="card row" style="gap:10px;">' +
      '<div style="flex:1;min-width:0;"><div style="font:700 13.5px Inter;">Handicaps · ' + have + ' of ' + members.length + ' entered</div>' +
      '<div style="font:500 12px Inter;color:var(--text-secondary);">' + (mineMissing ? 'Add yours so the scorecard can mark your stroke holes.' : 'Stroke dots show once everyone’s in.') + '</div></div>' +
      (mineMissing ? hcpInput(trip, me, "width:70px;flex:0 0 70px;text-align:center;padding:9px 4px;") : '<button class="btn btn-secondary btn-sm" onclick="__gt.setTab(\'members\')">Enter</button>') +
      '</div>';
  }
  function playCta(trip){
    var dayId = playDefaultDay(trip);
    if(!dayId) return "";
    var day = (trip.itinerary || []).filter(function(d){ return d.id === dayId; })[0];
    var course = courseNameForDay(trip, dayId);
    return '<button class="playcta" onclick="__gt.openPlay(\'' + dayId + '\')">' + ICONS.flag +
      '<div style="flex:1;min-width:0;"><div style="font:800 16px Inter;">On the course? Open scorecard</div>' +
      '<div style="font:500 12.5px Inter;opacity:.85;">' + esc(day.label) + (course ? ' · ' + esc(course) : '') + ' · live leaderboard + game</div></div>' +
      '<div style="transform:rotate(-90deg);">' + ICONS.chevron + '</div></button>';
  }
  function renderOverviewTab(trip){
    if(isRound(trip)) return renderRoundOverview(trip);
    var d = daysUntil(trip.startDate);
    var heroNum = d === null ? "Dates TBD" : (d > 0 ? (d + " day" + (d===1?"":"s")) : (d === 0 ? "Today" : "In progress"));
    var itinerary = trip.itinerary || [];
    var preview = itinerary.slice(0,2);
    var members = trip.members || [];

    var iamMember = state.profile && members.some(function(m){ return m.uid === state.profile.uid; });

    var itinHtml = preview.length === 0
      ? '<div class="emptylist">No itinerary yet — add your first day.</div>'
      : preview.map(function(d){
          var items = sortItemsByTime(d.items).slice(0, 2);
          var dayGameNames = gamesForDay(trip, d.id).map(function(g){ return g.name; }).join(", ");
          return '<div class="card"><div class="section-label" style="margin-bottom:2px;">' + esc(d.label.toUpperCase()) + '</div>' +
            (items.length ? items.map(function(i){
              var titleHtml = (i.what ? esc(i.what) + ' · ' : '') + renderItemTitle(i);
              if(i.category === "course" && dayGameNames){
                titleHtml += ' <span style="color:var(--text-tertiary);font-weight:500;">(' + esc(dayGameNames) + ')</span>';
              }
              return '<div class="row" style="padding:5px 0;">' +
                '<div class="item-time" style="min-width:44px;">' + esc(itemTimeLabel(i.time)) + '</div>' +
                '<div class="item-title' + (i.done?" done":"") + '">' + titleHtml + '</div></div>';
            }).join("") : '<div class="emptylist">No items yet</div>') +
            '</div>';
        }).join("");

    return '<div class="col ov-grid wide" style="gap:16px;">' +
      inAppBanner() +
      welcomeCard(trip) +
      '<div class="hero">' + tripCoverHero(trip) +
        '<div class="hero-eyebrow">TEE OFF IN</div>' +
        '<div class="hero-num">' + esc(heroNum) + '</div>' +
        '<div class="row" style="color:var(--text-inverse-dim);">' + ICONS.pin + '<span class="hero-sub">' + esc(normalizeDestination(trip.destination) || "Destination TBD") + ' &nbsp;·&nbsp; ' + esc(fmtDateRange(trip.startDate, trip.endDate)) + '</span></div>' +
      '</div>' +
      changesBanner(trip) +
      homeScreenCard(trip) +
      arrivalsCard(trip) +
      alertsCard(trip) +
      swagReminderCard(trip) +
      (marketKeyFor(trip.destination) ? tripGuideCard(marketKeyFor(trip.destination)) : '') +
      playCta(trip) +
      '<div class="tilegrid">' +
        '<a class="tile" href="javascript:void(0)" onclick="__gt.setTab(\'itinerary\')">' + '<span class="tile-ic">' + ICONS.list + '</span>' + '<div class="tile-label">Itinerary</div></a>' +
        (FEATURES.vote ? '<a class="tile" href="javascript:void(0)" onclick="__gt.setTab(\'vote\')">' + '<span class="tile-ic">' + ICONS.vote + '</span>' + '<div class="tile-label">Vote' + (trip.poll ? "" : " · New") + '</div></a>' : '') +
        '<a class="tile" href="javascript:void(0)" onclick="__gt.setTab(\'chat\')">' + '<span class="tile-ic">' + ICONS.chat + '</span>' + '<div class="tile-label">Chat</div></a>' +
        '<a class="tile" href="javascript:void(0)" onclick="__gt.setTab(\'photos\')">' + '<span class="tile-ic sun">' + ICONS.camera + '</span>' + '<div class="tile-label">Photos</div></a>' +
        '<a class="tile" href="javascript:void(0)" onclick="__gt.setTab(\'play\')">' + '<span class="tile-ic">' + ICONS.flag.replace(/26/g, "20") + '</span>' + '<div class="tile-label">Scorecard</div></a>' +
        '<a class="tile" href="javascript:void(0)" onclick="__gt.setTab(\'games\')">' + '<span class="tile-ic sun">' + ICONS.dice + '</span>' + '<div class="tile-label">Golf Games</div></a>' +
        '<a class="tile" href="javascript:void(0)" onclick="__gt.setTab(\'leaderboard\')">' + '<span class="tile-ic sun">' + ICONS.trophy + '</span>' + '<div class="tile-label">Leaderboard</div></a>' +
        '<a class="tile" href="javascript:void(0)" onclick="__gt.setTab(\'members\')">' + '<span class="tile-ic">' + ICONS.users + '</span>' + '<div class="tile-label">Members (' + members.length + ')</div></a>' +
        '<a class="tile" href="javascript:void(0)" onclick="__gt.setTab(\'swag\')">' + '<span class="tile-ic sun">' + ICONS.shirt + '</span>' + '<div class="tile-label">Swag</div></a>' +
      '</div>' +
      hcpPrompt(trip) +
      '<div class="col" style="gap:10px;">' +
        '<div class="between"><div class="section-label">Itinerary</div><button class="btn-ghost" style="font:600 12px Inter;" onclick="__gt.setTab(\'itinerary\')">See all</button></div>' +
        itinHtml +
      '</div>' +
      (iamMember ? "" : rsvpPrompt(trip.id, "I’m coming")) +
      dayRecapOverviewCard(trip) +
      recapOverviewCard(trip) +
      premiumFeaturesSection(trip, [cupOverviewCard(trip), settleOverviewCard(trip), budgetOverviewCard(trip)]) +
      tripFooterActions(trip, 'trip') +
      '</div>';
  }

  // Two-button Going / Maybe prompt shown wherever someone hasn't
  // responded yet. `label` is a short lead-in shown above the buttons.
  function rsvpPrompt(tripId, label){
    var goingAttr = "__gt.openJoin('" + tripId + "','going')";
    var maybeAttr = "__gt.openJoin('" + tripId + "','maybe')";
    return '<div class="col" style="gap:8px;">' +
      (label ? '<div class="section-label">' + esc(label) + '</div>' : '') +
      '<div class="row" style="gap:8px;">' +
        '<button class="btn btn-primary" style="flex:1;" onclick="' + goingAttr + '">Going</button>' +
        '<button class="btn btn-secondary" style="flex:1;" onclick="' + maybeAttr + '">Maybe</button>' +
      '</div></div>';
  }

  function renderItineraryTab(trip){
    var itinerary = trip.itinerary || [];
    var templatePicker = "";
    if(itinerary.length === 0){
      templatePicker = '<div class="col" style="gap:8px;">' +
        '<div class="section-label">Start from a template</div>' +
        '<div style="font:500 12px/1.45 Inter;color:var(--text-secondary);">One tap fills this trip with days, tee times, dinners and where to stay' + (trip.startDate ? ' (dated from ' + esc(fmtDate(trip.startDate)) + ')' : '') + '. Edit anything after.</div>' +
        (state.templateApplying ? '<div class="emptylist">Adding template…</div>' :
          templateListHtml(trip.destination, function(t){
            return templateCard(t, {onclick: "__gt.applyTemplateToTrip('" + t.id + "')", cta: "Use this template"});
          })) +
        '<div class="section-label" style="margin-top:6px;">Or build your own</div>' +
        '</div>';
    }
    var days = itinerary.length === 0
      ? templatePicker + '<div class="emptylist">No days yet. Add your first day below.</div>'
      : '<div class="itin-grid">' + itinerary.map(function(d){ return renderDayCard(d, trip); }).join("") + '</div>';
    return '<div class="col wide" style="gap:14px;">' + changesBanner(trip) +
      (tripIsLive(trip) && !isRound(trip) ? '<div style="font:500 11.5px/1.45 Inter;color:var(--text-tertiary);">📣 The trip is on: changes you make here alert everyone.</div>' : '') +
      days +
      '<button class="btn btn-secondary btn-block" onclick="__gt.addDay()">' + ICONS.plus + ' Add Day</button>' +
      '</div>';
  }

  // ---------- render: leaderboard ----------
  // One card per itinerary day: a ranked list of round totals (lowest
  // strokes first — golf scoring) with an always-editable number field per
  // member, plus a winner dropdown for any golf games assigned to that day
  // (via gamesForDay/gameDayMap, same source as the Itinerary/Games tabs).
  // Anyone can enter anyone's score, same open-editing model as the rest
  // of the trip's shared data.
  // The 18-hole entry panel for one member's round on one day: par (and
  // handicap/stroke index) per hole from HOLE_DATA when the day's course is
  // one we have real data for, an always-visible running "Thru N" summary,
  // and the trip's shared Caddie Notes for each hole right alongside that
  // hole's score box — notes are keyed by day+hole (not by member), so
  // whatever anyone adds shows up in every member's panel for that day.
  // Grid layout modeled on a real course scorecard (and the Hole19 app's
  // scoring/review screens): holes run in two 9-hole blocks — OUT (1-9) and
  // IN (10-18) — each hole a single compact row (No. / Par / Hcp / score),
  // with an OUT/IN/TOT subtotal row closing each block the way a paper
  // scorecard does. A score is color-coded against par the moment it's
  // entered (green = under par, red = double-bogey-or-worse) so the card
  // reads at a glance, same idea as Hole19's per-score color coding.
  // Caddie Notes stay inline but compact: a small flag toggle sits next to
  // each hole's score box (filled accent color once a note exists) instead
  // of a full-width "+ Caddie note" button under every single hole.
  function renderScorecardPanel(trip, dayId, uid, holeInfo, courseName){
    var holes = ((trip.holeScores || {})[dayId] || {})[uid] || [];
    var notesForDay = (trip.caddieNotes || {})[dayId] || {};

    // Team score is one shared line per day (not per-member) — the whole
    // group's best-ball/scramble number for a hole is the same no matter
    // whose individual card you're looking at, so it lives at
    // trip.teamScores[dayId] rather than under this member's uid, and
    // editing it from any member's panel updates the same shared value.
    var teamHoles = (trip.teamScores || {})[dayId] || [];

    function rangeAgg(arr, startIdx, endIdxExclusive){
      var thru = 0, strokes = 0, par = 0;
      for(var i = startIdx; i < endIdxExclusive; i++){
        if(typeof arr[i] === "number"){
          thru++; strokes += arr[i];
          if(holeInfo) par += holeInfo.pars[i];
        }
      }
      return {thru: thru, strokes: strokes, par: par};
    }
    function yardsRange(startIdx, endIdxExclusive){
      if(!holeInfo || !holeInfo.yards) return null;
      var total = 0;
      for(var i = startIdx; i < endIdxExclusive; i++) total += holeInfo.yards[i];
      return total;
    }

    var out9 = rangeAgg(holes, 0, 9), in9 = rangeAgg(holes, 9, 18);
    var thru = out9.thru + in9.thru;
    var total = out9.strokes + in9.strokes;
    var parSoFar = out9.par + in9.par;
    var toPar = (holeInfo && thru > 0) ? (total - parSoFar) : null;
    var toParStr = toPar === null ? "" : (toPar === 0 ? " (E)" : (toPar > 0 ? " (+" + toPar + ")" : " (" + toPar + ")"));
    var summary = thru === 0 ? "No holes entered yet" : ("Thru " + thru + " · " + total + " strokes" + toParStr);

    var teamOut9 = rangeAgg(teamHoles, 0, 9), teamIn9 = rangeAgg(teamHoles, 9, 18);
    var teamThru = teamOut9.thru + teamIn9.thru;
    var teamTotal = teamOut9.strokes + teamIn9.strokes;
    var teamSummary = teamThru === 0 ? "" : ("Team thru " + teamThru + " · " + teamTotal + " strokes");

    // Score relative to par, colored per hole: birdie-or-better in accent
    // blue, par in success green, bogey in danger red, double-bogey-or-worse
    // in a dedicated purple — a fixed 4-tier scheme rather than a two-tone
    // good/bad one, so a glance at the color alone says which of the four.
    function scoreStyle(val, h){
      if(!holeInfo || typeof val !== "number") return "";
      var rel = val - holeInfo.pars[h];
      if(rel <= -1) return "color:var(--accent);font-weight:800;";
      if(rel === 0) return "color:var(--success);font-weight:800;";
      if(rel === 1) return "color:var(--danger);font-weight:800;";
      return "color:var(--dbogey);font-weight:800;";
    }

    function holeRow(h){
      var holeNum = h + 1;
      var par = holeInfo ? holeInfo.pars[h] : null;
      var yds = holeInfo && holeInfo.yards ? holeInfo.yards[h] : null;
      var si = holeInfo && holeInfo.strokeIndex ? holeInfo.strokeIndex[h] : null;
      var val = holes[h];
      var teamVal = teamHoles[h];
      var notes = notesForDay[String(holeNum)] || [];
      var noteOpen = state.openNoteForHole && state.openNoteForHole.dayId === dayId && state.openNoteForHole.hole === holeNum;
      var hasNotes = notes.length > 0;

      var notesHtml = notes.map(function(n){
        return '<div class="row" style="gap:6px;align-items:flex-start;padding:3px 0;">' +
          '<div style="flex:1;min-width:0;font:500 11.5px/1.4 Inter;color:var(--text-secondary);"><span style="font-weight:700;color:var(--text-tertiary);">' + esc(n.name) + ':</span> ' + esc(n.text) + '</div>' +
          '<button class="item-icon-btn danger" style="padding:2px;flex-shrink:0;" onclick="__gt.removeCaddieNote(\'' + dayId + '\',' + holeNum + ',\'' + n.id + '\')" aria-label="Remove note">' + ICONS.trash + '</button>' +
          '</div>';
      }).join("");

      // No standing button when a hole has neither notes nor an open form —
      // the flag toggle below is itself the "add a note" trigger for a
      // clean hole, so 17 empty holes don't carry 17 idle buttons.
      var addNoteHtml = noteOpen
        ? '<div class="row" style="gap:6px;margin-top:3px;">' +
            '<input class="field" style="flex:1;padding:6px 8px;font-size:12.5px;" placeholder="e.g. Aim at the boulder right of the green" id="caddienote-input-' + dayId + '-' + holeNum + '" onkeydown="if(event.key===\'Enter\'){__gt.addCaddieNote(\'' + dayId + '\',' + holeNum + ')}">' +
            '<button class="btn btn-secondary btn-sm" onclick="__gt.addCaddieNote(\'' + dayId + '\',' + holeNum + ')">Add</button>' +
          '</div>'
        : (hasNotes ? '<button class="btn-ghost" style="padding:1px 4px;font:600 10.5px Inter;align-self:flex-start;" onclick="__gt.toggleAddNote(\'' + dayId + '\',' + holeNum + ')">+ Add another note</button>' : "");

      var noteToggle = '<button class="item-icon-btn" style="padding:3px;flex-shrink:0;color:' + (hasNotes ? "var(--accent)" : "var(--text-tertiary)") + ';" ' +
        'onclick="__gt.toggleAddNote(\'' + dayId + '\',' + holeNum + ')" ' +
        'aria-label="' + (hasNotes ? notes.length + " caddie note" + (notes.length > 1 ? "s" : "") : "Add caddie note") + ' for hole ' + holeNum + '">' + ICONS.flagSm + '</button>';

      return '<div style="border-top:1px solid var(--border-subtle);padding:4px 0;">' +
          '<div class="row" style="gap:6px;align-items:center;">' +
            '<div style="width:30px;flex-shrink:0;font:800 11.5px Inter;color:var(--text-tertiary);">' + holeNum + '</div>' +
            '<div style="width:34px;flex-shrink:0;font:500 10.5px Inter;color:var(--text-tertiary);">' + (yds ? yds : "–") + '</div>' +
            '<div style="width:28px;flex-shrink:0;font:600 11px Inter;color:var(--text-tertiary);">' + (par ? par : "–") + '</div>' +
            '<div style="width:26px;flex-shrink:0;font:500 9.5px Inter;color:var(--text-tertiary);">' + (si ? si : "") + '</div>' +
            '<div style="flex:1;display:flex;justify-content:flex-end;">' + strokeDots(strokesOnHole(strokeHcp(trip, uid, (groupOf(trip, dayId, uid) || {}).uids || null), si)) + '</div>' +
            '<div style="width:30px;flex-shrink:0;display:flex;justify-content:center;">' + noteToggle + '</div>' +
            '<input class="field" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2" placeholder="–" ' + (canScore(trip, dayId, uid, true) ? '' : 'readonly disabled ') +
              'aria-label="Hole ' + holeNum + ' score" ' +
              'style="width:40px;flex:0 0 40px;text-align:center;padding:6px 2px;' + scoreStyle(val, h) + '" value="' + (typeof val === "number" ? val : "") + '" ' +
              'oninput="this.value=this.value.replace(/[^0-9]/g,\'\')" ' +
              'onchange="__gt.saveHoleScore(\'' + dayId + '\',\'' + uid + '\',' + h + ',this.value)">' +
            '<input class="field" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2" placeholder="–" ' +
              'aria-label="Hole ' + holeNum + ' team score" ' +
              'style="width:40px;flex:0 0 40px;text-align:center;padding:6px 2px;background:var(--bg-surface);' + scoreStyle(teamVal, h) + '" value="' + (typeof teamVal === "number" ? teamVal : "") + '" ' +
              'oninput="this.value=this.value.replace(/[^0-9]/g,\'\')" ' +
              'onchange="__gt.saveTeamScore(\'' + dayId + '\',' + h + ',this.value)">' +
          '</div>' +
          (hasNotes || noteOpen ? '<div style="padding-left:30px;">' + notesHtml + addNoteHtml + '</div>' : '') +
        '</div>';
    }

    // Column headers, once per 9 — same idea as the printed card's row
    // labels ("PAR", "HANDICAP") down the left edge, just transposed to sit
    // above these columns instead: a bare "4" or "9" under an unlabeled
    // column reads as noise, the same digit under "PAR" / "HCP" reads as
    // what it is.
    function colHeader(){
      var hs = "font:800 9px Inter;color:var(--text-primary);letter-spacing:.04em;";
      return '<div class="row" style="gap:6px;align-items:center;padding:0 0 4px 0;">' +
          '<div style="min-width:30px;flex-shrink:0;white-space:nowrap;' + hs + '">HOLE</div>' +
          '<div style="width:34px;flex-shrink:0;white-space:nowrap;' + hs + '">YDS</div>' +
          '<div style="width:28px;flex-shrink:0;white-space:nowrap;' + hs + '">PAR</div>' +
          '<div style="width:26px;flex-shrink:0;white-space:nowrap;' + hs + '">HCP</div>' +
          '<div style="flex:1;"></div>' +
          '<div style="width:30px;flex-shrink:0;white-space:nowrap;text-align:center;' + hs + '">NOTE</div>' +
          '<div style="width:40px;flex:0 0 40px;text-align:center;' + hs + '">SCORE</div>' +
          '<div style="width:40px;flex:0 0 40px;text-align:center;' + hs + '">TEAM</div>' +
        '</div>';
    }

    function subtotalRow(label, agg, teamAgg, ydsTotal){
      return '<div class="row" style="gap:6px;align-items:center;padding:5px 0;border-top:1px solid var(--border-default);">' +
          '<div style="width:30px;flex-shrink:0;font:800 11.5px Inter;white-space:nowrap;">' + label + '</div>' +
          '<div style="width:34px;flex-shrink:0;font:700 10.5px Inter;color:var(--text-tertiary);">' + (ydsTotal ? ydsTotal : "–") + '</div>' +
          '<div style="width:28px;flex-shrink:0;font:700 11px Inter;color:var(--text-tertiary);">' + (agg.par ? agg.par : "–") + '</div>' +
          '<div style="flex:1;"></div>' +
          '<div style="width:30px;flex-shrink:0;"></div>' +
          '<div style="width:40px;flex:0 0 40px;text-align:center;font:800 12.5px Inter;">' + (agg.thru ? agg.strokes : "–") + '</div>' +
          '<div style="width:40px;flex:0 0 40px;text-align:center;font:800 12.5px Inter;color:var(--text-secondary);">' + (teamAgg && teamAgg.thru ? teamAgg.strokes : "–") + '</div>' +
        '</div>';
    }

    var outRows = "", inRows = "";
    for(var h = 0; h < 9; h++) outRows += holeRow(h);
    for(var h2 = 9; h2 < 18; h2++) inRows += holeRow(h2);

    return '<div class="col" style="gap:2px;margin:6px 0 4px 0;padding:10px;border-radius:10px;background:var(--bg-surface-2);">' +
      (courseName ?
        '<div class="row" style="gap:5px;align-items:center;margin:0 0 6px 0;padding-bottom:6px;border-bottom:1px solid var(--border-default);">' +
          '<div style="flex-shrink:0;color:var(--accent);">' + ICONS.flagSm + '</div>' +
          '<div style="font:800 13.5px Inter;color:var(--text-primary);min-width:0;">' + esc(courseName) + '</div>' +
        '</div>'
        : '') +
      '<div class="row" style="justify-content:space-between;">' +
        '<div style="font:700 12.5px Inter;">' + esc(summary) + '</div>' +
        (holeInfo ? '' : '<div style="font:500 10.5px Inter;color:var(--text-tertiary);">No official card on file</div>') +
      '</div>' +
      (teamSummary ? '<div style="font:600 11px Inter;color:var(--text-secondary);">' + esc(teamSummary) + '</div>' : '') +
      '<div class="section-label" style="margin:5px 0 0 0;">Front 9</div>' +
      colHeader() + outRows + subtotalRow("OUT", out9, teamOut9, yardsRange(0, 9)) +
      '<div class="section-label" style="margin:8px 0 0 0;">Back 9</div>' +
      colHeader() + inRows + subtotalRow("IN", in9, teamIn9, yardsRange(9, 18)) +
      subtotalRow("TOT", {thru: thru, strokes: total, par: parSoFar}, {thru: teamThru, strokes: teamTotal}, yardsRange(0, 18)) +
      '</div>';
  }

  function renderLeaderboardDay(d, trip){
    var members = golfers(trip);
    var dayScores = (trip.scores && trip.scores[d.id]) || {};
    var dayGames = gamesForDay(trip, d.id);
    var dayResults = (trip.gameResults && trip.gameResults[d.id]) || {};
    var courseItem = courseForDay(trip, d.id);
    // trip.scorecardCourse[dayId] is a manual override (set from the picker
    // below) that wins over the auto-detected itinerary link — needed
    // because that link is silent: a freeform-typed course, or one added
    // before this trip ever used the course quick-pick, never gets tagged.
    var courseOverride = scorecardOverride(trip, d.id);
    var effectiveCourseName = courseOverride || (courseItem && courseItem.title) || "";
    var holeInfo = effectiveCourseName ? holeInfoFor(trip, d.id) : null;
    var destCourses = destinationCategories(trip.destination);
    var courseChoices = (destCourses && destCourses.courses) || null;
    var coursePicker = !courseChoices ? "" :
      '<div class="row" style="gap:8px;align-items:center;margin:-2px 0 6px 0;">' +
        '<div style="font:600 11px Inter;color:var(--text-tertiary);flex-shrink:0;">Scoring course</div>' +
        '<select class="field" style="flex:1;padding:6px 8px;font-size:12.5px;" onchange="__gt.setScorecardCourse(\'' + d.id + '\',this.value)">' +
          '<option value="">' + (courseItem ? "From itinerary: " + esc(courseItem.title) : "Not set — pick a course") + '</option>' +
          courseChoices.map(function(c){
            return '<option value="' + esc(c.name) + '"' + (courseOverride === c.name ? " selected" : "") + '>' + esc(c.name) + (HOLE_DATA[c.name] ? "" : " (no card)") + '</option>';
          }).join("") +
        '</select>' +
      '</div>';

    var ranked = members.slice().sort(function(a, b){
      var sa = dayScores[a.uid], sb = dayScores[b.uid];
      var ha = typeof sa === "number", hb = typeof sb === "number";
      if(ha && hb) return sa - sb;
      if(ha) return -1;
      if(hb) return 1;
      return 0;
    });

    var rank = 0;
    var scoresHtml = ranked.map(function(m){
      var val = dayScores[m.uid];
      var hasScore = typeof val === "number";
      if(hasScore) rank++;
      var isLeader = hasScore && rank === 1;
      var isOpen = state.openScorecardFor && state.openScorecardFor.dayId === d.id && state.openScorecardFor.uid === m.uid;
      // Always available — hole-by-hole tracking doesn't require a linked
      // course item; it only unlocks real par/handicap numbers (below).
      var scorecardToggle = '<button class="item-icon-btn" style="transform:rotate(' + (isOpen ? "180deg" : "0deg") + ');" onclick="__gt.toggleScorecard(\'' + d.id + '\',\'' + m.uid + '\')" aria-label="Hole-by-hole scorecard for ' + esc(m.name) + '">' + ICONS.chevron + '</button>';
      return '<div class="col" style="gap:0;padding:7px 0;border-top:1px solid var(--border-subtle);">' +
        '<div class="row" style="gap:10px;">' +
          '<div style="width:18px;flex-shrink:0;text-align:center;font:800 12.5px Inter;color:' + (isLeader ? "var(--accent)" : "var(--text-tertiary)") + ';">' + (hasScore ? rank : "–") + '</div>' +
          '<div class="avatar" style="width:26px;height:26px;font-size:10.5px;flex-shrink:0;">' + esc(initials(m.name)) + '</div>' +
          '<div style="flex:1;font:600 13px Inter;min-width:0;">' + esc(m.name) + (groupOf(trip, d.id, m.uid) ? ' <span class="grptag">' + esc(groupLabel(trip, d.id, groupOf(trip, d.id, m.uid))) + '</span>' : '') + '</div>' +
          '<input class="field" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="3" placeholder="–" ' + (canScore(trip, d.id, m.uid, true) ? '' : 'readonly disabled title="Only their group can enter this score" ') +
            'style="width:58px;flex:0 0 58px;text-align:center;padding:6px 4px;" value="' + (hasScore ? val : "") + '" ' +
            'oninput="this.value=this.value.replace(/[^0-9]/g,\'\')" ' +
            'onchange="__gt.saveDayScore(\'' + d.id + '\',\'' + m.uid + '\',this.value)" ' +
            'onkeydown="if(event.key===\'Enter\'){this.blur()}">' +
          scorecardToggle +
        '</div>' +
        (isOpen ? renderScorecardPanel(trip, d.id, m.uid, holeInfo, effectiveCourseName) : "") +
        '</div>';
    }).join("");

    var gamesHtml = dayGames.length === 0 ? "" :
      '<div class="col" style="gap:6px;margin-top:12px;padding-top:10px;border-top:1px solid var(--border-subtle);">' +
        '<div class="section-label" style="margin:0;">Game results</div>' +
        dayGames.map(function(g){
          var winnerUid = dayResults[g.id] || "";
          var options = '<option value="">No winner yet</option>' + members.map(function(m){
            return '<option value="' + esc(m.uid) + '"' + (winnerUid === m.uid ? " selected" : "") + '>' + esc(m.name) + '</option>';
          }).join("");
          return '<div class="row" style="gap:8px;align-items:center;">' +
            '<div class="tag" style="flex-shrink:0;">' + esc(g.name) + '</div>' +
            '<select class="field" style="flex:1;padding:6px 8px;" onchange="__gt.saveGameResult(\'' + d.id + '\',\'' + g.id + '\',this.value)">' + options + '</select>' +
            '</div>';
        }).join("") +
      '</div>';

    var scorecardHint = '<div style="font:500 11px Inter;color:var(--text-tertiary);margin:-2px 0 6px 0;">Tap ' + ICONS.chevron + ' next to a name for ' +
      (effectiveCourseName
        ? (esc(effectiveCourseName) + '’s hole-by-hole scorecard' + (holeInfo ? "" : " (no official card on file — tracks strokes only)"))
        : "a hole-by-hole scorecard" + (courseChoices ? " (pick a course above to show real par and handicap numbers)" : " (tracks strokes only — no curated course data for this destination)")) +
      '.</div>';

    return '<div class="card" style="gap:2px;">' +
      '<div class="between" style="margin-bottom:2px;"><div class="section-label">' + esc(d.label.toUpperCase()) + '</div>' +
        '<div class="row" style="gap:6px;">' + (ranked.some(function(m){ return dayStandings(trip, d.id).rows.some(function(r){ return r.uid === m.uid && r.thru >= 18; }); }) ? '<button class="btn btn-secondary btn-sm" onclick="__gt.openDayRecap(\'' + d.id + '\')">Day recap</button>' : '') +
        '<button class="btn btn-primary btn-sm" onclick="__gt.openPlay(\'' + d.id + '\')">' + 'Open live scorecard</button></div></div>' +
      coursePicker +
      '<button class="btn-ghost" style="justify-content:flex-start;padding:2px 0 6px;font:600 12.5px Inter;border:none;" onclick="__gt.toggleGroupsFor(\'' + d.id + '\')">' +
        (state.openGroupsFor === d.id ? 'Hide groups' : (dayGroups(trip, d.id).length ? 'Groups: ' + esc(dayGroups(trip, d.id).map(function(g){ return groupLabel(trip, d.id, g); }).join(", ")) + ' · edit' : '+ Set up groups (who played together)')) + '</button>' +
      (state.openGroupsFor === d.id ? '<div style="margin-bottom:8px;">' + renderGroupsEditor(trip, d.id) + '</div>' : '') +
      scorecardHint +
      (members.length === 0 ? '<div class="emptylist">No members yet</div>' : scoresHtml) +
      (function(){ var g = renderHoleGrid(trip, d.id, dayStandings(trip, d.id).rows, holeInfoFor(trip, d.id)); return g ? '<div style="margin-top:12px;">' + g + '</div>' : ''; })() +
      gamesHtml +
      '</div>';
  }

  // ---------- share the leaderboard ----------
  // Builds a plain-text snapshot of the standings (each round's gross and
  // net, game winners, and a trip total) that a member can text or email
  // to friends who aren't on the trip. In the beta the message also links
  // to the live leaderboard.
  function lbPool(trip, dayId, uid){
    var g = groupOf(trip, dayId, uid);
    return g && g.uids && g.uids.length ? g.uids.slice() : golfers(trip).map(function(m){ return m.uid; });
  }
  function lbPlayerRound(trip, dayId, uid){
    var holes = playHoles(trip, dayId, uid);
    var played = holes.filter(function(v){ return typeof v === "number"; });
    var typed = ((trip.scores || {})[dayId] || {})[uid];
    var gross = typeof typed === "number" ? typed : (played.length ? played.reduce(function(a, b){ return a + b; }, 0) : null);
    if(gross === null) return null;
    var pool = lbPool(trip, dayId, uid), net = null, thru = typeof typed === "number" ? 18 : played.length;
    var info = holeInfoFor(trip, dayId);
    if(typeof typed !== "number" && info && info.strokeIndex){
      net = netArray(trip, dayId, uid, pool).reduce(function(a, v){ return typeof v === "number" ? a + v : a; }, 0);
    } else {
      var sh = strokeHcp(trip, uid, pool);
      if(sh !== null && thru === 18) net = gross - Math.round(sh);
    }
    return {gross: gross, net: net, thru: thru};
  }
  function leaderboardText(trip){
    var members = golfers(trip), lines = [], dates = trip.startDate ? fmtDateRange(trip.startDate, trip.endDate) : "";
    lines.push((trip.name || "Golf trip") + " — Leaderboard");
    var where = [normalizeDestination(trip.destination), dates].filter(Boolean).join(" · ");
    if(where) lines.push(where);
    if(cupStarted(trip)){
      var ct = cupTotals(trip);
      lines.push("");
      lines.push("Ryder Cup: " + cupTeamName(trip, "a") + " " + fmtPts(ct.a) + " \u2013 " + cupTeamName(trip, "b") + " " + fmtPts(ct.b) + (ct.toWin ? " (" + fmtPts(ct.toWin) + " to win)" : ""));
    }
    var totals = {}, roundsScored = 0;
    (trip.itinerary || []).forEach(function(d){
      var rows = members.map(function(m){ var r = lbPlayerRound(trip, d.id, m.uid); return r ? {m: m, r: r} : null; }).filter(Boolean);
      if(!rows.length) return;
      roundsScored++;
      rows.sort(function(a, b){ return a.r.gross - b.r.gross; });
      var course = courseNameForDay(trip, d.id);
      lines.push("");
      lines.push(d.label + (course ? " · " + course : ""));
      rows.forEach(function(x, i){
        lines.push((i + 1) + ". " + x.m.name + " " + x.r.gross + (x.r.thru < 18 ? " (thru " + x.r.thru + ")" : "") + (x.r.net !== null ? " · net " + x.r.net : ""));
        if(x.r.thru === 18){ totals[x.m.uid] = totals[x.m.uid] || {m: x.m, gross: 0, rounds: 0}; totals[x.m.uid].gross += x.r.gross; totals[x.m.uid].rounds++; }
      });
      var res = (trip.gameResults || {})[d.id] || {};
      gamesForDay(trip, d.id).forEach(function(g){
        var w = memberByUid(trip, res[g.id]);
        if(w) lines.push(g.name + ": " + w.name);
      });
    });
    if(!roundsScored){ lines.push(""); lines.push("No scores posted yet — check back after the first round."); }
    var full = Object.keys(totals).map(function(k){ return totals[k]; }).filter(function(t){ return t.rounds === roundsScored; });
    if(roundsScored > 1 && full.length){
      full.sort(function(a, b){ return a.gross - b.gross; });
      lines.push("");
      lines.push("Trip total (" + roundsScored + " rounds)");
      full.forEach(function(t, i){ lines.push((i + 1) + ". " + t.m.name + " " + t.gross); });
    }
    var link = leaderboardLink(trip);
    if(link){ lines.push(""); lines.push("Follow it live: " + link); }
    return lines.join("\n");
  }
  function leaderboardLink(trip){
    if(!window.__GT_BETA) return "";
    try { return window.location.origin + "/?trip=" + encodeURIComponent(trip.id) + "&tab=leaderboard"; } catch(e){ return ""; }
  }
  function openShareLeaderboard(){
    var trip = state.currentTrip; if(!trip) return;
    var text = leaderboardText(trip);
    if(navigator.share && window.__GT_BETA){
      navigator.share({title: (trip.name || "Golf trip") + " leaderboard", text: text}).catch(function(err){
        if(err && err.name === "AbortError") return;
        state.lbShare = true; render();
      });
      return;
    }
    state.lbShare = true; state.lbCopied = false; render();
  }
  function closeShareLeaderboard(){ state.lbShare = false; render(); }
  function copyLeaderboard(){
    var trip = state.currentTrip; if(!trip) return;
    var text = state.lbShare === "dayrecap" ? dayRecapText(trip, state.recapDayId) : state.lbShare === "recap" ? recapText(trip) : leaderboardText(trip);
    var ok = function(){ state.lbCopied = true; render(); };
    try {
      if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(ok, function(){ var el = document.getElementById("lb-share-text"); if(el){ el.select(); } }); return; }
    } catch(e){}
    var el = document.getElementById("lb-share-text"); if(el) el.select();
  }
  function renderShareLeaderboardModal(){
    var trip = state.currentTrip;
    if(!state.lbShare || !trip) return "";
    var isDay = state.lbShare === "dayrecap";
    var isRecap = state.lbShare === "recap" || isDay;
    var text = isDay ? dayRecapText(trip, state.recapDayId) : isRecap ? recapText(trip) : leaderboardText(trip);
    var subject = (trip.name || "Golf trip") + (isDay ? " " + dayLabelOf(trip, state.recapDayId) + " recap" : isRecap ? " recap" : " leaderboard");
    var sms = "sms:?&body=" + encodeURIComponent(text);
    var mail = "mailto:?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
    return '<div class="overlay" onclick="if(event.target===this){__gt.closeShareLeaderboard()}">' +
      '<div class="modal" role="dialog" aria-modal="true" aria-label="Share the leaderboard">' +
        '<div class="between"><div class="modal-title">' + (isRecap ? 'Share the recap' : 'Share the leaderboard') + '</div><button class="iconbtn" onclick="__gt.closeShareLeaderboard()" aria-label="Close">✕</button></div>' +
        '<div class="modal-sub">' + (isRecap ? 'Show friends how the trip went.' : 'Send the standings to friends who aren’t on the trip.') + '</div>' +
        '<textarea class="field lb-share-text" id="lb-share-text" rows="9" readonly onclick="this.select()">' + esc(text) + '</textarea>' +
        '<div class="place-actions">' +
          '<a class="btn btn-primary" href="' + esc(sms) + '">' + ICONS.chat + ' Text it</a>' +
          '<a class="btn btn-secondary" href="' + esc(mail) + '">Email it</a>' +
          '<button class="btn btn-secondary" onclick="__gt.copyLeaderboard()">' + (state.lbCopied ? 'Copied!' : 'Copy text') + '</button>' +
        '</div>' +
      '</div></div>';
  }
  function shareLeaderboardBar(){
    return '<button class="btn btn-secondary btn-block lb-share-btn" onclick="__gt.openShareLeaderboard()">' + ICONS.share + ' Share leaderboard</button>';
  }

  function renderLeaderboardTab(trip){
    var itinerary = trip.itinerary || [];
    if(itinerary.length === 0){
      return '<div class="col" style="gap:16px;">' +
        '<div class="empty" style="padding:20px 4px;">' +
          '<div class="empty-icon">' + ICONS.trophy + '</div>' +
          '<div class="empty-title">No rounds yet</div>' +
          '<div class="empty-sub">Add a day in the Itinerary tab, then come back here after each round to log scores.</div>' +
        '</div>' +
      '</div>';
    }
    return '<div class="col wide" style="gap:14px;">' +
      shareLeaderboardBar() +
      (cupStarted(trip) ? cupOverviewCard(trip) : '') +
      '<div class="lb-grid">' + itinerary.map(function(d){ return renderLeaderboardDay(d, trip); }).join("") + '</div>' +
      '<div class="note">Everyone can enter or fix any score here — same shared, open editing as the rest of the trip.</div>' +
      '</div>';
  }

  // Renders an itinerary item's title, as a link to its source website when
  // the item carries one (picked from a Golf Courses / Restaurants /
  // Lodging quick-pick), or as plain text otherwise.
  function renderItemTitle(i){
    if(!i.url) return esc(i.title);
    return '<a href="' + esc(i.url) + '" target="_blank" rel="noopener noreferrer" ' +
      'style="color:var(--accent);text-decoration:underline;text-decoration-color:var(--accent-tint-border);" ' +
      'onclick="event.stopPropagation();">' + esc(i.title) + '</a>';
  }

  // Inline edit row for an itinerary item — same Time / AM-PM / title
  // layout as the add-item form, prefilled with the item's current values.
  // The three lines of an itinerary event form: what's happening (free
  // text, e.g. "Round 1" or "Team dinner"), the location (typed, or filled
  // from the Golf Courses / Restaurants / Lodging lists right under it) and
  // an optional address. item.title stays the location so scorecards, maps
  // and links keep working; item.what is the new activity line.
  // ---- players on an itinerary event (tee times) ----
  // Picking players on an event ("1st tee time") creates or updates that
  // day's playing group (trip.dayGroups), the same groups the Leaderboard
  // and live scorecard use, so pairings are set once. item.groupId links
  // the event to its group; a player can only be in one group per day.
  function shortPlayerName(n){
    var p = String(n || "").trim().split(/\s+/);
    return p.length > 1 ? p[0] + " " + p[p.length - 1].charAt(0) + "." : (p[0] || "?");
  }
  function itemGroup(trip, dayId, item){
    if(!trip || !item || !item.groupId) return null;
    return dayGroups(trip, dayId).filter(function(g){ return g.id === item.groupId; })[0] || null;
  }
  function playersInner(pf, id, dayId, gid, uids){
    var trip = state.currentTrip; if(!trip) return "";
    var members = golfers(trip);
    var others = {};
    dayGroups(trip, dayId).forEach(function(g){ if(g.id !== gid) g.uids.forEach(function(u){ others[u] = g; }); });
    var chips = uids.map(function(u){
      var m = memberByUid(trip, u);
      return '<span class="tag" style="display:inline-flex;align-items:center;gap:6px;padding:5px 8px 5px 10px;font:600 12.5px Inter;text-transform:none;letter-spacing:0;">' + esc(shortPlayerName(m.name)) +
        '<button type="button" style="border:none;background:none;padding:0 2px;font:700 13px Inter;color:var(--text-tertiary);cursor:pointer;" aria-label="Remove ' + esc(m.name) + '" ' +
        'onclick="__gt.itemPlayerRemove(\'' + pf + '\',\'' + id + '\',\'' + u + '\')">✕</button></span>';
    }).join("");
    var left = members.filter(function(m){ return uids.indexOf(m.uid) === -1; });
    var opts = '<option value="">' + (uids.length ? '+ Add another player…' : '+ Add players…') + '</option>' + left.map(function(m){
      var o = others[m.uid];
      return '<option value="' + esc(m.uid) + '">' + esc(m.name) + (o ? ' (in ' + esc(groupLabel(trip, dayId, o)) + ')' : '') + '</option>';
    }).join("");
    return '<input type="hidden" id="' + pf + '-players-' + id + '" value="' + esc(uids.join(",")) + '">' +
      (chips ? '<div class="row" style="gap:6px;flex-wrap:wrap;">' + chips + '</div>' : '') +
      (left.length ? '<select class="field" style="flex:1 1 100%;" aria-label="Add a player" onchange="__gt.itemPlayerAdd(\'' + pf + '\',\'' + id + '\',this.value)">' + opts + '</select>' : '');
  }
  function playersFieldHtml(pf, id, dayId, item){
    var trip = state.currentTrip;
    if(!trip || !golfers(trip).length) return "";
    var g = itemGroup(trip, dayId, item);
    var uids = g ? g.uids : [];
    return '<div style="flex:1 1 100%;font:700 10.5px Inter;letter-spacing:.06em;text-transform:uppercase;color:var(--text-tertiary);margin:4px 0 -2px;">Players <span style="text-transform:none;letter-spacing:0;font-weight:500;">(optional — for tee times)</span></div>' +
      '<div class="col" style="flex:1 1 100%;gap:6px;" id="' + pf + '-pbox-' + id + '" data-day="' + esc(dayId) + '" data-gid="' + esc(g ? g.id : "") + '">' +
      playersInner(pf, id, dayId, g ? g.id : "", uids) + '</div>';
  }
  function itemPlayersRefresh(pf, id, uids){
    var box = document.getElementById(pf + "-pbox-" + id); if(!box) return;
    box.innerHTML = playersInner(pf, id, box.getAttribute("data-day"), box.getAttribute("data-gid"), uids);
  }
  function itemPlayersRead(pf, id){
    var el = document.getElementById(pf + "-players-" + id);
    return el && el.value ? el.value.split(",").filter(Boolean) : [];
  }
  function itemPlayerAdd(pf, id, uid){
    if(!uid) return;
    var u = itemPlayersRead(pf, id); if(u.indexOf(uid) === -1) u.push(uid);
    itemPlayersRefresh(pf, id, u);
  }
  function itemPlayerRemove(pf, id, uid){
    itemPlayersRefresh(pf, id, itemPlayersRead(pf, id).filter(function(x){ return x !== uid; }));
  }
  // Creates, updates or removes the day group behind an event. Returns the
  // group id to keep on the item (or null when no players are picked).
  function syncItemGroup(dayId, item, uids, label){
    var trip = state.currentTrip; if(!trip) return null;
    var gs = dayGroups(trip, dayId);
    var cur = item && item.groupId ? gs.filter(function(g){ return g.id === item.groupId; })[0] : null;
    var ch = {};
    if(!uids.length){
      if(cur){ ch[cur.id] = null; writeGroups(dayId, ch); }
      return null;
    }
    var gid = cur ? cur.id : genId("grp");
    var g = {uids: uids.slice(), teeTime: item.time || ""};
    if(label) g.name = String(label).slice(0, 30);
    if(!cur) g.order = gs.length ? gs[gs.length - 1].order + 1 : 0;
    ch[gid] = g;
    gs.forEach(function(o){
      if(o.id === gid) return;
      var keep = o.uids.filter(function(u){ return uids.indexOf(u) === -1; });
      if(keep.length !== o.uids.length) ch[o.id] = {uids: keep};
    });
    writeGroups(dayId, ch);
    return gid;
  }
  function itemFormFields(pf, id, item, picks, enterJs, dayId){
    item = item || {};
    var lbl = function(t){ return '<div style="flex:1 1 100%;font:700 10.5px Inter;letter-spacing:.06em;text-transform:uppercase;color:var(--text-tertiary);margin:4px 0 -2px;">' + t + '</div>'; };
    var keys = 'onkeydown="if(event.key===\'Enter\'){' + enterJs + '}' + (pf === "edititem" ? ' if(event.key===\'Escape\'){__gt.cancelEditItem()}' : '') + '"';
    return lbl("What’s happening") +
      '<input class="field" style="flex:1 1 100%;" maxlength="80" placeholder="e.g. Round 1, Team dinner, Check in" id="' + pf + '-what-' + id + '" value="' + esc(item.what || "") + '" ' + keys + '>' +
      lbl("Location") +
      '<input class="field" style="flex:1 1 100%;" placeholder="Type it, or pick from the lists below" id="' + pf + '-title-' + id + '" value="' + esc(item.title || "") + '" ' +
        'oninput="var u=document.getElementById(\'' + pf + '-url-' + id + '\'); if(u){ u.value=\'\'; } var c=document.getElementById(\'' + pf + '-category-' + id + '\'); if(c && c.value !== \'event\'){ c.value=\'\'; }" ' + keys + '>' +
      '<input type="hidden" id="' + pf + '-url-' + id + '" value="' + esc(item.url || "") + '">' +
      '<input type="hidden" id="' + pf + '-category-' + id + '" value="' + esc(item.category || "") + '">' +
      (picks || '') +
      (dayId ? playersFieldHtml(pf, id, dayId, item) : '') +
      lbl("Address") +
      '<input class="field" style="flex:1 1 100%;" placeholder="Optional — e.g. a rented house or an Airbnb" id="' + pf + '-address-' + id + '" value="' + esc(item.address || "") + '" ' + keys + '>';
  }
  // Reads the three lines back. Location wins as the item's title; with
  // only "what's happening" filled in, that becomes the title instead.
  function readItemForm(pf, id){
    var g = function(k){ var el = document.getElementById(pf + "-" + k + "-" + id); return (el && el.value || "").trim(); };
    var what = g("what").slice(0, 80), loc = g("title");
    return {what: loc ? what : "", title: loc || what, url: loc ? g("url") : "", category: loc ? g("category") : "", address: g("address"),
      players: itemPlayersRead(pf, id), hasPlayers: !!document.getElementById(pf + "-players-" + id)};
  }
  function renderEditItemRow(d, i, trip){
    var destCats = trip ? destinationCategories(trip.destination) : null;
    var picks = (destCats
        ? quickPickSelect(i.id, "course", "Golf Courses", destCats.courses, null, "edititem") +
          quickPickSelect(i.id, "restaurant", "Restaurants", destCats.restaurants, null, "edititem")
        : '') +
      lodgingPickSelect(i.id, destCats, trip, "edititem") +
      otherPickSelect(i.id, "edititem");
    return '<div class="miniform" style="margin-top:8px;">' +
      timePickerHtml("edititem", i.id, i.time) +
      itemFormFields("edititem", i.id, i, picks, "__gt.saveEditItem(\'" + d.id + "\',\'" + i.id + "\')", d.id) +
      '<button class="btn btn-primary btn-sm" onclick="__gt.saveEditItem(\'' + d.id + '\',\'' + i.id + '\')">Save</button>' +
      '<button class="btn btn-secondary btn-sm" onclick="__gt.cancelEditItem()">Cancel</button>' +
      '</div>';
  }

  // The day's trip-map panel: pins for every item with a resolved location
  // (instant for a curated pick via LOCATION_DATA, or a previously-dropped
  // manual pin), straight-line distance from that day's lodging item, and
  // "Open in Maps" handoffs for real turn-by-turn directions. Items with no
  // location yet get a "+ Drop a pin" control instead of a fabricated one.
  function renderMapPanel(d, trip){
    var items = sortItemsByTime(d.items);
    var lodgingItem = items.filter(function(i){ return i.category === "lodging" && locationForItem(i); })[0] || null;
    var lodgingLoc = lodgingItem ? locationForItem(lodgingItem) : null;
    var placingHere = state.placingPinFor && state.placingPinFor.dayId === d.id;
    var pins = [];

    var rowsHtml = items.length === 0 ? '<div class="emptylist">No items yet — add some in the Itinerary above.</div>' :
      items.map(function(i){
        var loc = locationForItem(i);
        var placingThis = placingHere && state.placingPinFor.itemId === i.id;
        var isManualPin = typeof i.lat === "number" && typeof i.lng === "number";
        var hasCoords = loc && typeof loc.lat === "number" && typeof loc.lng === "number";
        var lodgingHasCoords = lodgingLoc && typeof lodgingLoc.lat === "number" && typeof lodgingLoc.lng === "number";
        var noteHtml;
        if(hasCoords && lodgingHasCoords && (!lodgingItem || i.id !== lodgingItem.id)){
          var mi = haversineMiles(lodgingLoc.lat, lodgingLoc.lng, loc.lat, loc.lng);
          noteHtml = '<span style="color:var(--text-tertiary);">' + fmtMiles(mi) + ' from lodging, straight-line</span>';
        } else if(loc && lodgingItem && i.id === lodgingItem.id){
          noteHtml = '<span style="color:var(--text-tertiary);">Where you’re staying</span>';
        } else if(loc && loc.address && !hasCoords){
          noteHtml = '<span style="color:var(--text-tertiary);">' + esc(loc.address) + '</span>';
        } else {
          noteHtml = '';
        }
        var actionsHtml;
        if(loc){
          if(hasCoords) pins.push({lat: loc.lat, lng: loc.lng, title: i.title, subtitle: loc.address || ""});
          actionsHtml =
            '<a href="' + esc(googleMapsUrl(loc)) + '" target="_blank" rel="noopener noreferrer" class="btn-ghost" style="padding:2px 4px;font:600 10.5px Inter;" onclick="event.stopPropagation();">Google Maps</a>' +
            '<a href="' + esc(appleMapsUrl(loc)) + '" target="_blank" rel="noopener noreferrer" class="btn-ghost" style="padding:2px 4px;font:600 10.5px Inter;" onclick="event.stopPropagation();">Apple Maps</a>' +
            (isManualPin ? '<button class="btn-ghost" style="padding:2px 4px;font:600 10.5px Inter;" onclick="__gt.clearPin(\'' + d.id + '\',\'' + i.id + '\')">Clear pin</button>' : '');
        } else if(placingThis){
          actionsHtml = '<span style="color:var(--accent);font:700 10.5px Inter;">Tap the map to place it…</span>' +
            '<button class="btn-ghost" style="padding:2px 4px;font:600 10.5px Inter;" onclick="__gt.cancelPinPlacement()">Cancel</button>';
        } else {
          actionsHtml = '<button class="btn-ghost" style="padding:2px 4px;font:600 10.5px Inter;" onclick="__gt.armPinPlacement(\'' + d.id + '\',\'' + i.id + '\')">' + ICONS.pin + ' Drop a pin</button>';
        }
        return '<div class="row" style="gap:8px;align-items:center;padding:5px 0;border-top:1px solid var(--border-subtle);flex-wrap:wrap;">' +
            '<div style="flex:1 1 120px;min-width:0;font:600 12.5px Inter;">' + esc(i.title) + (noteHtml ? '<div style="font:500 11px Inter;margin-top:1px;">' + noteHtml + '</div>' : '') + '</div>' +
            '<div class="row" style="gap:4px;flex-wrap:wrap;">' + actionsHtml + '</div>' +
          '</div>';
      }).join("");

    var showMap = pins.length > 0 || placingHere;
    var mapHtml = showMap
      ? '<div class="gt-map' + (placingHere ? ' placing' : '') + '" id="gt-map-' + d.id + '" data-dayid="' + d.id + '" data-pins="' + esc(JSON.stringify(pins)) + '"></div>'
      : '<div class="emptylist">No pins yet — tap "Drop a pin" on an item below to place one, pick a curated course/restaurant/lodging item above for one automatically, or type an address when adding the item (shows Maps links without a pin).</div>';

    return '<div class="col" style="gap:2px;margin:6px 0 4px 0;padding:10px;border-radius:10px;background:var(--bg-surface-2);">' +
      mapHtml +
      rowsHtml +
      '</div>';
  }

  function renderDayCard(d, trip){
    var dayGames = trip ? gamesForDay(trip, d.id) : [];
    var gamesRow = '<div class="row" style="gap:6px;flex-wrap:wrap;align-items:center;">' +
      dayGames.map(function(g){
        return '<div class="tag" style="color:var(--success);background:var(--success-bg);">' + esc(g.name) + '</div>';
      }).join("") +
      '<button class="btn-ghost" style="padding:2px 4px;font:600 11px Inter;" onclick="__gt.setTab(\'games\')">' + (dayGames.length ? "Edit golf games" : "+ Add golf games") + '</button>' +
      '</div>';
    var items = sortItemsByTime(d.items);
    var itemsHtml = items.length === 0
      ? '<div class="emptylist">No items yet</div>'
      : items.map(function(i){
          var isEditing = state.editingItem && state.editingItem.dayId === d.id && state.editingItem.itemId === i.id;
          if(isEditing) return renderEditItemRow(d, i, trip);
          return '<div class="item">' +
            '<button class="item-check' + (i.done?" done":"") + '" onclick="__gt.toggleItemDone(\'' + d.id + '\',\'' + i.id + '\')" aria-label="Toggle done">' + (i.done ? ICONS.check : "") + '</button>' +
            '<div class="item-time">' + esc(itemTimeLabel(i.time)) + '</div>' +
            '<div style="flex:1;min-width:0;">' +
              (i.what ? '<div class="item-title' + (i.done?" done":"") + '">' + esc(i.what) + '</div>' +
                '<div style="font:500 12.5px Inter;color:var(--text-secondary);margin-top:1px;">' + renderItemTitle(i) + '</div>'
              : '<div class="item-title' + (i.done?" done":"") + '">' + renderItemTitle(i) + '</div>') +
              (i.address ? '<div style="font:500 11px Inter;color:var(--text-tertiary);margin-top:1px;">' + ICONS.pin + ' ' + esc(i.address) + '</div>' : '') +
              (function(){ var g = itemGroup(trip, d.id, i); return g && g.uids.length ? '<div style="font:600 11.5px Inter;color:var(--success);margin-top:2px;">⛳ ' + esc(g.uids.map(function(u){ return shortPlayerName(memberByUid(trip, u).name); }).join(", ")) + '</div>' : ''; })() +
            '</div>' +
            '<div class="item-actions">' +
              '<button class="item-icon-btn" onclick="__gt.startEditItem(\'' + d.id + '\',\'' + i.id + '\')" aria-label="Edit item">' + ICONS.edit + '</button>' +
              '<button class="item-icon-btn danger" onclick="__gt.deleteItem(\'' + d.id + '\',\'' + i.id + '\')" aria-label="Delete item">' + ICONS.trash + '</button>' +
            '</div>' +
            '</div>';
        }).join("");
    var destCats = trip ? destinationCategories(trip.destination) : null;
    var quickPicks = state.openAddItemFor === d.id
      ? (destCats
          ? quickPickSelect(d.id, "course", "Golf Courses", destCats.courses) +
            quickPickSelect(d.id, "restaurant", "Restaurants", destCats.restaurants)
          : '') +
        lodgingPickSelect(d.id, destCats, trip) +
        otherPickSelect(d.id)
      : '';
    var addForm = state.openAddItemFor === d.id
      ? '<div class="miniform">' +
          timePickerHtml("newitem", d.id, "") +
          itemFormFields("newitem", d.id, null, quickPicks, "__gt.addItem(\'" + d.id + "\')", d.id) +
          '<button class="btn btn-primary btn-sm" onclick="__gt.addItem(\'' + d.id + '\')">Add</button>' +
        '</div>'
      : '';
    var mapOpen = state.openMapFor === d.id;
    return '<div class="card dayblock">' +
      '<div class="between">' +
        '<input class="field" style="font:700 11px Inter;letter-spacing:.06em;text-transform:uppercase;padding:6px 8px;border:1px solid transparent;background:transparent;width:auto;flex:1;" value="' + esc(d.label) + '" onchange="__gt.renameDay(\'' + d.id + '\', this.value)">' +
        '<button class="item-icon-btn" style="color:' + (mapOpen ? "var(--accent)" : "var(--text-tertiary)") + ';" onclick="__gt.toggleMapFor(\'' + d.id + '\')" aria-label="' + (mapOpen ? "Hide" : "Show") + ' map for ' + esc(d.label) + '">' + ICONS.map + '</button>' +
        '<button class="btn-danger-ghost" onclick="__gt.deleteDay(\'' + d.id + '\')">Remove</button>' +
      '</div>' +
      gamesRow +
      itemsHtml +
      addForm +
      '<button class="btn-ghost" style="justify-content:flex-start;padding:4px;" onclick="__gt.toggleAddItemForm(\'' + d.id + '\')">' + (state.openAddItemFor === d.id ? "Cancel" : "+ Add item") + '</button>' +
      (mapOpen ? renderMapPanel(d, trip) : "") +
      '</div>';
  }

  function rsvpBadge(rsvp){
    if(rsvp === "maybe") return '<div class="badge" style="color:var(--warning);background:var(--warning-bg);">Maybe</div>';
    if(rsvp === "out") return '<div class="badge" style="color:var(--danger);background:var(--bg-surface-2);">Can\u2019t go</div>';
    if(rsvp === "pending") return '<div class="badge" style="color:var(--text-secondary);background:var(--bg-surface-2);">Pending</div>';
    return '<div class="badge" style="color:var(--success);background:var(--success-bg);">Going</div>';
  }

  function renderEditMemberRow(m){
    return '<div style="padding:10px 0;border-top:1px solid var(--border-subtle);">' +
      memberFormHtml(state.currentTrip, m, "__gt.saveEditMember('" + m.uid + "')", "__gt.cancelEditMember()") + '</div>';
  }

  // ---------- hand off the organizer role ----------
  // The organizer can make any member who has joined from their own phone
  // the organizer (they then get the delete-trip power and organizer
  // reminders); the old organizer becomes a regular member. On the beta the
  // database permission moves too (transfer_organizer), so a member who was
  // only added by hand and never opened the trip can't be picked yet.
  function canHandOffTo(trip, m){
    return isTripOrganizer(trip) && m && m.role !== "organizer" && m.uid !== myUid() && m.rsvp !== "out";
  }
  function askTransferOrganizer(uid){ state.orgTransfer = {uid: uid}; render(); }
  function closeTransferOrganizer(){ state.orgTransfer = null; render(); }
  function confirmTransferOrganizer(){
    var trip = state.currentTrip, t = state.orgTransfer, db = getDb();
    if(!trip || !t || !db) return;
    var target = memberByUid(trip, t.uid); if(!target) return;
    t.busy = true; t.err = null; render();
    var me = myUid();
    var apply = function(){
      var members = (trip.members || []).map(function(m){
        if(m.uid === target.uid) return Object.assign({}, m, {role: "organizer"});
        if(m.role === "organizer" || m.uid === me) { var r = Object.assign({}, m, {role: "member"}); return r; }
        return m;
      });
      return db.doc("trips/" + trip.id).update({members: members, organizerChangedAt: nowIso()});
    };
    var notJoined = /^guest/.test(target.uid || "") && !target.authUid;
    var step = window.__gtTransferOrganizer
      ? (notJoined ? Promise.resolve(false) : window.__gtTransferOrganizer(trip.id, target.authUid || target.uid))
      : Promise.resolve(true);
    step.then(function(ok){
      if(!ok) throw new Error(firstName(target.name) + " hasn’t opened the trip on their phone yet. Once they join from the invite link, you can hand it off.");
      return apply();
    }).then(function(){ state.orgTransfer = null; render(); },
      function(e){ t.busy = false; t.err = (e && e.message) || "Couldn’t hand off the trip."; render(); });
  }
  function renderTransferOrganizerModal(){
    var trip = state.currentTrip, t = state.orgTransfer;
    if(!trip || !t) return "";
    var m = memberByUid(trip, t.uid); if(!m) return "";
    return '<div class="overlay" onclick="if(event.target===this){__gt.closeTransferOrganizer()}">' +
      '<div class="modal" role="dialog" aria-modal="true" aria-label="Make organizer">' +
        '<div class="between"><div class="modal-title">Make ' + esc(m.name) + ' the organizer?</div><button class="iconbtn" onclick="__gt.closeTransferOrganizer()" aria-label="Close">✕</button></div>' +
        '<div class="modal-sub">' + esc(firstName(m.name)) + ' will be able to delete the trip and will get the organizer reminders, like the swag order. You’ll stay on the trip as a regular member, and only ' + esc(firstName(m.name)) + ' can hand it back.</div>' +
        (t.err ? '<div class="banner banner-danger">' + esc(t.err) + '</div>' : '') +
        '<div class="row" style="gap:8px;">' +
          '<button class="btn btn-primary" style="flex:1;" onclick="__gt.confirmTransferOrganizer()"' + (t.busy ? ' disabled' : '') + '>' + (t.busy ? 'Handing off…' : 'Make organizer') + '</button>' +
          '<button class="btn btn-secondary" style="flex:1;" onclick="__gt.closeTransferOrganizer()">Cancel</button>' +
        '</div>' +
      '</div></div>';
  }
  function renderMembersTab(trip){
    var members = trip.members || [];
    var iamMember = state.profile && members.some(function(m){ return m.uid === state.profile.uid; });
    var me = state.profile && members.filter(function(m){ return m.uid === state.profile.uid; })[0];

    var going = members.filter(function(m){ return (m.rsvp || "going") === "going"; }).length;
    var maybe = members.filter(function(m){ return m.rsvp === "maybe"; }).length;
    var pending = members.filter(function(m){ return m.rsvp === "pending"; }).length;

    var statsHtml = '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;">' +
      '<div class="card" style="align-items:center;text-align:center;gap:2px;"><div style="font:800 18px Inter;">' + going + '</div><div class="section-label" style="margin:0;">Going</div></div>' +
      '<div class="card" style="align-items:center;text-align:center;gap:2px;"><div style="font:800 18px Inter;">' + maybe + '</div><div class="section-label" style="margin:0;">Maybe</div></div>' +
      '<div class="card" style="align-items:center;text-align:center;gap:2px;"><div style="font:800 18px Inter;">' + pending + '</div><div class="section-label" style="margin:0;">Pending</div></div>' +
      '</div>';

    var listHtml = members.length === 0 ? '<div class="emptylist">No one has joined yet.</div>' :
      '<div class="col" style="gap:0;">' + members.map(function(m){
        if(state.editingMember === m.uid) return renderEditMemberRow(m);
        var contactBits = [];
        if(m.email) contactBits.push('<a href="mailto:' + esc(m.email) + '" style="color:var(--text-tertiary);text-decoration:none;" onclick="event.stopPropagation()">' + esc(m.email) + '</a>');
        if(m.phone) contactBits.push('<a href="tel:' + esc(m.phone.replace(/[^\d+]/g, "")) + '" style="color:var(--text-tertiary);text-decoration:none;" onclick="event.stopPropagation()">' + esc(m.phone) + '</a>');
        var contactRow = contactBits.length
          ? '<div style="font:500 11.5px Inter;display:flex;gap:10px;flex-wrap:wrap;margin-top:1px;">' + contactBits.join("") + '</div>'
          : '';
        return '<div class="row" style="padding:10px 0;border-top:1px solid var(--border-subtle);">' +
          '<div class="avatar">' + esc(initials(m.name)) + '</div>' +
          '<div style="flex:1;min-width:0;">' +
            '<div style="font:600 13.5px Inter;">' + esc(m.name) + '</div>' +
            (m.role === "organizer" ? '<div style="font:600 11px Inter;color:var(--text-tertiary);">Organizer</div>' : '') +
            memberDetailsLine(trip, m) +
            contactRow +
            (canSendLinkTo(trip, m) ? '<button class="plink-btn" onclick="__gt.openPlayerLink(\'' + m.uid + '\')">' + ICONS.link + (memberJoined(m) ? ' Their link' : ' Send ' + esc(firstName(m.name)) + ' their link') + '</button>' : '') +
            (canHandOffTo(trip, m) ? '<button class="btn-ghost" style="padding:4px 0 0;font:600 11.5px Inter;border:none;" onclick="__gt.askTransferOrganizer(\'' + m.uid + '\')">Make organizer</button>' : '') +
          '</div>' +
          rsvpBadge(m.rsvp) +
          '<button class="item-icon-btn" onclick="__gt.startEditMember(\'' + m.uid + '\')" aria-label="Edit ' + esc(m.name) + '">' + ICONS.edit + '</button>' +
          '<button class="item-icon-btn danger" onclick="__gt.removeMember(\'' + m.uid + '\')" aria-label="Remove ' + esc(m.name) + '">' + ICONS.trash + '</button>' +
          '</div>';
      }).join("") + '</div>';

    var addMemberForm = state.addMemberOpen ? memberFormHtml(trip, null, "__gt.addMember()", "__gt.toggleAddMemberForm()") : '';
    var addMemberSection = '<div class="col" style="gap:4px;">' +
      addMemberForm +
      (state.addMemberOpen ? '' : '<button class="btn-ghost" style="justify-content:flex-start;padding:4px;" onclick="__gt.toggleAddMemberForm()">+ Add member</button>') +
      '</div>';

    var myStatusRow = (iamMember && me) ? '<div class="col" style="gap:8px;">' +
        '<div class="section-label">Your status</div>' +
        '<div class="row" style="gap:8px;">' +
          '<button class="btn ' + ((me.rsvp||"going")==="going"?"btn-primary":"btn-secondary") + '" style="flex:1;" onclick="__gt.updateMyRsvp(\'' + trip.id + '\',\'going\')">Going</button>' +
          '<button class="btn ' + (me.rsvp==="maybe"?"btn-primary":"btn-secondary") + '" style="flex:1;" onclick="__gt.updateMyRsvp(\'' + trip.id + '\',\'maybe\')">Maybe</button>' +
        '</div></div>'
      : (iamMember ? '' : rsvpPrompt(trip.id, "Are you coming?"));

    return '<div class="col" style="gap:16px;">' +
      '<div class="between"><div class="section-label">Members (' + members.length + ')</div></div>' +
      statsHtml +
      listHtml +
      addMemberSection +
      renderHandicapCard(trip, 'Everyone enters their course handicap once at the start of the trip (use + for a plus handicap). The scorecard then puts a dot on each hole where that player gets a stroke.') +
      myStatusRow +
      renderRidesCard(trip) +
      renderInviteByEmail(trip) +
      '<div class="col" style="gap:6px;">' +
        '<div class="section-label">Or text them a link</div>' +
        '<div class="note">Everyone gets their own personal link, so nobody has to find their name on a list. Add the person above with <b>+ Add member</b>, then tap <b>Send … their link</b> under their name.</div>' +
      '</div>' +
      '</div>';
  }

  function renderVoteTab(trip){
    var poll = trip.poll;

    if(!poll){
      var opts = state.pollDraftOptions || [];
      var optsHtml = opts.length === 0 ? '<div class="emptylist">No options added yet.</div>' :
        '<div class="col" style="gap:6px;">' + opts.map(function(o, i){
          return '<div class="row" style="justify-content:space-between;background:var(--bg-surface-2);border-radius:8px;padding:8px 10px;">' +
            '<div style="font:600 13px Inter;">' + esc(o) + '</div>' +
            '<button class="item-del" onclick="__gt.pollDraftRemoveOption(' + i + ')" aria-label="Remove option">' + ICONS.trash + '</button>' +
            '</div>';
        }).join("") + '</div>';
      var err = state.pollError ? '<div class="banner banner-danger">' + esc(state.pollError) + '</div>' : "";

      var qConf = pollQuestionByKey(state.pollDraftQuestionKey);
      var questionSelectHtml = '<div class="col"><label class="flabel" for="poll-question-select">Question</label>' +
        '<select class="field" id="poll-question-select" onchange="__gt.setPollQuestion(this.value)">' +
          '<option value="">Choose a question…</option>' +
          POLL_QUESTIONS.map(function(q){
            return '<option value="' + q.key + '"' + (state.pollDraftQuestionKey === q.key ? " selected" : "") + '>' + esc(q.question) + '</option>';
          }).join("") +
        '</select></div>';

      var curatedList = qConf ? pollQuestionOptions(trip, qConf) : null;
      var quickAddHtml = "";
      if(qConf && curatedList){
        quickAddHtml = '<div class="col"><label class="flabel" for="poll-quickadd-select">Pick from the ' + esc(qConf.plural) + ' list</label>' +
          '<select class="field" id="poll-quickadd-select" onchange="if(this.value){__gt.pollDraftAddOption(this.value);} this.selectedIndex=0;">' +
            '<option value="">Choose a place to add…</option>' +
            curatedList.map(function(o){ return '<option value="' + esc(o.name) + '">' + esc(o.name) + '</option>'; }).join("") +
          '</select></div>';
      } else if(qConf){
        quickAddHtml = '<div class="note">No curated ' + esc(qConf.plural) + ' list for this destination yet — add options manually below.</div>';
      }

      return '<div class="col" style="gap:16px;">' +
        '<div class="empty" style="padding:20px 4px;">' +
          '<div class="empty-icon">' + ICONS.vote + '</div>' +
          '<div class="empty-title">No destination poll yet</div>' +
          '<div class="empty-sub">Pick a question, add a few options, and let the group vote.</div>' +
        '</div>' +
        err +
        questionSelectHtml +
        quickAddHtml +
        '<div class="col"><label class="flabel" for="poll-opt-input">' + (curatedList ? "Add a custom option" : "Add option") + '</label>' +
          '<div class="row" style="gap:8px;">' +
            '<input class="field" id="poll-opt-input" placeholder="e.g. Pinehurst No. 2" onkeydown="if(event.key===\'Enter\'){event.preventDefault();__gt.pollDraftAddOption()}">' +
            '<button class="btn btn-secondary btn-sm" onclick="__gt.pollDraftAddOption()">Add</button>' +
          '</div>' +
        '</div>' +
        optsHtml +
        '<button class="btn btn-primary btn-block" onclick="__gt.createPoll()">Create Poll</button>' +
        '</div>';
    }

    var votes = poll.votes || {};
    var counts = {};
    var total = 0;
    (poll.options || []).forEach(function(o){ counts[o.id] = 0; });
    Object.keys(votes).forEach(function(uid){
      var optId = votes[uid];
      if(counts.hasOwnProperty(optId)){ counts[optId]++; total++; }
    });
    var myVote = state.profile ? votes[state.profile.uid] : null;
    var isClosed = poll.status === "closed";
    var isCreator = state.profile && poll.createdBy === state.profile.uid;

    var optionsHtml = (poll.options || []).map(function(o){
      var c = counts[o.id] || 0;
      var pct = total > 0 ? Math.round((c / total) * 100) : 0;
      var mine = myVote === o.id;
      return '<button class="card" style="width:100%;text-align:left;background:var(--bg-surface);border-color:' + (mine ? "var(--accent)" : "var(--border-subtle)") + ';cursor:' + (isClosed ? "default" : "pointer") + ';" ' +
        (isClosed ? "" : 'onclick="__gt.votePoll(\'' + o.id + '\')"') + '>' +
        '<div class="between" style="margin-bottom:6px;">' +
          '<div style="font:700 14px Inter;">' + esc(o.label) + (mine ? ' <span style="color:var(--accent);font:700 11px Inter;">· Your pick</span>' : '') + '</div>' +
          '<div style="font:700 13px Inter;color:var(--text-secondary);white-space:nowrap;">' + c + ' vote' + (c === 1 ? "" : "s") + '</div>' +
        '</div>' +
        '<div style="height:6px;border-radius:4px;background:var(--bg-surface-2);overflow:hidden;"><div style="height:100%;width:' + pct + '%;background:var(--accent);border-radius:4px;"></div></div>' +
        '</button>';
    }).join("");

    var addOptRow = isClosed ? "" :
      '<div class="row" style="gap:8px;">' +
        '<input class="field" id="poll-add-opt" placeholder="Add another option">' +
        '<button class="btn btn-secondary btn-sm" onclick="__gt.addPollOptionLive()">Add</button>' +
      '</div>';

    var creatorControls = (isCreator && !isClosed) ? '<button class="btn-danger-ghost" onclick="__gt.closePoll()">End voting</button>' :
      (isCreator && isClosed) ? '<button class="btn-ghost" onclick="__gt.reopenPoll()">Reopen voting</button>' : "";

    return '<div class="col" style="gap:14px;">' +
      '<div class="between"><div class="section-label">' + esc(poll.question || "Destination vote") + (isClosed ? " · Closed" : "") + '</div></div>' +
      '<div class="col" style="gap:10px;">' + optionsHtml + '</div>' +
      addOptRow +
      (creatorControls ? '<div>' + creatorControls + '</div>' : "") +
      (total > 0 ? '<div class="emptylist">' + total + ' vote' + (total === 1 ? "" : "s") + ' so far</div>' : "") +
      '</div>';
  }

  function renderChatTab(trip){
    var msgs = state.messages || [];
    var listHtml;
    if(!state.messagesLoaded){
      listHtml = '<div class="emptylist">Loading messages…</div>';
    } else if(msgs.length === 0){
      listHtml = '<div class="empty" style="padding:30px 4px;">' +
        '<div class="empty-icon">' + ICONS.chat + '</div>' +
        '<div class="empty-title">No messages yet</div>' +
        '<div class="empty-sub">Say hello to the group.</div>' +
        '</div>';
    } else {
      listHtml = msgs.map(function(m){
        var mine = state.profile && m.uid === state.profile.uid;
        return '<div class="col" style="gap:2px;align-items:' + (mine ? "flex-end" : "flex-start") + ';">' +
          '<div style="font:700 10.5px Inter;color:var(--text-tertiary);">' + esc(m.name || "Someone") + '</div>' +
          '<div style="max-width:80%;padding:9px 12px;border-radius:12px;background:' + (mine ? "var(--accent)" : "var(--bg-surface-2)") + ';color:' + (mine ? "#fff" : "var(--text-primary)") + ';font:500 13.5px/1.4 Inter;white-space:pre-wrap;word-break:break-word;">' + esc(m.text) + '</div>' +
          '</div>';
      }).join("");
    }
    return '<div class="col" style="gap:14px;">' +
      '<div id="chat-scroll" class="col" style="gap:10px;">' + listHtml + '</div>' +
      '<div class="row" style="gap:8px;position:sticky;bottom:12px;background:var(--bg-app);padding-top:4px;">' +
        '<input class="field" id="chat-input" placeholder="Message the group" value="' + esc(state.chatInput) + '" onkeydown="if(event.key===\'Enter\'){event.preventDefault();__gt.sendMessage(\'' + trip.id + '\')}">' +
        '<button class="btn btn-primary btn-sm" onclick="__gt.sendMessage(\'' + trip.id + '\')">Send</button>' +
      '</div>' +
      '</div>';
  }

  function renderGamesTab(trip){
    var selected = trip.selectedGames || [];
    var selectedSet = {};
    selected.forEach(function(id){ selectedSet[id] = true; });

    var selectedNames = GOLF_GAMES.filter(function(g){ return selectedSet[g.id]; }).map(function(g){ return g.name; });
    var summary = selectedNames.length > 0
      ? '<div class="note">Playing this trip: ' + esc(selectedNames.join(", ")) + '</div>'
      : "";

    var itinerary = trip.itinerary || [];
    var gameDayMap = trip.gameDayMap || {};

    var cardsHtml = GOLF_GAMES.map(function(g){
      var isOpen = state.expandedGameId === g.id;
      var isSelected = !!selectedSet[g.id];
      var assignedDayIds = gameDayMap[g.id] || [];

      var dayPicker = "";
      if(isSelected){
        if(itinerary.length === 0){
          dayPicker = '<div class="note" style="padding:8px 10px;">Add a day in the Itinerary tab to tie this game to a specific round or course.</div>';
        } else {
          dayPicker = '<div class="col" style="gap:6px;">' +
            '<div style="font:700 11px Inter;letter-spacing:.03em;text-transform:uppercase;color:var(--text-tertiary);">Playing on</div>' +
            '<div class="row" style="gap:6px;flex-wrap:wrap;">' +
              itinerary.map(function(d){
                var on = assignedDayIds.indexOf(d.id) !== -1;
                return '<button class="badge" style="cursor:pointer;border:1px solid ' + (on ? "var(--accent)" : "var(--border-default)") + ';color:' + (on ? "var(--accent)" : "var(--text-secondary)") + ';background:' + (on ? "var(--accent-tint)" : "var(--bg-surface)") + ';" onclick="event.stopPropagation();__gt.toggleGameDay(\'' + g.id + '\',\'' + d.id + '\')">' + esc(d.label || "Day") + '</button>';
              }).join("") +
            '</div>' +
            (assignedDayIds.length === 0 ? '<div style="font:500 12px Inter;color:var(--text-tertiary);">Not on any round yet. Tap a day above to play it that day.</div>' : '<div style="font:500 12px Inter;color:var(--text-tertiary);">Tap a highlighted day to take this game off that round.</div>') +
          '</div>' +
          (g.id === "scramble" || !assignedDayIds.length ? '' :
            '<div class="col gbet" style="gap:6px;">' +
              '<div style="font:700 11px Inter;letter-spacing:.03em;text-transform:uppercase;color:var(--text-tertiary);">The bet</div>' +
              itinerary.filter(function(d){ return assignedDayIds.indexOf(d.id) !== -1; }).map(function(d){
                var stake = gameStake(trip, d.id, g.id);
                return '<div class="betrow" onclick="event.stopPropagation()"><span class="betlabel" style="min-width:56px;">' + esc(d.label || "Round") + '</span><div class="betinput"><span>$</span>' +
                  '<input class="field" type="text" inputmode="decimal" maxlength="7" placeholder="0" value="' + (stake ? esc(String(stake)) : "") + '" aria-label="Bet for ' + esc(g.name) + ' on ' + esc(d.label || "this round") + '" ' +
                  'oninput="this.value=this.value.replace(/[^0-9.]/g,\'\')" onchange="__gt.setGameStakeFor(\'' + d.id + '\',\'' + g.id + '\',this.value)" onkeydown="if(event.key===\'Enter\'){this.blur()}"></div>' +
                  '<span class="betunit">' + esc(BET_UNITS[g.id] || "to the winner") + '</span></div>';
              }).join("") +
              '<div style="font:500 12px Inter;color:var(--text-tertiary);">Leave it blank for no money. The scorecard keeps the running tab once scores come in.</div>' +
            '</div>');
        }
      }

      return '<div class="card" style="padding:0;overflow:hidden;' + (isSelected ? "border-color:var(--accent);" : "") + '">' +
        '<div class="row" style="padding:12px 14px;cursor:pointer;gap:10px;align-items:flex-start;" onclick="__gt.toggleGameExpand(\'' + g.id + '\')">' +
          '<div style="flex:1;min-width:0;">' +
            '<div class="row" style="gap:8px;flex-wrap:wrap;">' +
              '<div style="font:700 14px Inter;">' + esc(g.name) + '</div>' +
              (isSelected ? '<div class="badge" style="color:var(--success);background:var(--success-bg);">Playing</div>' : "") +
            '</div>' +
            (function(){
              if(!isSelected || g.id === "scramble") return "";
              var bets = itinerary.filter(function(d){ return assignedDayIds.indexOf(d.id) !== -1 && gameStake(trip, d.id, g.id); })
                .map(function(d){ return (d.label || "Round") + " $" + gameStake(trip, d.id, g.id); });
              return bets.length ? '<div style="font:600 12px Inter;color:var(--text-secondary);margin-top:4px;">💵 ' + esc(bets.join(" · ")) + '</div>' : (assignedDayIds.length ? '<div style="font:500 12px Inter;color:var(--text-tertiary);margin-top:4px;">No bet set · tap to add one</div>' : '');
            })() +
            '<div class="tag" style="margin-top:5px;">' + esc(g.tag) + '</div>' +
          '</div>' +
          '<div style="flex-shrink:0;color:var(--text-tertiary);margin-top:2px;transform:rotate(' + (isOpen ? "180deg" : "0deg") + ');transition:transform .15s;">' + ICONS.chevron + '</div>' +
        '</div>' +
        (isOpen ? '<div class="col" style="padding:0 14px 14px 14px;gap:10px;">' +
          '<div style="font:500 13px/1.55 Inter;color:var(--text-secondary);">' + esc(g.rules) + '</div>' +
          '<button class="btn ' + (isSelected ? "btn-secondary" : "btn-primary") + ' btn-sm" style="align-self:flex-start;" onclick="event.stopPropagation();__gt.toggleGameSelected(\'' + g.id + '\')">' + (isSelected ? "Remove from this trip" : "Play this on our trip") + '</button>' +
          dayPicker +
        '</div>' : "") +
        '</div>';
    }).join("");

    return '<div class="col" style="gap:14px;">' +
      '<div class="note">Classic golf betting games to pick from — house rules vary by group, so confirm the details before playing for money.</div>' +
      summary +
      '<div class="col" style="gap:10px;">' + cardsHtml + '</div>' +
      '</div>';
  }

  function renderNameModal(){
    if(!state.joinPromptFor) return "";
    return '<div class="overlay"><form class="modal" onsubmit="__gt.submitName(event)">' +
      '<div class="modal-title">What’s your first and last name?</div>' +
      '<div class="modal-sub">Shown to other trip members so they know who added what. A last name keeps two Mikes from getting mixed up.</div>' +
      '<input class="field" id="nameinput" placeholder="First and last name" autocomplete="name" value="' + esc(state.nameDraft != null ? state.nameDraft : (state.joinPromptFor === "rename" && state.profile ? state.profile.name : "")) + '">' +
      (state.nameErr ? '<div class="banner banner-danger">' + esc(state.nameErr) + '</div>' : '') +
      '<div class="row" style="gap:8px;">' +
        '<button type="button" class="btn btn-secondary" style="flex:1;" onclick="__gt.cancelNamePrompt()">Cancel</button>' +
        '<button type="submit" class="btn btn-primary" style="flex:1;">Continue</button>' +
      '</div>' +
      '</form></div>';
  }

  // Full-page re-render replaces the entire DOM tree via innerHTML, so any
  // live Leaflet map instance from the previous render is already detached
  // and must be torn down and rebuilt against the fresh .gt-map container —
  // there's no way to "keep" a Leaflet instance across that kind of redraw.
  var leafletMaps = {}; // dayId -> L.Map instance, only for currently-open panels
  // Leaflet needs to unbind its own listeners while its container is still
  // attached to the document, or a stray in-flight callback (tile load,
  // moveend) throws when it fires against a node innerHTML already tore
  // out from under it. So every tracked instance is torn down here, before
  // the DOM replacement in render() — never after.
  function teardownMaps(){
    Object.keys(leafletMaps).forEach(function(dayId){
      try{ leafletMaps[dayId].remove(); }catch(e){}
    });
    leafletMaps = {};
  }
  function syncMaps(){
    if(typeof L === "undefined") return; // cdnjs script blocked/slow to load — map panel just stays a list
    var containers = document.querySelectorAll(".gt-map");
    for(var idx = 0; idx < containers.length; idx++){
      (function(el){
        var dayId = el.getAttribute("data-dayid");
        var pins = [];
        try{ pins = JSON.parse(el.getAttribute("data-pins") || "[]"); }catch(e){}
        var center = pins.length ? [pins[0].lat, pins[0].lng] : [39.8, -98.6];
        var zoom = pins.length ? 13 : 4;
        // Animations disabled outright: they run on deferred requestAnimationFrame
        // callbacks that can fire after teardownMaps() has already torn the
        // instance down for the next render (this app fully replaces the DOM on
        // every state change, so a map's lifespan can be very short), throwing
        // on a now-detached pane. Not worth the visual polish for a utility pin map.
        var map = L.map(el, {
          scrollWheelZoom: false, zoomAnimation: false, fadeAnimation: false, markerZoomAnimation: false
        }).setView(center, zoom);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
        }).addTo(map);
        var bounds = [];
        pins.forEach(function(p){
          var marker = L.marker([p.lat, p.lng]).addTo(map);
          var popupHtml = "<b>" + esc(p.title) + "</b>" + (p.subtitle ? "<br>" + esc(p.subtitle) : "");
          marker.bindPopup(popupHtml);
          bounds.push([p.lat, p.lng]);
        });
        if(bounds.length > 1) map.fitBounds(bounds, {padding: [28, 28], animate: false});
        var placing = state.placingPinFor && state.placingPinFor.dayId === dayId;
        if(placing){
          map.once("click", function(e){
            __gt.dropPin(state.placingPinFor.dayId, state.placingPinFor.itemId, e.latlng.lat, e.latlng.lng);
          });
        }
        leafletMaps[dayId] = map;
      })(containers[idx]);
    }
  }

  // Two renders can land close enough together (e.g. a state change that
  // calls render() directly, immediately followed by the db subscription's
  // own render() once the write round-trips) that both schedule a syncMaps
  // callback before either fires. Each queued callback would otherwise call
  // L.map() on the same still-current container a second time, which
  // Leaflet rejects outright. A generation counter lets only the LAST
  // scheduled callback actually run — anything superseded by a newer
  // render before its 30ms is up quietly no-ops instead.
  var mapSyncGen = 0;
  function render(){
    teardownMaps();
    var html;
    if(state.view === "create") html = renderCreate();
    else if(state.view === "market") html = renderMarket();
    else if(state.view === "trip") html = renderTrip();
    else if(state.view === "join") html = renderJoin();
    else if(state.view === "round") html = renderRoundCreate();
    else if(state.view === "play") html = renderPlay();
    else html = renderHome();
    if(state.view === "home") html += renderPlaceModal();
    if(state.view === "home") html += renderHomeFeatureModal();
    if(state.view === "trip" && state.tripTab === "photos") html += renderPhotoViewer();
    if(state.view === "trip") html += renderDeleteTripModal() + renderLeaveTripModal() + renderShareLeaderboardModal() + renderTripEditModal() + renderTransferOrganizerModal();
    if(state.view === "trip") html += renderCoverPicker();
    if(state.view === "trip" || state.view === "play" || state.view === "round") html += renderCardModals();
    html += renderNameModal();
    html += renderFeedbackModal();
    html += renderDevLinkModal();
    if(state.view === "trip") html += renderPlayerLinkModal();
    html += renderInviteAskModal();
    if(state.view === "trip" || state.view === "play") html += renderGhinPostModal();
    document.getElementById("app").innerHTML = html;
    mapSyncGen++;
    (function(gen){
      setTimeout(function(){ if(gen === mapSyncGen){ syncMaps(); syncHoleMap(); } }, 30);
    })(mapSyncGen);
  }

  // ---------- boot ----------
  function boot(data){
    data = data || {};
    window.__gtRerender = function(){ try { render(); } catch(e){} };
    if(data.state){
      Object.assign(state, data.state);
    }
    subscribeTrips();
    var params = new URLSearchParams(window.location.search);
    var tripParam = params.get("trip");
    if(tripParam){
      var tabParam = params.get("tab");
      if(params.get("step") === "details" || params.get("rsvp")){
        // A personal link opened again (a new phone, or the Home Screen icon):
        // if this player already joined, go straight to the trip.
        if(params.get("i") && !params.get("rsvp")) state.joinSkipIfJoined = true;
        openJoin(tripParam, params.get("rsvp"));
      }
      else {
        if(tabParam === "dayrecap") state.recapDayId = params.get("day") || null;
        openTrip(tripParam, tabParam === "leaderboard" || tabParam === "swag" || tabParam === "recap" || tabParam === "dayrecap" || tabParam === "itinerary" ? tabParam : "overview");
      }
      if(params.get("play")) openPlay(params.get("play"));
    } else {
      render();
    }
  }

  if(window.claude && window.claude.hot){
    window.claude.hot.snapshot(function(){ return {state: {profile: state.profile}}; });
  }
  if(window.claude && window.claude.hot && window.claude.hot.ready){
    window.claude.hot.ready(boot);
  } else {
    boot((window.claude && window.claude.hot && window.claude.hot.data) || {});
  }
})();
