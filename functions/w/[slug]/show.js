import { extra, page } from '../../../site-builder/extras.mjs';

// One service on its own, for the homepage: /w/sample/show?what=save&design=peony&event=debut. Only the sample has it.
// what: save, cards, ninong or thanks (with &style=letter). The other services have their own pages.
export const onRequestGet = ctx => ctx.params.slug.toLowerCase() === 'sample' ? extra(ctx, { kind: 'show', scripts: ['show.js'] }) : page('Not found', 404);
