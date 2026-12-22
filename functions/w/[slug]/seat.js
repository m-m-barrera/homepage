import { extra } from '../../../site-builder/extras.mjs';

export const onRequestGet = ctx => extra(ctx, { need: 'seat', kind: 'seat', scripts: ['seat.js'] });
