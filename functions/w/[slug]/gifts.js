import { extra, readJson, NO_GIFTS, sampleGifts } from '../../../site-builder/extras.mjs';

// the gift registry; the couple fills it in on their own page
export const onRequestGet = ctx => extra(ctx, {
  need: 'gifts', kind: 'gifts', scripts: ['gifts.js'],
  data: async ({ env }, c) => ({ gifts: c.sample ? sampleGifts(c) : await readJson(env.PHOTOS, `couple/${c.slug}/gifts.json`, NO_GIFTS) })
});
