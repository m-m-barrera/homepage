// "Add to calendar" in the demos. On iPhone, iPad and Mac it asks Apple or Google Calendar; elsewhere it opens Google.
(function () {
  const APPLE = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
  let box;

  function appleLink(google) {
    const q = new URL(google).searchParams, [start, end] = (q.get('dates') || '').split('/');
    return 'https://theguestlistcoph.com/calendar?' + new URLSearchParams({ title: q.get('text') || '', start, end, location: q.get('location') || '' });
  }

  function choose(link) {
    if (!box) {
      box = document.createElement('dialog');
      box.id = 'calchoice';
      box.setAttribute('aria-label', 'Add to calendar');
      box.innerHTML = '<style>#calchoice{border:0;border-radius:22px;padding:18px;width:min(320px,calc(100vw - 40px));box-sizing:border-box;background:#fff;color:#1E1A16;font:500 17px/1.3 system-ui,sans-serif;text-align:center;letter-spacing:normal;text-transform:none}'
        + '#calchoice::backdrop{background:rgba(20,16,13,.55)}#calchoice p{margin:4px 0 14px;font-weight:700}'
        + '#calchoice a,#calchoice button{display:flex;align-items:center;justify-content:center;width:100%;min-height:50px;margin:10px 0 0;box-sizing:border-box;border:0;border-radius:999px;background:#1E1A16;color:#fff;font:inherit;text-decoration:none;cursor:pointer}'
        + '#calchoice button{background:none;color:#1E1A16}#calchoice a:active,#calchoice button:active{opacity:.7}</style>'
        + '<p>Add to calendar</p><a target="_top">Apple Calendar</a><a target="_blank" rel="noopener">Google Calendar</a><button type="button">Cancel</button>';
      document.body.appendChild(box);
      box.addEventListener('click', e => { if (e.target === box || e.target.closest('a,button')) box.close(); });
    }
    const [apple, google] = box.querySelectorAll('a');
    apple.href = appleLink(link.href);
    google.href = link.href;
    box.showModal();
  }

  document.addEventListener('click', e => {
    const link = e.target.closest && e.target.closest('a[href^="https://calendar.google.com/"]');
    if (!link || (box && box.contains(link))) return;
    if (APPLE && window.HTMLDialogElement) { e.preventDefault(); choose(link); }
    else { link.target = '_blank'; link.rel = 'noopener'; }   // Google won't open inside the homepage's demo window
  });
})();
