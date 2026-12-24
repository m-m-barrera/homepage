import { extra, readJson, NO_GIFTS, sampleGifts } from '../../../site-builder/extras.mjs';

// the couple's private page: prints, videos, gift details and their guests' photos
export const onRequestGet = ctx => extra(ctx, {
  kind: 'couple', locked: 'couple', scripts: ['couple.js'],
  data: async ({ env }, c) => ({
    ready: !!env.PHOTOS || !!c.sample,
    gifts: c.sample ? sampleGifts(c) : await readJson(env.PHOTOS, `couple/${c.slug}/gifts.json`, NO_GIFTS),
    cover: c.sample ? '' : (await env.PHOTOS?.head(`couple/${c.slug}/cover`)) || c.config.photo ? `/w/${c.slug}/photo` : ''
  })
});
