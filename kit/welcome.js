import { K, $, make, key } from './lib.js';
const app = $('#app'), go = (path, text, main) => make('p', {}, make('a', { href: K.base + path, className: 'button wide' + (main ? ' main' : ''), textContent: text }));
app.append(make('p', { className: 'lead', textContent: 'We’re so glad you’re here.' }));
if (K.has.includes('seat')) app.append(go('/seat', 'Find my seat', true));
if (K.has.includes('photos') && K.who) app.append(go('/photos?k=' + encodeURIComponent(key), 'Sign the guestbook', !K.has.includes('seat')));
if (K.has.includes('gifts')) app.append(go('/gifts', 'Gift registry'));
app.append(go('', 'See the invitation'));
