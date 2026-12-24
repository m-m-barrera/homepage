// Sari-sari store: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'sarisari',
  name: 'Sari-sari store',
  pair: 'jeepney',
  lang: 'fil',
  wide: true,
  motif: ['#E63946', '#FFD23F'],
  fonts: 'https://fonts.googleapis.com/css2?family=Bungee&family=Space+Mono:wght@400;700&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#FFF6E5',
    bg: '#FFF6E5',
    ink: '#2B2622',
    soft: '#6B6158',
    body: `'DM Sans', sans-serif`,
    head: `'Bungee', sans-serif`,
    headWeight: 400,
    headSize: '25px',
    line: '#2B2622',
    field: '#FFFFFF',
    btn: '#C9242F',
    btnInk: '#FFFFFF',
    btnLine: '2px solid #2B2622',
    btnShadow: '0 4px 0 #2B2622',
    on: '#2B2622',
    onInk: '#FFD23F',
    off: '#FFFFFF',
    offInk: '#2B2622',
    optLine: '2px solid #2B2622',
    err: '#B3261E',
    round: '10px'
  },
  css: `.resibo{margin:24px 24px 0;padding:22px 20px;background:#FFFFFF;font:14px/1.5 'Space Mono',monospace;box-shadow:0 8px 20px rgba(0,0,0,.08);border-bottom:3px dashed #CDBFA6;text-align:left}.lr{display:flex;justify-content:space-between;gap:10px}`,
  back: '<div aria-hidden="true" style="height: 46px; background: repeating-linear-gradient(90deg, #E63946 0 30px, #FFFFFF 30px 60px); border-radius: 0 0 18px 18px; box-shadow: 0 6px 0 rgba(0,0,0,.08)"></div>',
  hero: `<div style="padding: 20px 24px 0"><div style="padding: 14px; border: 3px solid #2B2622; border-radius: 12px; background: #FFD23F; text-align: center"><p style="font-size: 12px; font-weight: 700; letter-spacing: .2em">{{tindahan}}</p><h1 style="margin: 4px 0 0; font-family: 'Bungee', sans-serif; font-weight: 400; font-size: 28px; line-height: 1.08">{{NAMES}}</h1><p style="margin: 6px 0 0; font-size: 13px; font-weight: 700">Bukas: {{date}} · {{place}}</p></div>
<div style="display: flex; gap: 12px; margin-top: 16px"><div class="ph" data-photo style="background: #F2DDB6; height: 180px; flex: 1; border: 3px solid #2B2622; border-radius: 12px">{{photo}}</div><div style="flex: 1; display: grid; gap: 8px; align-content: start; font-size: 13px"><span style="padding: 8px; border: 2px dashed #2B2622; border-radius: 8px">{{kendi}}</span><span style="padding: 8px; border: 2px dashed #2B2622; border-radius: 8px">Load ng saya</span><span style="padding: 8px; border: 2px dashed #2B2622; border-radius: 8px; background: #FFFFFF; font-weight: 700">{{upuan}}</span></div></div></div>`,
  item: '<div style="margin-top: 16px; padding: 14px 16px; border: 3px solid #2B2622; border-radius: 12px; background: #FFFFFF"><p style="font-weight: 700">{{pagdalo}}</p><p style="margin: 2px 0 0; font-size: 13px; color: #6B6158">{{date}} · Libre, may kasamang handaan</p></div>',
  done: '<div class="resibo"><p style="text-align: center; font-weight: 700">{{tindahan}} {{NAMES}}</p><p style="margin: 2px 0 14px; text-align: center; font-size: 12px">OR# {{code}}{{yy}} · {{PLACE}}</p><div data-show="yes"><p class="lr"><span data-t="PAGDALO x{n}"></span><span>P0.00</span></p><template data-each="meal"><p class="lr"><span data-t="{meal} x{k}"></span><span>LIBRE</span></p></template><p class="lr"><span>HANDAAN</span><span>LIBRE</span></p><p class="lr" style="margin-top: 10px; padding-top: 10px; border-top: 1px dashed #2B2622; font-weight: 700"><span>TOTAL</span><span>PAGMAMAHAL</span></p></div><p data-show="no" style="text-align: center; font-weight: 700">SAYANG!</p></div>',
  events: {
    tindahan: { wedding: 'TINDAHAN NINA', company: 'TINDAHAN NG', other: 'TINDAHAN NI' },
    kendi: { wedding: 'Kendi ng pag-ibig', other: 'Kendi ng kasiyahan' },
    upuan: { wedding: '1 upuan sa kasal', other: '1 upuan sa handaan' },
    pagdalo: { wedding: 'Pagdalo sa kasal', other: 'Pagdalo sa handaan' }
  },
  words: {
    label: 'Pabili po! Ano’ng pangalan mo?',
    go: 'Pumasok sa tindahan',
    q: 'Ano’ng bibilhin mo, {first}?',
    yes: 'Bibili ako! (Dadalo)',
    no: 'Next time na lang',
    count: 'Ilang piraso? (ilang tao)',
    next: 'Ilagay sa basket',
    msg: 'Sulat sa likod ng resibo',
    msgHold: 'Mensahe {{sa}}',
    send: 'Magbayad (libre!)',
    yesDone: 'Salamat po, {first}! Kita-kits!',
    change: 'Palitan ang sagot'
  }
};
