import { K, $, make, key } from './lib.js';
const app = $('#app'), go = (path, text, main) => make('p', {}, make('a', { href: K.base + path, className: 'button wide' + (main ? ' main' : ''), textContent: text }));
app.append(make('p', { className: 'lead', textContent: 'We’re so glad you’re here.' }));
if (K.has.includes('seat')) app.append(go('/seat', 'Find my seat', true));
if (K.has.includes('photos') && K.who) app.append(go('/photos?k=' + encodeURIComponent(key), 'Share my photos', !K.has.includes('seat')));
if (K.giftsOpen) app.append(go('/gifts', 'Gift registry'));
if (!K.only) app.append(go('', 'See the invitation'));
