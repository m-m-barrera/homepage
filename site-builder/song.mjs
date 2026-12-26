// The song on an invitation: turns the Spotify link a client pasted into the address the music button opens.
// Only the ID is taken from the link, so nothing else they typed reaches the page. '' = no song, and the page looks as if none was asked for.
// It's a link and not Spotify's player on purpose: its terms rule out commercial use of the player's play button, and we sell these sites.
// Google keeps a copy of these two patterns (songOk_ in google/Engine.gs), and the order form checks for them too.
const SONG = /open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?(track|album|playlist)\/([A-Za-z\d]{22})(?![A-Za-z\d])/i;
const SHORT = /spotify\.link\/([A-Za-z\d]{6,24})(?![A-Za-z\d])/i;   // some phones copy this kind

export function song(link) {
  const s = String(link || '').slice(0, 500);
  let m = SONG.exec(s);
  if (m) return `https://open.spotify.com/${m[1].toLowerCase()}/${m[2]}`;
  return (m = SHORT.exec(s)) ? 'https://spotify.link/' + m[1] : '';
}
