// תקרת עוסק פטור: כשההרשמה סגורה (עד 1.1.2027) כפתורי הרכישה מוחלפים בהודעה.
(function () {
  fetch('https://patur-cap.coheneve95.workers.dev/status').then(function (r) { return r.json(); }).then(function (s) {
    if (!s.closed) return;
    function lock() {
      document.querySelectorAll('a[href*="mrng.to"]').forEach(function (a) {
        a.removeAttribute('href');
        a.setAttribute('aria-disabled', 'true');
        a.textContent = 'ההרשמה תיפתח מחדש ב-1.1.2027';
        a.style.opacity = '.65';
        a.style.cursor = 'default';
      });
    }
    lock();
    setTimeout(lock, 1500);
  }).catch(function () {});
})();
