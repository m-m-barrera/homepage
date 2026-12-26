import { designs, styles } from '../../../site-builder/bundle.js';
import { drivePhoto } from '../../../site-builder/drive.js';
import { extra, readJson, NO_GIFTS, sampleGifts } from '../../../site-builder/extras.mjs';

// some designs and RSVP styles have no space for a photo, so the page says where theirs will show
const framed = look => !!look && JSON.stringify(look).includes('data-photo');
const photoOn = d => ({ opening: d.opening !== false && framed(designs[d.design]), chat: !styles[d.rsvp], reply: framed(styles[d.rsvp]) });

// the couple's private page: their photo, prints, videos, gift details and their guests' photos
export const onRequestGet = ctx => extra(ctx, {
  kind: 'couple', locked: 'couple', scripts: ['couple.js'],
  data: async (ctx, c) => ({
    photoOn: photoOn(c.config),
    ready: !!ctx.env.PHOTOS || !!c.sample,
    gifts: c.sample ? sampleGifts(c) : await readJson(ctx.env.PHOTOS, `couple/${c.slug}/gifts.json`, NO_GIFTS),
    cover: c.sample ? '' : (await ctx.env.PHOTOS?.head(`couple/${c.slug}/cover`)) || await drivePhoto(c.config.photo, ctx.waitUntil.bind(ctx)) ? `/w/${c.slug}/photo` : ''
  })
});
