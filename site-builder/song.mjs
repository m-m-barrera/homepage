// The song on an invitation: turns the link a client pasted into a Spotify or YouTube player.
// Only the ID is taken from the link, so nothing else they typed reaches the page. null = no song, and the page looks as if none was asked for.
// Google keeps a copy of these three patterns (songOk_ in google/Engine.gs), and the order form checks for them too.
const SPOTIFY = /open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?(track|album|playlist)\/([A-Za-z\d]{22})(?![A-Za-z\d])/i;
const VIDEO = /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^\s#]*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})(?![\w-])/i;
const PLAYLIST = /youtube\.com\/playlist\?(?:[^\s#]*&)?list=([\w-]{13,64})(?![\w-])/i;

export function song(link) {
  const s = String(link || '').slice(0, 500);
  let m = SPOTIFY.exec(s);
  if (m) {
    const at = `${m[1].toLowerCase()}/${m[2]}`;
    return { from: 'Spotify', src: `https://open.spotify.com/embed/${at}`, link: `https://open.spotify.com/${at}`, height: /^track/.test(at) ? 80 : 152 };
  }
  // YouTube asks for a player of at least 200 x 200, never covered
  const tube = (src, link) => ({ from: 'YouTube', src: `https://www.youtube-nocookie.com/embed/${src}autoplay=1&playsinline=1&rel=0`, link: 'https://www.youtube.com/' + link, height: 206 });
  if ((m = VIDEO.exec(s))) return tube(m[1] + '?', 'watch?v=' + m[1]);
  if ((m = PLAYLIST.exec(s))) return tube(`videoseries?list=${m[1]}&`, 'playlist?list=' + m[1]);
  return null;
}
