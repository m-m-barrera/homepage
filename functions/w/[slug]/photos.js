import { extra } from '../../../site-builder/extras.mjs';

// the guestbook and photo wall open only with the key in the reception QR code (or the couple's own key)
export const onRequestGet = ctx => extra(ctx, { need: 'photos', kind: 'photos', locked: 'guest', scripts: ['wall.js'], data: ({ env }, c, who) => ({ ready: !!env.PHOTOS || !!c.sample, who }) });
