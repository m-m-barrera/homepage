import { extra } from '../../../site-builder/extras.mjs';

// where the welcome sign's QR code leads: find a seat, share photos, send a gift
export const onRequestGet = ctx => extra(ctx, { kind: 'welcome', scripts: ['welcome.js'], data: (_, c, who) => ({ who }) });
