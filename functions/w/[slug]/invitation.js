import { extra } from '../../../site-builder/extras.mjs';
import { answersOf } from '../../../site-builder/page.mjs';
import { samplePhoto } from '../../../site-builder/sample-answers.js';

// where the client fills in the full invitation, with the invitation itself beside it
export const onRequestGet = ctx => extra(ctx, {
  need: 'invite', kind: 'invitation', locked: 'couple', scripts: ['invitation.js'],
  data: async (ctx, c) => {
    const answers = await answersOf(ctx.env, c);
    return { answers, opening: c.config.opening !== false, pictures: c.sample ? Object.fromEntries((answers.photos || []).map(p => [p.id, samplePhoto(p.id)])) : {} };
  }
});
