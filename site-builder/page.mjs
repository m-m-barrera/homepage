// Makes a client's invitation: their order, what they filled in on their private page, and their design.
import { ENGINE } from './couple.js';
import { render } from './render.mjs';
import { drivePhoto } from './drive.js';
import { recolour } from './motif.mjs';
import { wording, people } from './events.mjs';
import { readJson, kitVersion, invited, isSimple, giftsOpen, credited } from './extras.mjs';
import { toInvite, clean } from '../kit/invite-fields.js';
import { sampleAnswers, samplePhoto } from './sample-answers.js';
import { designs, styles, chatCss, chatJs, formCss, formJs, inviteCss } from './bundle.js';

export const answersKey = slug => `couple/${slug}/invite.json`;
export const kindOf = c => wording(c.config).type;
export const answersOf = async (env, c) => c.sample ? sampleAnswers(kindOf(c), c.config.design) : readJson(env.PHOTOS, answersKey(c.slug), {});

// typed: answers that aren't saved yet, for the preview beside the form
export async function invitationPage(ctx, c, typed) {
  const { request, env } = ctx, { origin } = new URL(request.url), d = c.config, slug = c.slug, live = c.status === 'live' && !c.sample, w = wording(d);
  const [own, saved, kit, gifts] = await Promise.all([env.PHOTOS?.head(`couple/${slug}/cover`).catch(() => null), typed || answersOf(env, c).catch(() => ({})), kitVersion(env, origin), giftsOpen(env, c)]);
  // ?mine on the sample keeps a place for the photo they're trying, which never leaves their device (kit/couple.js)
  const photo = c.sample ? c.mine ? '/w/sample/photo' : '' : own ? `/w/${slug}/photo?v=${own.etag.slice(0, 8)}` : await drivePhoto(d.photo, ctx.waitUntil.bind(ctx)) ? `/w/${slug}/photo` : '';
  const at = /^(\d{1,3}),(\d{1,3}),/.exec(own?.customMetadata?.at || '');
  const full = invited(d), design = recolour(designs[d.design], d.motif), S = styles[d.rsvp];
  // with an invitation, an RSVP style takes on the design's colours, unless it was made for that design
  const tint = d.motif || (full && S && S.pair !== d.design ? designs[d.design].motif.join(' ') : '');
  return render({
    config: {
      ...d, photo, photoAt: at ? `${at[1]}% ${at[2]}%` : '', site: slug, apiUrl: ENGINE, demo: !live, isPreview: !live && !c.sample, peek: !!typed, art: `/k/${kit}/art.js`,
      invite: full && toInvite(clean(saved, w.type, isSimple(d)), { type: w.type, event: w.label, two: !!people(d)[1], short: people(d), src: id => c.sample ? samplePhoto(id) : `/w/${slug}/i/v/${id}` }),
      atVenue: !!d.place && (d.details || []).some(x => x.startsWith('Ceremony: ' + d.place)), // "at San Agustin Church" but "in Tagaytay"
      preview: origin + (photo || `/thumbs/${d.opening === false ? 'rsvp-' + d.rsvp : d.design}.jpg`),
      credit: credited(c),
      giftsUrl: gifts ? `/w/${slug}/gifts` : '',
      demoGuests: [{ id: 'P1', name: 'Juan Dela Cruz', party: 'the Dela Cruz family', seats: 3 }, { id: 'P2', name: 'Andrea Reyes', party: 'you', seats: 1 }]
    },
    design, style: S && recolour(S, tint), chatCss, chatJs, formCss, formJs, inviteCss
  });
}
