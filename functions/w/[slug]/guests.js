import { extra } from '../../../site-builder/extras.mjs';
import { SAMPLE_LIST } from '../../../site-builder/guests.mjs';

// where the client keeps their guest list; the list itself loads after the page opens, because Google takes a moment
export const onRequestGet = ctx => extra(ctx, { kind: 'guests', locked: 'couple', scripts: ['guests.js'], data: (ctx, c) => c.sample ? { list: SAMPLE_LIST } : {} });
