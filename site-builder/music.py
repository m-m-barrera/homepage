# Our own tunes for the invitations: writes every kit/song-*.aac except song-piano (the piano from the videos).
# The tunes are written here, note by note. The instruments are the FluidR3 sound set (MIT licence, free for commercial use).
# Needs: pip install mido, and the programs fluidsynth, ffmpeg and the fluid-soundfont-gm package.
#   python3 site-builder/music.py            all of them
#   python3 site-builder/music.py lofi harana   only these
import random, subprocess, sys, tempfile
from pathlib import Path
import mido

KIT = Path(__file__).resolve().parent.parent / 'kit'
FONT = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
STEEL, NYLON, BASS, BELLS, STRINGS, MARIMBA = 25, 24, 32, 9, 48, 12
PIANO, RHODES, BOX, FINGER_BASS, CELLO, PIZZICATO, HARP, SLOW_STRINGS, BRASS = 0, 4, 10, 33, 42, 45, 46, 49, 61
KINDS = {'': (0, 4, 7), 'm': (0, 3, 7), '7': (0, 4, 7, 10), 'm7': (0, 3, 7, 10), 'M7': (0, 4, 7, 11), 'm9': (0, 3, 7, 10, 14), 'M9': (0, 4, 7, 11, 14), 'sus': (0, 5, 7), '6': (0, 4, 7, 9), 'm6': (0, 3, 7, 9)}

DRUMS = dict(kick=36, rim=37, snare=38, clap=39, hat=42, open=46, crash=49, ride=51, tamb=54, shaker=70, wood=76, conga=63, low=64, brush=40, tri=81)
VIOLIN, FLUTE, OBOE, SAX, TRUMPET, TUBA, CLARINET, TIMPANI = 40, 73, 68, 66, 56, 58, 71, 47
VIBES, XYLO, TUBULAR, HARPSI, ORGAN, CHOIR, BANJO, WHISTLE, STEELPAN, WARM, SYNTH_BASS, LEAD, POLY, MUTED, JAZZ = 11, 13, 14, 6, 19, 52, 105, 78, 114, 89, 38, 81, 90, 28, 26


def n(name):   # 'F#4' → 66, 'Bb4' → 70
    return NOTE[name[0]] + ('#' in name) - ('b' in name) + 12 * (int(name[-1]) + 1)


def parse(name):   # 'Bbm7' → 10, 'm7'
    size = 2 if name[1:2] in ('#', 'b') else 1
    return NOTE[name[0]] + {'#': 1, 'b': -1}.get(name[1:2], 0), name[size:]


def chord(name, low):   # 'F#m7', 'C3' → its notes from C3 up, within an octave
    root, kind, low = *parse(name), n(low)
    return sorted(low + (root + k - low) % 12 for k in KINDS[kind])


def bass(name, low):
    return n(low) + (parse(name)[0] - n(low)) % 12


class Tune:
    def __init__(self, bpm, seed):
        self.bpm, self.events, self.r = bpm, [], random.Random(seed)

    def voice(self, ch, program, volume, pan, reverb):
        for m in (mido.Message('program_change', channel=ch, program=program), *(mido.Message('control_change', channel=ch, control=c, value=v) for c, v in ((7, volume), (10, pan), (91, reverb)))):
            self.events.append((0, m))

    def play(self, ch, beat, length, note, loud):   # a little uneven in time and touch, like a person playing
        at = max(0, beat + self.r.gauss(0, .008))
        self.events.append((at, mido.Message('note_on', channel=ch, note=note, velocity=max(1, min(127, round(loud + self.r.gauss(0, 3)))))))
        self.events.append((at + length, mido.Message('note_off', channel=ch, note=note)))

    def melody(self, ch, start, text, loud, up=0):   # 'F#5:1.5 -:.5' = a note for 1.5 beats, then a rest
        beat = start
        for word in text.split():
            note, length = word.split(':')
            if note != '-':
                self.play(ch, beat, float(length) * .97, n(note) + up, loud)
            beat += float(length)

    def comp(self, ch, bars, beats, pattern, low, loud, hold=1.2, first=0, last=None, root=False):
        # Goes through the chords with a pattern of chord notes, spread evenly over each bar: '0 2 1,3 * -' = note 0, note 2, notes 1 and 3, all, rest.
        # root: counts from the chord's own first note (for basses) instead of from the lowest note above `low`.
        steps = pattern.split()
        for i in range(first, len(bars) - 1 if last is None else last):
            c = [bass(bars[i], low) + k for k in KINDS[parse(bars[i])[1]][:3 if root else 5]] if root else chord(bars[i], low)
            for k, step in enumerate(steps):
                if step != '-':
                    for j, x in enumerate(range(len(c)) if step == '*' else map(int, step.split(','))):
                        self.play(ch, i * beats + k * beats / len(steps) + j * .012, hold, c[x % len(c)] + 12 * (x // len(c)), loud + (8 if k == 0 else 0))

    def drums(self, first, last, beats, **rows):   # kick='X...x...' spread evenly over each bar: X loud, x soft
        for i in range(first, last):
            for drum, row in rows.items():
                for k, x in enumerate(row):
                    if x != '.':
                        self.play(9, i * beats + k * beats / len(row), .2, DRUMS[drum], 84 if x == 'X' else 56)

    def close(self, beat, length, *parts, spread=.08):   # the last chord: (channel, 'C4 E4 G4', loudness)
        for ch, notes, loud in parts:
            for k, x in enumerate(notes.split()):
                self.play(ch, beat + k * spread, length, n(x), loud)

    def save(self, name, seconds, eq):   # at most this long; it repeats, so only a short breath is left at the end
        if sys.argv[1:] and name not in sys.argv[1:]:
            return
        track, last = mido.MidiTrack([mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(self.bpm))]), 0
        for beat, m in sorted(self.events, key=lambda e: (e[0], e[1].type == 'note_on')):
            tick = round(beat * 480)
            track.append(m.copy(time=tick - last)); last = tick
        with tempfile.TemporaryDirectory() as t:
            mido.MidiFile(ticks_per_beat=480, tracks=[track]).save(f'{t}/a.mid')
            subprocess.run(['fluidsynth', '-ni', '-g', '.6', '-r', '44100', '-F', f'{t}/a.wav', FONT, f'{t}/a.mid'], check=True, stdout=subprocess.DEVNULL)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{t}/a.wav', '-af',
                            f'{eq},loudnorm=I=-16:TP=-1.5:LRA=9,apad,atrim=0:{seconds},afade=t=out:st={seconds - 2.5}:d=2.5,'
                            'areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,aresample=44100,alimiter=limit=0.8:level=false,apad=pad_dur=0.6',
                            '-ar', '44100', '-c:a', 'aac', '-b:a', '96k', str(KIT / f'song-{name}.aac')], check=True)


# ---------- soft acoustic: two guitars, a warm string pad in the middle ----------
t = Tune(76, 7)
t.voice(0, STEEL, 96, 50, 55); t.voice(1, NYLON, 112, 78, 70); t.voice(2, STRINGS, 44, 64, 80)
CH = {   # bass, then the strings the fingers pick
    'D': 'D3 A3 D4 F#4', 'F#m': 'F#2 A3 C#4 F#4', 'G': 'G2 G3 B3 D4', 'A': 'A2 A3 C#4 E4', 'Bm': 'B2 F#3 B3 D4',
    'D/F#': 'F#2 A3 D4 F#4', 'Em7': 'E2 G3 B3 D4', 'Asus': 'A2 A3 D4 E4', 'Gadd9': 'G2 A3 B3 D4'}
bars = 'D D F#m G A Bm Gadd9 D/F# Asus G A F#m Bm G D/F# Em7 Asus D'.split()
for i, name in enumerate(bars):
    c = [n(x) for x in CH[name].split()]
    if i == len(bars) - 1:
        for k, x in enumerate([c[0], c[0] + 7, *c[2:], c[2] + 12]):
            t.play(0, i * 4 + k * .09, 7, x, 62)
        break
    if name == 'Asus':
        c[2] = n('D4')
    for step, (s, loud) in enumerate(((0, 72), (2, 50), (3, 56), (1, 46), (0, 58), (3, 54), (2, 50), (1, 44))):
        if name == 'Asus' and step == 4:
            c[2] = n('C#4')   # the held note settles
        t.play(0, i * 4 + step / 2, 2.2 if s == 0 else 1.6, c[s] + (12 if s == 0 and step == 4 else 0), loud)
    if 9 <= i <= 16:
        for x in (c[1], c[3]) if name == 'Asus' else c[1:]:
            t.play(2, i * 4, 3.95, x + (12 if x < 57 else 0), 50)
t.melody(1, 4, 'F#5:1.5 E5:.5 D5:1 A4:1  C#5:1.5 D5:.5 C#5:1 A4:1  B4:1.5 D5:.5 G5:1 F#5:1  E5:3 -:1 '
               'D5:1.5 E5:.5 F#5:1 D5:1  B4:1 D5:1 E5:1 D5:1  F#5:1.5 E5:.5 D5:2  E5:3 F#5:.5 G5:.5', 74)
t.melody(1, 36, 'B5:1.5 A5:.5 G5:1 D5:1  A5:1.5 G5:.5 E5:2  F#5:1.5 G5:.5 A5:1 C#5:1  D5:3 F#5:.5 G5:.5 '
                'B5:1.5 A5:.5 G5:1 B5:1  A5:1.5 F#5:.5 D5:2  G5:1 F#5:1 E5:1 D5:1  E5:2 D5:1 C#5:1  D5:5', 82)
t.save('acoustic', 60, 'highpass=f=60,treble=g=-2:f=6000')

# ---------- upbeat: bright strumming, bells, hand claps ----------
t = Tune(116, 11)
t.voice(0, NYLON, 88, 44, 40); t.voice(1, BELLS, 78, 80, 60); t.voice(2, BASS, 100, 64, 15); t.voice(3, MARIMBA, 92, 84, 45); t.voice(9, 0, 84, 64, 40)
CH = {   # strummed high, like a ukulele
    'G': ('G2', 'G4 B4 D5 G5'), 'D': ('D2', 'F#4 A4 D5 F#5'), 'Em': ('E2', 'G4 B4 E5 G5'), 'C': ('C2', 'G4 C5 E5 G5'),
    'Am': ('A2', 'A4 C5 E5 A5'), 'Bm': ('B2', 'F#4 B4 D5 F#5')}
bars = ('G C G D  G Em C D G Em C D  C G Am Em C G Am D  G Em C D G Em C D  G').split()
KICK, CLAP, SHAKER, TAMB = 36, 39, 70, 54
for i, name in enumerate(bars):
    low, high = CH[name]; low = n(low) + 12 * (n(low) < 38); high = [n(x) for x in high.split()]
    b = i * 4
    if i == len(bars) - 1:
        for k, x in enumerate(high):
            t.play(0, b + k * .05, 3.5, x, 84)
        t.play(2, b, 3, low, 88); t.play(1, b, 3, n('G5'), 78); t.play(9, b, .5, KICK, 80); t.play(9, b, .5, CLAP, 70)
        break
    for at, down, loud in ((0, 1, 84), (1, 1, 66), (1.5, 0, 58), (2.5, 0, 72), (3, 1, 68), (3.5, 0, 56)):
        for k, x in enumerate(high if down else high[::-1][:3]):
            t.play(0, b + at + k * .022, .42, x, loud - 3 * k)
    if i >= 4:
        for at, up, l in ((0, 0, .9), (1.5, 0, .4), (2, 7, .9), (3, 0, .8)):
            t.play(2, b + at, l, low + up, 86)
        t.play(9, b, .3, KICK, 80); t.play(9, b + 2, .3, KICK, 72)
    if i >= 2:
        for k in range(8):
            t.play(9, b + k / 2, .2, SHAKER, 52 if k % 2 else 38)
    if i >= 4 and not 12 <= i < 16:
        for at in (1, 3):
            t.play(9, b + at, .3, CLAP, 74)
            if i >= 20: t.play(9, b + at, .3, TAMB, 46)
A = ('D5:.5 G5:.5 B5:1 A5:.5 G5:.5 A5:1  B5:1.5 G5:.5 E5:1 -:1  E5:.5 G5:.5 C6:1 B5:.5 A5:.5 G5:1  A5:2 -:1 D5:.5 E5:.5 '
     'D5:.5 G5:.5 B5:1 A5:.5 G5:.5 A5:1  B5:1.5 D6:.5 B5:1 -:1  C6:.5 B5:.5 A5:1 G5:.5 E5:.5 G5:1  %s')
B = ('E5:1 G5:.5 E5:.5 C5:1 E5:1  D5:1 G5:.5 D5:.5 B4:2  C5:1 E5:.5 C5:.5 A4:1 C5:1  B4:1 E5:.5 G5:.5 E5:2 '
     'E5:1 G5:.5 E5:.5 C5:1 E5:1  D5:1 G5:.5 A5:.5 B5:2  A5:1 C6:.5 A5:.5 E5:1 A5:1  F#5:1 A5:1 D6:2')
t.melody(1, 16, A % 'A5:1 F#5:1 D5:2', 74)
t.melody(3, 48, B, 84)
t.melody(1, 80, A % 'A5:1 B5:.5 A5:.5 F#5:2', 78); t.melody(3, 80, A % 'A5:1 B5:.5 A5:.5 F#5:2', 58, -12)
t.save('upbeat', 62, 'highpass=f=50,treble=g=-2:f=7000')

# ---------- harana: a serenade in waltz time that turns from minor to major halfway, as a kundiman does ----------
t = Tune(96, 21)
t.voice(0, NYLON, 92, 48, 55); t.voice(1, NYLON, 116, 76, 70)
bars = 'Am Am  Am Am Dm Dm E7 E7 Am Am  Dm Am E7 Am  A A E7 E7 E7 E7 A A  D D A F#m Bm7 E7 A A'.split()
for i, name in enumerate(bars):
    low, high = bass(name, 'E2'), chord(name, 'G3')[-3:]
    if i == len(bars) - 1:
        for k, x in enumerate([low, *high, low + 24]):
            t.play(0, i * 3 + k * .1, 6, x, 58)
        break
    t.play(0, i * 3, 2.6, low + (7 if i % 2 and bars[i - 1] == name and low < 45 else 0), 74)
    for at, loud in ((1, 50), (2, 46)):
        for k, x in enumerate(high):
            t.play(0, i * 3 + at + k * .025, .9, x, loud)
MINOR = ('E5:1.5 D5:.5 C5:1  B4:1 C5:1 A4:1  D5:1.5 E5:.5 F5:1  A5:2 F5:1  E5:1.5 D5:.5 B4:1  G#4:2 B4:1  C5:1.5 B4:.5 A4:1  A4:2 -:1 '
         'F5:1.5 E5:.5 D5:1  E5:1.5 C5:.5 A4:1  B4:1 D5:1 G#4:1  A4:3')
MAJOR = ('C#5:1.5 E5:.5 A5:1  G#5:1 A5:1 E5:1  D5:1.5 E5:.5 G#5:1  B5:2 G#5:1  D5:1.5 E5:.5 B5:1  A5:1 G#5:1 E5:1  C#6:1.5 B5:.5 A5:1  E5:3 '
         'F#5:1.5 A5:.5 D6:1  C#6:1 B5:1 A5:1  E5:1.5 A5:.5 C#6:1  A5:2 F#5:1  B5:1.5 A5:.5 F#5:1  G#5:1 E5:1 D5:1  C#5:3  A4:3')
t.melody(1, 6, MINOR, 78); t.melody(1, 42, MAJOR, 84)
t.save('harana', 62, 'highpass=f=60,treble=g=-1:f=6000')

# ---------- music box: a small lullaby waltz ----------
t = Tune(90, 5)
t.voice(0, BOX, 78, 48, 70); t.voice(1, BOX, 116, 72, 80); t.voice(2, SLOW_STRINGS, 34, 64, 90)
bars = 'C C  C Am F G C Am Dm7 G  C Am F G Em Am G C  F G Em Am F C G C C'.split()
for i, name in enumerate(bars):
    c = chord(name, 'C4')
    if i == len(bars) - 1:
        for k, x in enumerate([*c, *[x + 12 for x in c]]):
            t.play(1, i * 3 + k * .16, 4, x + 12, 66)
        break
    for step, k in enumerate((0, 1, 2, 1, 2, 1)):
        t.play(0, i * 3 + step / 2, 1.2, c[k], 62 if step == 0 else 46)
    if i >= 10:
        for x in chord(name, 'G3')[:3]:
            t.play(2, i * 3, 2.95, x, 50)
t.melody(1, 6, 'E6:2 G6:1  A5:2 C6:1  F6:1 E6:1 C6:1  D6:3  E6:2 G6:1  C6:2 A5:1  D6:1 F6:1 A5:1  B5:3 '
               'E6:2 G6:1  A6:1 G6:1 E6:1  F6:1 A6:1 C6:1  D6:3  G6:2 E6:1  C6:1 E6:1 A5:1  B5:1 C6:1 D6:1  C6:3 '
               'A6:2 F6:1  G6:1 D6:1 B5:1  G6:2 E6:1  C6:2 E6:1  F6:1 A6:1 C6:1  E6:2 G5:1  D6:1 B5:1 D6:1  C6:3', 74)
t.save('music-box', 62, 'highpass=f=120,treble=g=-3:f=5000')

# ---------- soft strings: slow strings, harp and a cello tune ----------
t = Tune(68, 9)
t.voice(0, SLOW_STRINGS, 82, 64, 85); t.voice(1, CELLO, 104, 52, 80); t.voice(2, HARP, 88, 86, 75); t.voice(3, SLOW_STRINGS, 74, 80, 85)
bars = 'G D Em C G D C D  Em Bm C G C G Am7 D  G'.split()
for i, name in enumerate(bars):
    last = i == len(bars) - 1
    t.play(0, i * 4, 6 if last else 4.05, bass(name, 'D2'), 60)
    for x in chord(name, 'F#3'):
        t.play(0, i * 4, 6 if last else 3.95, x, 54 if i < 8 else 62)
    c = chord(name, 'D4')[:3]
    for step, x in enumerate([*c, c[0] + 12, c[1] + 12, c[0] + 12, c[2], c[1]][:5 if last else 8]):
        t.play(2, i * 4 + step / 2, min(1.6, 4 - step / 2), x, 60 if step == 0 else 48)
t.melody(1, 0, '-:4 F#4:2 D4:1 E4:1  G4:3 F#4:1  E4:2 G4:1 C4:1  B3:2 D4:1 G4:1  A4:3 F#4:1  G4:2 E4:1 G4:1  A4:3 -:1', 78)
t.melody(3, 32, 'B5:2 G5:1 E5:1  F#5:2 D5:2  E5:1 G5:1 C6:2  B5:3 A5:1  G5:2 E5:1 G5:1  B5:2 G5:1 D5:1  E5:1 G5:1 A5:1 C6:1  B5:1 A5:1 F#5:2  G5:6', 78)
t.save('strings', 63, 'highpass=f=45,treble=g=-2:f=5000')

# ---------- dreamy lo-fi: a warm electric piano, slow drums, everything a little muffled ----------
t = Tune(76, 13)
t.voice(0, RHODES, 100, 58, 50); t.voice(1, RHODES, 96, 82, 75); t.voice(2, FINGER_BASS, 96, 64, 10); t.voice(9, 0, 74, 64, 35)
bars = 'FM7 Em7 Dm9 CM7  FM7 Em7 Dm9 CM7 FM7 Em7 Am7 Am7  FM7 Em7 Dm9 CM7 Dm9 CM7'.split()
SWING, HAT, RIM = .1, 42, 37
for i, name in enumerate(bars):
    b, c, last = i * 4, chord(name, 'E3'), i == len(bars) - 1
    for k, x in enumerate(c):
        t.play(0, b + k * .03, 6 if last else 2.3, x, 60)
        if not last: t.play(0, b + 2.5 + SWING + k * .02, 1.2, x, 48)
    low = bass(name, 'E2') - (12 if bass(name, 'E2') > n('A2') else 0)
    t.play(2, b, 5 if last else 1.8, low, 76)
    if last: break
    t.play(2, b + 2.5 + SWING, 1.2, low + 12 * (low < 34), 66)
    if i >= 2:
        for at in (0, 2.5 + SWING): t.play(9, b + at, .3, KICK, 74)
        for at in (1, 3): t.play(9, b + at, .3, RIM, 62)
        for k in range(8): t.play(9, b + k / 2 + SWING * (k % 2), .1, HAT, 44 if k % 2 == 0 else 30)
TOP = ('-:1 E5:.6 G5:.4 A5:1 C6:1  B5:1.6 G5:.4 E5:2  -:1 D5:.6 F5:.4 A5:1 F5:1  G5:1.6 E5:.4 B4:2 ')
t.melody(1, 16, TOP + '-:1 E5:.6 G5:.4 A5:1 C6:1  D6:1.6 B5:.4 G5:2  -:1 C6:.6 B5:.4 A5:1 G5:1  E5:3 -:1 ' + TOP + '-:1 F5:.6 E5:.4 D5:1 A4:1  B4:4', 72)
t.save('lofi', 61, 'highpass=f=40,lowpass=f=3400,vibrato=f=.6:d=.04')

# ---------- festive: a party groove for debuts, birthdays and company events ----------
t = Tune(122, 17)
t.voice(0, PIANO, 92, 54, 30); t.voice(1, BRASS, 88, 74, 40); t.voice(2, FINGER_BASS, 108, 64, 8); t.voice(3, BELLS, 70, 88, 50); t.voice(9, 0, 92, 64, 25)
bars = 'C F C G  C F Am G C F Am G  F G Em Am F G C C  C F Am G C F G G  C'.split()
OPEN, CONGA, LOW_CONGA = 46, 63, 64
for i, name in enumerate(bars):
    b, c, low = i * 4, chord(name, 'G3'), bass(name, 'E2')
    if i == len(bars) - 1:
        for ch, notes in ((0, [*c, *[x + 12 for x in c]]), (1, [x + 12 for x in c]), (2, [low])):
            for x in notes: t.play(ch, b, 1.2, x, 92)
        for d in (KICK, CLAP, 49): t.play(9, b, .5, d, 84)
        break
    for at, l in ((0, .4), (.5, .3), (1.5, .4), (2.5, .3), (3, .6)):
        for x in [*c, c[0] + 12]: t.play(0, b + at, l, x, 82 if at in (0, 1.5) else 68)
    for k in range(8): t.play(2, b + k / 2, .4, low + 12 * (k % 2) * (low < 46), 84 if k % 2 == 0 else 70)
    for k in range(4): t.play(9, b + k, .3, KICK, 88)
    for k in (0, 1.5, 2, 3.5): t.play(9, b + k, .2, LOW_CONGA if k in (1.5, 3.5) else CONGA, 56)
    if i >= 4:
        for k in (1, 3): t.play(9, b + k, .3, CLAP, 78)
        for k in range(4): t.play(9, b + k + .5, .2, OPEN, 50)
HOOK = ('G5:.5 G5:.5 E5:.5 G5:1 -:.5 C6:1  A5:.5 A5:.5 F5:.5 A5:1 -:1.5  E5:.5 E5:.5 C5:.5 E5:1 -:.5 A5:1  G5:1 D5:.5 G5:1 -:1.5 '
        'G5:.5 G5:.5 E5:.5 G5:1 -:.5 C6:1  A5:.5 C6:.5 A5:.5 F5:1 -:1.5  ')
t.melody(1, 16, HOOK + 'E5:.5 A5:.5 C6:.5 A5:1 -:.5 E5:1  D5:1 G5:.5 B5:1 -:1.5', 84)
t.melody(3, 48, 'A5:1.5 C6:.5 A5:1 F5:1  G5:1.5 B5:.5 D6:2  B5:1.5 G5:.5 E5:1 G5:1  A5:3 -:1  A5:1.5 C6:.5 F6:1 C6:1  D6:1.5 B5:.5 G5:2  C6:1.5 G5:.5 E5:1 G5:1  C6:3 -:1', 82)
t.melody(1, 80, HOOK + 'G5:.5 A5:.5 B5:.5 D6:1 -:1.5  B5:.5 B5:.5 B5:.5 D6:1 -:1.5', 88)
t.melody(3, 80, HOOK + 'G5:.5 A5:.5 B5:.5 D6:1 -:1.5  B5:.5 B5:.5 B5:.5 D6:1 -:1.5', 66, 12)
t.save('festive', 60, 'highpass=f=40')


# ================= the bigger choice: 24 more =================
def band(bpm, seed, *voices, kit=0):   # voices: (instrument, volume, pan, reverb), on channels 0, 1, 2...
    t = Tune(bpm, seed)
    for ch, v in enumerate(voices):
        t.voice(ch, *v)
    t.voice(9, kit, 88, 64, 30)
    return t


# ---------- first dance: a slow piano ballad with strings ----------
t = band(150, 31, (PIANO, 84, 54, 60), (PIANO, 108, 74, 60), (SLOW_STRINGS, 62, 64, 80))
A, B = 'Bb Gm Eb F Bb Gm Eb F', 'Gm Dm Eb Bb Eb Bb Cm F'
bars = f'Bb Bb {A} {B} Bb Gm Eb F Bb'.split()
t.comp(0, bars, 6, '0 1 2 3 2 1', 'F3', 48, 1.6); t.comp(0, bars, 6, '0 - -', 'F2', 60, 5.5, root=True); t.comp(2, bars, 6, '*', 'F3', 52, 5.9, 10)
T = 'D5:3 F5:3  D5:2 C5:1 Bb4:3  G4:2 Bb4:1 Eb5:3  D5:2 C5:4  '
t.melody(1, 12, T + 'D5:3 F5:2 G5:1  F5:2 D5:1 Bb4:3  Eb5:2 D5:1 C5:2 Bb4:1  C5:6', 74)
t.melody(1, 60, 'Bb5:3 A5:2 G5:1  F5:2 D5:1 A4:3  G5:3 F5:2 Eb5:1  D5:6  Eb5:2 F5:1 G5:3  F5:2 D5:1 Bb4:3  Eb5:2 D5:1 C5:3  A4:3 C5:3  '
               'D5:3 F5:3  D5:2 C5:1 Bb4:3  Eb5:2 D5:1 C5:3  C5:3 A4:3', 84)
t.close(132, 9, (0, 'Bb2 F3 D4', 60), (1, 'Bb4 D5 Bb5', 66), (2, 'Bb3 D4 F4', 48))
t.save('first-dance', 60, 'highpass=f=45')

# ---------- golden hour: quick steel-string picking under a slow cello ----------
t = band(120, 32, (STEEL, 96, 46, 50), (CELLO, 112, 70, 75), (FLUTE, 78, 84, 80), (STRINGS, 44, 64, 80))
A, B = 'A E F#m D A E D A', 'F#m D A E F#m D D E'
bars = f'A A {A} {B} {A} A'.split()
t.comp(0, bars, 4, '0 2 1 3 2 4 1 3', 'E3', 56, 1.3); t.comp(0, bars, 4, '0 2', 'E2', 70, 1.9, root=True); t.comp(3, bars, 4, '*', 'E3', 46, 3.9, 10)
T = 'C#4:4  B3:3 C#4:1  A3:4  F#3:2 A3:2  C#4:3 E4:1  B3:4  A3:2 B3:1 D4:1  C#4:4  '
t.melody(1, 8, T + 'C#4:2 F#4:2  E4:1 D4:3  E4:2 C#4:2  B3:4  A3:2 C#4:2  F#4:3 E4:1  D4:2 F#4:2  E4:2 B3:2  ' + T, 84)
t.melody(2, 72, T, 70, 24)
t.close(104, 7, (0, 'A2 E3 A3 C#4 E4 A4', 62), (1, 'A3', 70), (3, 'A3 C#4 E4', 42))
t.save('golden-hour', 58, 'highpass=f=50')

# ---------- candlelight: a slow jazz trio with vibraphone ----------
t = band(66, 33, (PIANO, 78, 50, 45), (VIBES, 112, 78, 60), (BASS, 104, 60, 15), kit=40)
bars = 'FM7 Dm7 Gm7 C7 FM7 Dm7 Gm7 C7 BbM7 Bbm6 Am7 D7 Gm7 C7 F6'.split()
t.comp(0, bars, 4, '* - - - - * - - - - - -', 'C4', 50, 1.5); t.comp(2, bars, 4, '0 1 2 1', 'E2', 74, .95, root=True)
t.drums(0, 14, 4, ride='x..x.xx..x.x', brush='...x.....x..')
t.melody(1, 0, 'C5:1.67 A4:.33 C5:1 E5:1  D5:1.67 C5:.33 A4:2  Bb4:1 D5:1 F5:1.67 D5:.33  E5:3 -:1  F5:1.67 E5:.33 C5:1 A4:1  D5:1 F5:1 A5:2  '
               'G5:1.67 F5:.33 D5:1 Bb4:1  C5:3 -:1  D5:1 F5:1 A5:2  G5:1.67 F5:.33 Db5:2  E5:1.67 C5:.33 A4:2  F#5:1.67 E5:.33 D5:2  Bb4:1 D5:1 F5:2  E5:1.67 D5:.33 C5:1 Bb4:1', 74)
t.close(56, 5, (0, 'F3 A3 D4 G4', 54), (1, 'A4 C5', 66), (2, 'F2', 72))
t.save('candlelight', 59, 'highpass=f=40')

# ---------- bossa sunset: nylon guitar, flute and a light bossa beat ----------
t = band(130, 34, (NYLON, 104, 50, 35), (FLUTE, 98, 76, 55), (BASS, 100, 64, 10))
A, B = 'Dm9 Dm9 G7 G7 CM7 CM7 A7 A7', 'FM7 Fm6 Em7 A7 Dm9 G7 CM7 CM7'
bars = f'CM7 CM7 {A} {A} {B} Dm9 G7 CM7'.split()
t.comp(0, bars, 4, '* - - * - - * -', 'E3', 62, .7); t.comp(2, bars, 4, '0 - - 2 2 - - 0', 'E2', 76, .6, root=True)
t.drums(1, 28, 4, shaker='xxxxxxxxxxxxxxxx', rim='x..x..x...x..x..', kick='x..xx..x')
T = 'F5:1.5 E5:.5 D5:1 A4:1  C5:2.5 -:1.5  B4:1.5 C5:.5 D5:1 F5:1  E5:3 -:1  '
t.melody(1, 8, T + 'G5:1.5 E5:.5 B4:1 D5:1  C5:3 -:1  C#5:1.5 E5:.5 G5:1 E5:1  A5:2 G5:1 E5:1  ' + T + 'E5:1.5 G5:.5 B5:1 A5:1  G5:3 -:1  E5:1.5 G5:.5 A5:1 E5:1  A5:4  '
               'A5:1.5 G5:.5 E5:1 C5:1  D5:2 G#5:2  G5:1.5 F#5:.5 E5:1 D5:1  C#5:3 -:1  F5:1.5 E5:.5 D5:1 C5:1  B4:2 D5:2  E5:4  -:4  F5:1.5 E5:.5 D5:1 A4:1  B4:2 D5:2', 78)
t.close(112, 6, (0, 'C3 G3 B3 E4', 62), (1, 'E5', 70), (2, 'C2', 72))
t.save('bossa-sunset', 58, 'highpass=f=45')

# ---------- island breeze: steel pan over an easy reggae beat ----------
t = band(96, 35, (NYLON, 96, 44, 30), (STEELPAN, 104, 78, 50), (FINGER_BASS, 112, 64, 8), (16, 52, 90, 40))
A = 'D Bm G A D Bm G A'
bars = f'D A {A} G D G A {A} D'.split()
t.comp(0, bars, 4, '- * - * - * - *', 'F#4', 66, .22); t.comp(3, bars, 4, '- - * - - - * -', 'D4', 50, .3); t.comp(2, bars, 4, '0 - 0 1 2 - 1 -', 'E2', 82, .45, root=True)
t.drums(1, 22, 4, kick='..X...X.', rim='..x...x.', hat='x.xxx.xx', shaker='xxxxxxxx')
T = ('F#5:1 A5:.5 F#5:1 E5:.5 D5:1  D5:1 F#5:.5 D5:1.5 -:1  B4:1 D5:.5 G5:1 F#5:.5 D5:1  E5:3 -:1  '
     'F#5:1 A5:.5 B5:1 A5:.5 F#5:1  D5:1 F#5:.5 B5:1.5 -:1  G5:1 F#5:.5 E5:1 D5:.5 B4:1  A4:1 C#5:1 E5:2  ')
t.melody(1, 8, T + 'G5:1.5 B5:.5 D6:2  A5:1.5 F#5:.5 D5:2  G5:1 B5:1 A5:1 G5:1  A5:3 -:1  ' + T, 80)
t.close(88, 4, (0, 'D4 F#4 A4 D5', 66), (1, 'D5 F#5', 76), (2, 'D2', 80))
t.save('island-breeze', 59, 'highpass=f=45')

# ---------- rondalla: plucked strings trembling on the long notes, as a rondalla plays ----------
t = band(132, 36, (NYLON, 92, 44, 35), (STEEL, 104, 80, 50), (BASS, 104, 60, 15), (NYLON, 80, 96, 50))
A, B = 'Em B7 Em Em Am Em B7 Em', 'G D7 G G C G D7 G'
bars = f'Em B7 {A} {B} {A} C G D7 G G'.split()
t.comp(0, bars, 4, '- * * * - * * *', 'G3', 56, .3); t.comp(2, bars, 4, '0 2', 'E2', 80, .9, root=True)
T = 'E5:1 G5:1 B5:2  A5:1 F#5:1 D#5:2  E5:1 F#5:1 G5:1 F#5:1  E5:4  C6:1 B5:1 A5:2  B5:1 G5:1 E5:2  F#5:1 A5:1 F#5:1 D#5:1  E5:4  '
E8 = 'E5:1 G5:1 C6:2  B5:1 G5:1 D5:2  F#5:1 A5:1 C6:1 A5:1  G5:4  '
beat = 8
for word in (T + 'D5:1 G5:1 B5:2  C6:1 A5:1 F#5:2  G5:1 A5:1 B5:1 D6:1  B5:4  ' + E8 + T + E8).split():
    note, length = word.split(':')
    for k in range(int(float(length) * 4)):
        t.play(1, beat + k / 4, .24, n(note), 82 if k == 0 else 58)
        if k % 2 == 0 and beat >= 72: t.play(3, beat + k / 4, .3, n(note) - 12, 62)
    beat += float(length)
t.close(120, 3, (0, 'G3 B3 D4 G4', 70), (1, 'G4 B4 D5 G5', 76), (2, 'G2', 84), spread=.04)
t.save('rondalla', 59, 'highpass=f=50,treble=g=-3:f=5500')

# ---------- open road: banjo, guitar, stomps and a whistled tune ----------
t = band(108, 37, (STEEL, 92, 50, 35), (WHISTLE, 84, 72, 60), (BANJO, 78, 92, 35), (BASS, 100, 62, 10), (VIOLIN, 66, 36, 60))
A, B = 'C G Am F C G Am F', 'F C G Am F C G G'
bars = f'C {A} {B} {A} C'.split()
t.comp(0, bars, 4, '* - * * - * * -', 'G3', 58, .5); t.comp(2, bars, 4, '0 2 1 3 0 2 1 3 0 2 1 3 0 2 1 3', 'G3', 54, .3, 9); t.comp(3, bars, 4, '0 0 2 0', 'E2', 78, .8, 1, root=True)
t.drums(1, 25, 4, kick='X...X...', tamb='..x...x.'); t.drums(9, 25, 4, clap='..X...X.')
T = 'E5:1.5 D5:.5 C5:1 G4:1  D5:1.5 B4:.5 G4:2  C5:1 E5:1 A5:1.5 G5:.5  F5:2 C5:2  E5:1.5 G5:.5 C6:1 G5:1  D5:1 G5:1 B5:2  A5:1.5 G5:.5 E5:1 C5:1  A4:1 C5:3  '
M = 'A5:2 C6:2  G5:3 E5:1  D5:1 G5:1 B5:1 D6:1  C6:3 -:1  A5:1.5 F5:.5 C5:2  E5:1 G5:1 C6:2  B5:1.5 A5:.5 G5:1 D5:1  G5:4  '
t.melody(1, 4, T + M + T, 80); t.melody(4, 36, M, 70, -12)
t.close(100, 4, (0, 'C3 G3 C4 E4 G4', 70), (1, 'C5', 74), (2, 'C4 E4 G4', 60), (3, 'C2', 80))
t.save('open-road', 59, 'highpass=f=50')

# ---------- harp garden: harp and flute ----------
t = band(92, 38, (HARP, 108, 50, 65), (FLUTE, 96, 76, 75), (PIZZICATO, 66, 90, 60))
A, B = 'F Dm Bb C F Am Bb C', 'Dm Am Bb F Gm Dm C C'
bars = f'F Bb {A} {B} {A} F Bb F'.split()
t.comp(0, bars, 3, '0 1 2 3 4 5', 'F3', 60, 1.8); t.comp(0, bars, 3, '0', 'F2', 66, 2.9, root=True); t.comp(2, bars, 3, '- 1 2', 'C4', 54, .3, 10, 26)
T = 'A5:2 C6:1  A5:1 G5:1 F5:1  D5:2 F5:1  G5:3  A5:2 C6:1  E6:1 C6:1 A5:1  D6:1 C6:1 Bb5:1  C6:3  '
t.melody(1, 6, T + 'F5:2 A5:1  E5:3  D5:1 F5:1 Bb5:1  A5:3  Bb5:2 G5:1  A5:1 F5:1 D5:1  G5:2 E5:1  C5:3  ' + T + 'A5:3  Bb5:1 F5:1 D5:1', 76)
t.close(84, 6, (0, 'F2 C3 F3 A3 C4 F4 A4 C5 F5', 58), (1, 'F5', 66), spread=.12)
t.save('harp-garden', 60, 'highpass=f=45')

# ---------- starlight: a slow pad, quiet vibraphone and a few piano notes ----------
t = band(60, 39, (WARM, 74, 64, 85), (PIANO, 104, 60, 90), (VIBES, 74, 90, 85))
bars = 'EM9 EM9 C#m7 AM7 B EM9 C#m7 AM7 B AM7 EM9 F#m7 B E'.split()
t.comp(0, bars, 4, '*', 'G#3', 50, 3.9); t.comp(0, bars, 4, '0', 'E2', 60, 3.9, root=True); t.comp(2, bars, 4, '- 0 2 3 - 1 3 2', 'E4', 44, 1.5)
t.melody(1, 4, 'G#5:3 F#5:1  E5:2 B4:2  C#5:3 E5:1  D#5:4  G#5:2 B5:2  E5:3 G#5:1  C#6:2 E5:2  F#5:4  C#6:2 A5:2  G#5:3 E5:1  F#5:2 A5:1 E5:1  F#5:2 D#5:2', 66)
t.close(52, 7, (0, 'E2 B3 E4 G#4', 48), (1, 'E4 B4 E5', 58), spread=.2)
t.save('starlight', 61, 'highpass=f=40,treble=g=-2:f=5000')

# ---------- neon nights: eighties synths ----------
t = band(110, 40, (POLY, 66, 64, 50), (LEAD, 62, 74, 65), (SYNTH_BASS, 96, 64, 5), (POLY, 54, 30, 50), kit=24)
A, B = 'Am F C G Am F C G', 'F G Am C F G Am Am'
bars = f'Am F {A} {B} {A} Am'.split()
t.comp(0, bars, 4, '*', 'E3', 58, 3.8); t.comp(3, bars, 4, '0 1 2 3 2 1 2 3 0 1 2 3 2 1 2 3', 'A4', 54, .2); t.comp(2, bars, 4, '0 0 0 0 0 0 0 0', 'E2', 84, .4, root=True)
t.drums(2, 26, 4, kick='X...X...', snare='..X...X.', hat='xxxxxxxx'); t.drums(10, 11, 4, crash='X...')
T = 'A5:1.5 E5:.5 C5:1 E5:1  A5:2 C6:2  G5:1.5 E5:.5 C5:1 E5:1  D5:4  C6:1.5 B5:.5 A5:1 E5:1  F5:1 A5:1 C6:2  G5:2 E5:2  B5:1 A5:1 G5:2  '
t.melody(1, 8, T + 'A5:1 C6:1 F6:2  D6:1.5 B5:.5 G5:2  C6:1 B5:1 A5:1 E5:1  G5:4  A5:1 C6:1 F6:2  G6:1.5 F6:.5 D6:2  E6:3 C6:1  A5:4  ' + T, 80, -12)
t.close(104, 5, (0, 'A3 C4 E4 A4', 64), (1, 'A4', 74), (2, 'A2', 84), spread=0)
t.save('neon-nights', 61, 'highpass=f=40,treble=g=-3:f=5000')

# ---------- dance floor: disco strings, funky guitar, octave bass ----------
t = band(118, 41, (MUTED, 88, 40, 20), (STRINGS, 94, 74, 45), (FINGER_BASS, 112, 64, 5), (BRASS, 74, 88, 35), (RHODES, 78, 54, 30))
A, B = 'Em7 A7 DM7 Bm7 Em7 A7 DM7 Bm7', 'GM7 F#m7 Em7 A7 GM7 F#m7 Em7 A7'
bars = f'Em7 A7 {A} {B} {A} D'.split()
t.comp(0, bars, 4, '- - * * - * - * - - * * - * * -', 'D4', 60, .12); t.comp(4, bars, 4, '* - - * - - - -', 'D3', 60, 1.2)
for i, name in enumerate(bars[:-1]):
    for k in range(8): t.play(2, i * 4 + k / 2, .35, bass(name, 'E2') + 12 * (k % 2), 86 if k % 2 == 0 else 74)
t.comp(3, bars, 4, '- - - * - - * -', 'G4', 72, .2, 10, 18)
t.drums(0, 26, 4, kick='X.X.X.X.', open='.x.x.x.x'); t.drums(2, 26, 4, clap='..X...X.', shaker='xxxxxxxxxxxxxxxx')
T = ('B5:.5 B5:1 D6:1 B5:.5 G5:1  A5:1.5 G5:.5 E5:2  F#5:.5 F#5:1 A5:1 F#5:.5 D5:1  F#5:4  G5:1 B5:1 D6:1 E6:1  C#6:2 A5:2  D6:1.5 C#6:.5 A5:2  B5:4  ')
t.melody(1, 8, T + 'B5:3 D6:1  C#6:3 A5:1  G5:1 B5:1 D6:1 B5:1  A5:4  G5:1 B5:1 F#6:2  E6:2 C#6:2  B5:1 D6:1 G6:1 E6:1  C#6:1 E6:1 A5:2  ' + T, 84)
t.close(104, 2, (0, 'D4 F#4 A4', 70), (1, 'D5 F#5 A5 D6', 84), (2, 'D2', 90), (3, 'D4 F#4 A4 D5', 80), (4, 'D3 A3', 66), spread=0)
t.save('dance-floor', 58, 'highpass=f=40')

# ---------- champagne swing: a small big band ----------
t = band(144, 42, (JAZZ, 84, 46, 25), (SAX, 98, 70, 45), (BASS, 112, 62, 10), (BRASS, 84, 90, 40), kit=32)
A, B = 'Bb6 Gm7 Cm7 F7 Bb6 Cm7 F7 Bb6', 'Eb6 Eb6 Bb6 Bb6 C7 C7 F7 F7'
bars = f'Bb6 Gm7 Cm7 F7 {A} {B} {A} Bb6 Cm7 F7 Bb6 Bb6'.split()
t.comp(0, bars, 4, '* * * *', 'D3', 52, .35)
for i, name in enumerate(bars[:-1]):
    low, k = bass(name, 'E2'), KINDS[parse(name)[1]]
    for q, x in enumerate((0, k[1], k[2], k[3] if i % 2 else k[1])): t.play(2, i * 4 + q, .9, low + x, 82)
t.drums(0, 32, 4, ride='x..x.xx..x.x', hat='...x.....x..', kick='x..x..x..x..'); t.drums(12, 32, 4, snare='.....x.....x')
T = ('F5:1 G5:.67 F5:.33 D5:2  Bb4:1 D5:.67 F5:1.33 -:1  Eb5:1 G5:.67 F5:.33 Eb5:1 C5:1  A4:.67 C5:1.33 Eb5:1 C5:1  '
     'F5:1 G5:.67 F5:.33 Bb5:2  G5:1 Eb5:.67 C5:1.33 -:1  A5:.67 G5:.33 F5:1 Eb5:1 C5:1  Bb4:3 -:1  ')
M = 'G5:2 Eb5:1 G5:1  Bb5:3 G5:1  F5:2 D5:1 F5:1  G5:.67 F5:3.33  E5:1 G5:1 Bb5:1 G5:1  C6:3 -:1  A5:1 C6:.67 A5:.33 G5:1 F5:1  Eb5:1 C5:1 A4:2  '
END = 'F5:1 G5:.67 F5:.33 Bb5:2  G5:1 Eb5:.67 C5:1.33 -:1  A5:.67 G5:.33 F5:1 Eb5:1 C5:1  Bb4:3 -:1  '
t.melody(1, 16, T, 82); t.melody(3, 48, M, 84); t.melody(1, 80, T + END, 84); t.melody(3, 80, T + END, 66, -12)
t.close(128, 1.5, (0, 'Bb3 D4 G4', 66), (1, 'Bb4', 84), (2, 'Bb2', 90), (3, 'D4 F4 G4 Bb4', 84), spread=0)
t.save('champagne-swing', 58, 'highpass=f=40')

# ---------- big night: bright and building, for company events ----------
t = band(120, 43, (PIANO, 88, 52, 40), (PIANO, 104, 76, 50), (FINGER_BASS, 100, 64, 8), (STRINGS, 78, 70, 60), (MUTED, 76, 34, 30))
A, B = 'Eb Cm Ab Bb Eb Cm Ab Bb', 'Ab Bb Cm Gm Ab Eb Bb Bb'
bars = f'Eb Cm Ab Bb {A} {B} {A} Eb'.split()
t.comp(0, bars, 4, '* * * * * * * *', 'Bb3', 52, .4); t.comp(4, bars, 4, '0 1 2 1 3 1 2 1 0 1 2 1 3 1 2 1', 'Bb3', 56, .15, 4)
t.comp(2, bars, 4, '0 0 0 0 0 0 0 0', 'E2', 74, .45, 4, root=True); t.comp(3, bars, 4, '*', 'Bb3', 58, 3.9, 12)
t.drums(4, 28, 4, kick='X...X...'); t.drums(12, 28, 4, clap='..X...X.', hat='xxxxxxxx'); t.drums(12, 13, 4, crash='X...'); t.drums(20, 21, 4, crash='X...')
T = 'G5:2 Bb5:2  G5:3 F5:1  Eb5:2 C5:2  D5:4  G5:2 Bb5:2  C6:3 Bb5:1  Ab5:2 G5:1 Eb5:1  F5:4  '
M = 'C6:2 Ab5:2  Bb5:3 F5:1  G5:2 Eb5:2  D5:4  C5:1 Eb5:1 Ab5:2  G5:3 Bb5:1  Bb5:1 Ab5:1 F5:2  Bb5:4  '
t.melody(1, 16, T + M + T, 82); t.melody(3, 48, M + T, 74)
t.close(112, 6, (0, 'Eb3 Bb3 Eb4 G4', 72), (1, 'Eb5 G5 Bb5', 78), (2, 'Eb2', 82), (3, 'Eb4 G4 Bb4', 64), spread=.02)
t.save('big-night', 60, 'highpass=f=40')

# ---------- little party: xylophone, tuba and clarinet ----------
t = band(118, 44, (PIZZICATO, 88, 48, 30), (XYLO, 100, 76, 35), (TUBA, 96, 60, 20), (CLARINET, 84, 88, 35), (BELLS, 60, 36, 45))
A, B = 'F Bb C7 F F Bb C7 F', 'Dm Gm C7 F Dm G7 C7 C7'
bars = f'F C7 {A} {B} {A} F'.split()
t.comp(0, bars, 4, '- * - *', 'A3', 70, .3); t.comp(2, bars, 4, '0 2', 'F2', 78, .5, root=True); t.drums(2, 26, 4, wood='x...x.x.', tri='..x...x.', kick='x...x...')
L = 'C5:.5 F5:.5 A5:.5 F5:.5 C6:1 A5:1  '
T = (L + 'Bb5:.5 A5:.5 G5:.5 F5:.5 D5:2  E5:.5 G5:.5 Bb5:.5 G5:.5 C6:1 Bb5:1  A5:1 C6:1 F5:1 -:1  ' + L +
     'Bb5:.5 A5:.5 Bb5:.5 C6:.5 D6:2  C6:.5 Bb5:.5 G5:.5 E5:.5 C5:1 E5:1  F5:1 A5:.5 C6:.5 F6:1 -:1  ')
t.melody(1, 8, T, 84); t.melody(1, 72, T, 84); t.melody(4, 72, T, 66)
t.melody(3, 40, 'D5:1 F5:.5 A5:.5 D6:2  Bb5:1 G5:.5 Bb5:.5 D6:2  C6:1 Bb5:.5 G5:.5 E5:2  F5:1 A5:1 C6:2  D6:.5 C6:.5 A5:.5 F5:.5 D5:2  B5:.5 G5:.5 D5:.5 F5:.5 B5:2  C6:1 E6:1 G6:1 E6:1  C6:1 -:3', 78, -12)
t.close(104, 1, (0, 'F3 A3 C4 F4', 80), (1, 'F5 A5 C6 F6', 84), (2, 'F2', 84), (3, 'A4', 74), spread=.02)
t.save('little-party', 58, 'highpass=f=50,treble=g=-2:f=6000')

# ---------- chapel: organ and choir ----------
t = band(72, 45, (ORGAN, 60, 60, 80), (CHOIR, 100, 68, 85), (CHOIR, 72, 52, 85), (TUBULAR, 46, 92, 90))
bars = 'G C G D Em C D G  Em Bm C G Am Em D G  G'.split()
t.comp(0, bars, 4, '*', 'B3', 48, 3.95); t.comp(0, bars, 4, '0', 'G2', 52, 3.95, root=True); t.comp(2, bars, 4, '*', 'D4', 48, 3.9, 8)
t.melody(1, 0, 'B4:2 D5:1 B4:1  C5:2 E5:2  D5:2 B4:1 G4:1  A4:4  B4:2 E5:2  E5:2 G4:1 C5:1  A4:2 F#4:2  G4:4  '
               'G5:3 E5:1  D5:2 F#5:2  E5:2 C5:2  D5:4  C5:2 E5:2  E5:1 G5:1 B4:2  A4:2 D5:1 F#4:1  G4:4', 80)
for at in (0, 32, 64): t.play(3, at, 3.8, n('G5'), 56)
t.close(64, 6, (0, 'G2 D3 B3 D4 G4', 48), (1, 'B4 D5', 70), (2, 'D4 G4', 48), spread=0)
t.save('chapel', 61, 'highpass=f=45,treble=g=-3:f=4500')

# ---------- grand entrance: trumpets, timpani and strings ----------
t = band(96, 46, (STRINGS, 88, 52, 60), (TRUMPET, 96, 72, 60), (TIMPANI, 104, 60, 50), (BRASS, 80, 84, 55), (STRINGS, 96, 76, 65), kit=48)
A = 'C F G C Am F G G'
bars = f'C G {A} F C Dm G C F G C Am Dm G C C'.split()
t.comp(0, bars, 4, '* - * * * - * -', 'G3', 62, .45); t.comp(3, bars, 4, '* - - -', 'G3', 64, 1.6); t.comp(2, bars, 4, '0 - - 0,0 2 - 0 -', 'E2', 74, .5, root=True)
T = 'C5:1.5 C5:.25 C5:.25 E5:1 G5:1  F5:1.5 E5:.5 F5:1 A5:1  G5:1.5 F5:.5 D5:1 B4:1  C5:3 -:1  '
F = T + 'E5:1.5 E5:.25 E5:.25 A5:1 C6:1  A5:1.5 G5:.5 F5:2  G5:1 B5:1 D6:2  G5:3 -:1  '
G = T + 'C6:1.5 B5:.5 A5:2  F5:1 A5:1 D5:2  G5:1.5 F5:.5 D5:1 B4:1  C5:4  '
t.melody(1, 8, F, 84); t.melody(4, 40, 'A5:2 F5:2  G5:2 E5:2  F5:1 E5:1 D5:2  G5:4', 82); t.melody(1, 56, G, 88); t.melody(4, 56, G, 74)
t.drums(14, 15, 4, crash='X...'); t.drums(22, 23, 4, crash='X...')
t.close(88, 5, (0, 'C4 E4 G4 C5', 78), (1, 'C5 E5', 84), (2, 'C3', 90), (3, 'C4 G4 C5', 78), (4, 'G5 C6', 78), spread=0)
t.save('grand-entrance', 61, 'highpass=f=40')

# ================= old melodies nobody owns any more, in our own arrangements =================
# ---------- Canon in D (Pachelbel, about 1680) ----------
t = band(80, 51, (HARP, 100, 48, 65), (STRINGS, 100, 74, 70), (CELLO, 84, 60, 60), (STRINGS, 70, 90, 75))
bars = ('D A Bm F#m G D G A ' * 4 + 'D').split()
t.comp(0, bars, 2, '0 1 2 3', 'A3', 56, 1.1)
for i, name in enumerate(bars[:-1]): t.play(2, i * 2, 1.95, bass(name, 'D2'), 70)
t.melody(1, 16, 'F#5:2 E5:2 D5:2 C#5:2 B4:2 A4:2 B4:2 C#5:2', 76); t.melody(3, 16, 'D5:2 C#5:2 B4:2 A4:2 G4:2 F#4:2 G4:2 E4:2', 66)
t.melody(1, 32, 'D5:1 F#5:1 A5:1 G5:1 F#5:1 D5:1 F#5:1 E5:1 D5:1 B4:1 D5:1 A5:1 G5:1 B5:1 A5:1 G5:1', 78)
t.melody(1, 48, 'A5:.5 F#5:.25 G5:.25 A5:.5 F#5:.25 G5:.25 A5:.25 A4:.25 B4:.25 C#5:.25 D5:.25 E5:.25 F#5:.25 G5:.25 '
                'F#5:.5 D5:.25 E5:.25 F#5:.5 F#4:.25 G4:.25 A4:.25 B4:.25 A4:.25 G4:.25 A4:.25 F#4:.25 G4:.25 A4:.25 '
                'G4:.5 B4:.25 A4:.25 G4:.5 F#4:.25 E4:.25 F#4:.25 E4:.25 D4:.25 E4:.25 F#4:.25 G4:.25 A4:.25 B4:.25 '
                'G4:.5 B4:.25 A4:.25 B4:.5 C#5:.25 D5:.25 A4:.25 B4:.25 C#5:.25 D5:.25 E5:.25 F#5:.25 G5:.25 A5:.25', 80)
t.melody(3, 48, 'F#4:2 E4:2 D4:2 C#4:2 B3:2 A3:2 B3:2 C#4:2', 60)
t.close(64, 7, (0, 'D3 A3 D4 F#4 A4 D5', 58), (1, 'F#5', 74), (2, 'D2', 68), (3, 'A4 D5', 60))
t.save('canon-in-d', 57, 'highpass=f=45')

# ---------- Jesu, Joy of Man's Desiring (Bach, 1723) ----------
t = band(76, 52, (ORGAN, 44, 56, 75), (PIANO, 108, 70, 65), (CELLO, 92, 56, 60), (FLUTE, 78, 86, 70))
ONE = 'G G C  Em G G  C G A7  D D D7  G G C  Em G G  C G D7  '
bars = (ONE + 'G G G ' + ONE + 'G G G ' + ONE + 'G').split()
t.comp(0, bars, 1, '*', 'B3', 44, .97)
for i, name in enumerate(bars[:-1]): t.play(2, i, .97, bass(name, 'D2'), 66)
R = '-:1 G4:1 A4:1  B4:1 D5:1 C5:1  C5:1 E5:1 D5:1  D5:1 G5:1 F#5:1  G5:1 D5:1 B4:1  G4:1 A4:1 B4:1  C5:1 D5:1 E5:1  D5:1 C5:1 B4:1  A4:1 B4:1 G4:1  F#4:1 G4:1 A4:1  D4:1 F#4:1 A4:1  C5:1 B4:1 A4:1  '
R += 'B4:1 G4:1 A4:1  B4:1 D5:1 C5:1  C5:1 E5:1 D5:1  D5:1 G5:1 F#5:1  G5:1 D5:1 B4:1  G4:1 A4:1 B4:1  E4:1 D5:1 C5:1  B4:1 A4:1 G4:1  D4:1 G4:1 F#4:1  '
def thirds(ch, start, text, loud, up=0):   # three notes to the beat
    t.melody(ch, start, ' '.join(f'{w.split(":")[0]}:{float(w.split(":")[1]) / 3}' for w in text.split()), loud, up)
thirds(1, 0, R + 'G4:3 G4:1 B4:1 D5:1 G5:3', 74); thirds(1, 24, R + 'G4:3 G4:1 B4:1 D5:1 G5:3', 78); thirds(3, 24, R + 'G4:3 -:6', 66, 12); thirds(1, 48, R, 76)
t.close(69, 5, (0, 'G3 B3 D4', 44), (1, 'G4 B4 D5 G5', 66), (2, 'G2', 64), (3, 'G5', 58))
t.save('jesu-joy', 60, 'highpass=f=45')

# ---------- Gymnopedie No. 1 (Satie, 1888), its opening ----------
t = band(72, 53, (PIANO, 88, 54, 70), (PIANO, 112, 74, 75))
bars = ('GM7 DM7 ' * 12 + 'D').split()
for i, name in enumerate(bars[:-1]):
    t.play(0, i * 3, 2.95, n('G2' if name == 'GM7' else 'D2'), 56)
    for x in ('B3 D4 F#4' if name == 'GM7' else 'A3 C#4 F#4').split(): t.play(0, i * 3 + 1, 1.95, n(x), 46)
T = '-:1 F#5:1 A5:1  G5:1 F#5:1 C#5:1  B4:1 C#5:1 D5:1  A4:3  F#4:12  '
t.melody(1, 12, T + T + '-:1 F#5:1 A5:1  G5:1 F#5:1 C#5:1  B4:1 C#5:1 D5:1  A4:3', 68)
t.close(72, 7, (0, 'D2 A3 D4', 50), (1, 'F#4 D5', 56), spread=.15)
t.save('gymnopedie', 67, 'highpass=f=35')

# ---------- The Blue Danube (Strauss, 1866), its first waltz ----------
t = band(164, 54, (PIZZICATO, 88, 48, 45), (STRINGS, 104, 72, 60), (BASS, 92, 60, 25), (HARP, 74, 92, 55), (FLUTE, 74, 84, 60))
bars = ('D D D D  D D D D  D D A7 A7  A7 A7 A7 A7  A7 A7 D D  ' + 'D D D D  D D G G  Em Em A7 D  D A7 A7 D  ' * 2 + 'D').split()
t.comp(0, bars, 3, '- * *', 'A3', 58, .4); t.comp(2, bars, 3, '0', 'E2', 78, .9, root=True)
ECHO = lambda a, b: f'{a}:1 {a}:1  -:1 {b}:1 {b}:1  -:2 '
HALF = ('D4:1  D4:1 F#4:1 A4:1  D5:3  -:3  -:2 D4:1  D4:1 F#4:1 A4:1  D5:3  -:3  -:2 E4:1  E4:1 G4:1 B4:1  B4:3  -:1 G#4:1 A4:1  F#5:3  F#5:1 D5:1 F#4:1  F#4:2 E4:1  B4:2 A4:1  D4:2 ')
OPEN = 'D4:1  D4:1 F#4:1 A4:1  A4:3  -:3  -:2 D4:1  D4:1 F#4:1 A4:1  A4:3  -:3  -:2 C#4:1  C#4:1 E4:1 B4:1  B4:3  -:3  -:2 C#4:1  C#4:1 E4:1 B4:1  B4:3  -:3  -:2 '
t.melody(1, 11, OPEN + HALF + HALF, 84)
for bar, a, b in ((5, 'A5', 'F#5'), (9, 'A5', 'G5'), (13, 'B5', 'G5'), (17, 'B5', 'F#5'), (21, 'D6', 'A5'), (25, 'D6', 'B5'), (37, 'D6', 'A5'), (41, 'D6', 'B5')):
    for ch, loud in ((3, 74), (4, 66)): t.melody(ch, bar * 3 + 1, ECHO(a, b), loud)
t.close(156, 3, (0, 'D3 A3 D4 F#4', 80), (1, 'D5 F#5 A5 D6', 84), (2, 'D2', 84), (3, 'D4 A4 D5', 76), spread=0)
t.save('blue-danube', 60, 'highpass=f=45')

# ---------- Minuet in G (Petzold, about 1725) ----------
t = band(112, 55, (HARPSI, 66, 50, 45), (HARPSI, 92, 76, 50), (CELLO, 76, 60, 45), (FLUTE, 74, 88, 55))
A = 'G G C G Am G D '
bars = f'{A} D {A} G  G D Em A A A D D  {A} G  G'.split()
for i, name in enumerate(bars[:-1]): t.play(2, i * 3, 2.8, bass(name, 'D2'), 64)
t.comp(0, bars, 3, '0 1 2', 'G3', 54, .9)
P = 'D5:1 G4:.5 A4:.5 B4:.5 C5:.5  D5:1 G4:1 G4:1  E5:1 C5:.5 D5:.5 E5:.5 F#5:.5  G5:1 G4:1 G4:1  C5:1 D5:.5 C5:.5 B4:.5 A4:.5  B4:1 C5:.5 B4:.5 A4:.5 G4:.5  '
Q = P + 'A4:1 B4:.5 A4:.5 G4:.5 F#4:.5  G4:3  '
t.melody(1, 0, P + 'F#4:1 G4:.5 A4:.5 B4:.5 G4:.5  A4:3  ' + Q + 'B5:1 G5:.5 A5:.5 B5:.5 G5:.5  A5:1 D5:.5 E5:.5 F#5:.5 D5:.5  G5:1 E5:.5 F#5:.5 G5:.5 D5:.5  C#5:1 B4:.5 C#5:.5 A4:1  '
               'A4:.5 B4:.5 C#5:.5 D5:.5 E5:.5 F#5:.5  G5:1 F#5:1 E5:1  F#5:1 A4:1 C#5:1  D5:3  ' + Q, 78)
t.melody(3, 72, Q, 68, 12); t.melody(3, 24, Q, 62, 12)
t.close(96, 4, (0, 'G3 B3 D4', 58), (1, 'G4 B4 D5 G5', 70), (2, 'G2', 64))
t.save('minuet-in-g', 57, 'highpass=f=50,treble=g=-3:f=5000')

# ---------- Ode to Joy (Beethoven, 1824) ----------
t = band(112, 56, (STRINGS, 82, 50, 60), (BRASS, 88, 72, 55), (CELLO, 92, 58, 50), (TRUMPET, 78, 86, 60), (TIMPANI, 88, 60, 50), kit=48)
A1, A2, B = 'C C C G  C C C G ', 'C C C G  C C G C ', 'G C G C  G G Am G '
bars = f'C C G G  {A1} {A2} {B} {A2} {B} {A2} C'.split()
t.comp(0, bars, 2, '* *', 'G3', 56, .9); t.comp(2, bars, 2, '0', 'E2', 72, 1.9, root=True); t.comp(4, bars, 2, '0 0', 'E2', 66, .6, 36, root=True)
O1, O2 = 'E5:1 E5:1 F5:1 G5:1  G5:1 F5:1 E5:1 D5:1  C5:1 C5:1 D5:1 E5:1  E5:1.5 D5:.5 D5:2  ', 'E5:1 E5:1 F5:1 G5:1  G5:1 F5:1 E5:1 D5:1  C5:1 C5:1 D5:1 E5:1  D5:1.5 C5:.5 C5:2  '
OB = 'D5:1 D5:1 E5:1 C5:1  D5:1 E5:.5 F5:.5 E5:1 C5:1  D5:1 E5:.5 F5:.5 E5:1 D5:1  C5:1 D5:1 G4:2  '
t.melody(2, 8, O1, 78, -12); t.melody(0, 24, O2, 84); t.melody(0, 40, OB, 80); t.melody(1, 56, O2, 84); t.melody(0, 72, OB, 84); t.melody(3, 88, O2, 88); t.melody(1, 88, O2, 80); t.melody(0, 88, O2, 76, 12)
t.close(104, 4, (0, 'C4 E4 G4 C5', 76), (1, 'C4 G4 C5', 78), (2, 'C2', 80), (3, 'E5', 80), (4, 'C3', 84), spread=0)
t.save('ode-to-joy', 61, 'highpass=f=40')

# ---------- Cradle Song (Brahms, 1868) ----------
t = band(88, 57, (HARP, 84, 48, 65), (PIANO, 104, 72, 70), (SLOW_STRINGS, 50, 64, 80), (BOX, 72, 90, 75))
TAIL = 'F C G C F C G C '
bars = f'C C  C C F C G G G C {TAIL} {TAIL} C'.split()
t.comp(0, bars, 3, '0 1 2 3 2 1', 'G3', 50, 1.2); t.comp(0, bars, 3, '0', 'E2', 58, 2.9, root=True); t.comp(2, bars, 3, '*', 'G3', 46, 2.95, 10)
Z = 'C4:.5 C4:.5  C5:2 A4:.5 F4:.5  G4:2 E4:.5 C4:.5  F4:1 G4:1 A4:1  G4:2 C4:.5 C4:.5  C5:2 A4:.5 F4:.5  G4:2 E4:.5 C4:.5  F4:1 E4:1 D4:1  C4:2 '
t.melody(1, 5, 'E4:.5 E4:.5  G4:1.5 E4:.5 E4:1  G4:2 E4:.5 G4:.5  C5:1 B4:1.5 A4:.5  A4:1 G4:1 D4:.5 E4:.5  F4:1 D4:1 D4:.5 E4:.5  F4:2 D4:.5 F4:.5  B4:.5 A4:.5 G4:1 B4:1  C5:2 ' + Z + Z, 78, 12)
t.melody(3, 53, Z, 72, 24)
t.close(78, 6, (0, 'C3 G3 C4 E4 G4', 52), (1, 'C5 E5', 60), (2, 'C4 E4', 42), spread=.14)
t.save('cradle-song', 60, 'highpass=f=45')

# ---------- Happy Birthday (Hill sisters, 1893) ----------
t = band(116, 58, (STEEL, 90, 46, 35), (PIANO, 104, 74, 40), (BASS, 96, 62, 10), (BELLS, 70, 90, 50), (CLARINET, 80, 60, 40))
ONE = 'F C7 C7 F F Bb C7 F '
bars = f'F C7 {ONE * 3} F'.split()
t.comp(0, bars, 3, '- * *', 'A3', 62, .5); t.comp(2, bars, 3, '0', 'E2', 80, 1.2, root=True); t.drums(10, 26, 3, clap='.xx', tamb='x.....'); t.drums(2, 26, 3, shaker='xxxxxx')
H = 'C5:.75 C5:.25  D5:1 C5:1 F5:1  E5:2 C5:.75 C5:.25  D5:1 C5:1 G5:1  F5:2 C5:.75 C5:.25  C6:1 A5:1 F5:1  E5:1 D5:1 Bb5:.75 Bb5:.25  A5:1 F5:1 G5:1  F5:2 '
t.melody(1, 5, H, 82); t.melody(4, 29, H, 82, -12); t.melody(3, 29, H, 58); t.melody(1, 53, H, 86); t.melody(3, 53, H, 70)
t.close(78, 3, (0, 'F3 C4 F4 A4', 74), (1, 'F4 A4 C5 F5', 82), (2, 'F2', 84), (3, 'F5 C6', 72))
t.save('happy-birthday', 45, 'highpass=f=50')

# ================= up to 50 =================
KALIMBA, ACCORDION, SQUARE, TAIKO = 108, 21, 80, 116

# ---------- evergreen: a fifties slow dance with saxophone ----------
t = band(190, 61, (JAZZ, 92, 46, 45), (SAX, 98, 72, 65), (BASS, 104, 62, 10), (CHOIR, 60, 84, 75), kit=40)
A = 'C Am F G C Am F G'
bars = f'C Am F G {A} F Fm C C F Fm G G {A} C'.split()
t.comp(0, bars, 6, '0 1 2 3 2 1', 'G3', 58, 1.2); t.comp(2, bars, 6, '0 - - - - 2', 'E2', 80, 1.4, root=True); t.comp(3, bars, 6, '*', 'G3', 48, 5.8, 4)
t.drums(2, 28, 6, kick='X.....', hat='xxxxxx', rim='...X..')
T = 'G4:3 E5:3  D5:1 C5:5  A4:2 C5:1 F5:3  E5:1 D5:5  G5:3 E5:3  A5:2 G5:1 E5:3  F5:2 E5:1 C5:3  D5:6  '
t.melody(1, 24, T + 'A5:3 C6:3  G#5:4 F5:2  G5:3 E5:3  C5:6  A5:3 C6:3  C6:2 G#5:4  B5:3 A5:1 G5:2  D5:3 F5:3  ' + T, 78, -12)
t.close(168, 6, (0, 'C3 G3 C4 E4 G4', 60), (1, 'E4', 70), (2, 'C2', 76), (3, 'C4 E4 G4', 46))
t.save('evergreen', 58, 'highpass=f=45')

# ---------- garden quartet: strings as at a garden ceremony, plucked underneath ----------
t = band(118, 62, (PIZZICATO, 100, 44, 45), (VIOLIN, 84, 74, 65), (CELLO, 96, 58, 50), (STRINGS, 66, 88, 60))
A, B = 'D A Bm G D A G A', 'Bm F#m G D Em Bm G A'
bars = f'D A {A} {B} {A} G A D'.split()
t.comp(0, bars, 4, '0 2 1 2 3 2 1 2', 'A3', 62, .4); t.comp(2, bars, 4, '0 2 0 -', 'D2', 70, .9, root=True)
T = ('F#5:1.5 G5:.5 A5:1 D5:1  E5:1.5 F#5:.5 E5:1 C#5:1  D5:1 F#5:1 B5:1 A5:1  G5:3 F#5:.5 E5:.5  F#5:1 A5:1 D6:2  C#6:1 B5:1 A5:2  B5:1 A5:1 G5:1 F#5:1  E5:4  ')
M = 'D6:1.5 C#6:.5 B5:2  A5:1.5 B5:.5 C#6:2  B5:1 A5:1 G5:1 B5:1  A5:4  G5:1 B5:1 E6:2  D6:1 C#6:1 B5:2  B5:1 C#6:1 D6:1 B5:1  C#6:2 E6:1 C#6:1  '
t.melody(1, 8, T + M + T + 'G5:1 A5:1 B5:2  A5:1 G5:1 E5:2', 74); t.melody(3, 40, M + T, 66, -12)
t.close(112, 4, (0, 'D3 A3 D4 F#4', 70), (1, 'D5', 72), (2, 'D2', 74), (3, 'A4 D5 F#5', 62), spread=.02)
t.save('garden-quartet', 60, 'highpass=f=45,treble=g=-3:f=5000')

# ---------- paper letters: a wistful solo piano ----------
t = band(100, 63, (PIANO, 80, 50, 70), (PIANO, 112, 76, 70))
bars = 'Em C  Em C G D Em C Am B7  C D Em G C D G B7  Em C G D Am B7 Em'.split()
t.comp(0, bars, 4, '0 1 2 3 4 3 2 1', 'G3', 46, 1.3); t.comp(0, bars, 4, '0 -', 'E2', 60, 3.8, root=True)
T = 'G5:1 F#5:.5 E5:.5 B4:2  E5:1 D5:.5 E5:.5 C5:2  D5:1 B4:.5 D5:.5 G5:2  F#5:3 A5:1  '
E4_ = 'C5:1 E5:1 A5:1 G5:1  F#5:2 D#5:2  '
t.melody(1, 8, T + 'B5:1 A5:.5 G5:.5 E5:2  G5:1 F#5:.5 E5:.5 C5:2  ' + E4_ + 'E5:1 G5:1 C6:2  A5:1 B5:.5 A5:.5 F#5:2  G5:1 B5:1 E6:2  D6:1 B5:1 G5:2  C6:1.5 B5:.5 G5:2  A5:1.5 G5:.5 F#5:2  B5:2 D6:2  B5:2 F#5:2  '
         + T + E4_, 72)
t.close(96, 6, (0, 'E2 B2 E3 G3 B3', 50), (1, 'E5', 60), spread=.16)
t.save('paper-letters', 64, 'highpass=f=40')

# ---------- Paris cafe: an accordion waltz ----------
t = band(165, 64, (NYLON, 96, 46, 30), (ACCORDION, 88, 72, 45), (BASS, 104, 60, 10), (VIOLIN, 58, 88, 55))
A, B = 'Am Am E7 E7 E7 E7 Am Am Dm Dm Am Am B7 E7 Am Am', 'A A A A E7 E7 E7 E7 D D A A Bm E7 A A'
bars = f'Am E7 Am E7 {A} {B} {A} Am'.split()
t.comp(0, bars, 3, '- * *', 'A3', 62, .35); t.comp(2, bars, 3, '0', 'E2', 80, .9, root=True)
T = ('E5:1 A5:1 C6:1  B5:2 A5:1  G#5:1 B5:1 D6:1  B5:3  E5:1 G#5:1 B5:1  D6:2 B5:1  C6:1 B5:1 A5:1  E5:3  '
     'F5:1 A5:1 D6:1  F6:2 D6:1  E6:1 C6:1 A5:1  C6:3  B5:1 A5:1 F#5:1  E5:1 G#5:1 B5:1  A5:3  -:3  ')
M = ('C#6:2 B5:1  A5:1 C#6:1 E6:1  C#6:2 A5:1  E5:3  D6:2 C#6:1  B5:1 D6:1 E6:1  G#5:2 B5:1  D6:3  '
     'F#5:1 A5:1 D6:1  F#6:2 D6:1  E6:1 C#6:1 A5:1  C#6:3  B5:1 C#6:1 D6:1  B5:1 G#5:1 E5:1  A5:3  -:3  ')
t.melody(1, 12, T + M + T, 78); t.melody(3, 60, M, 64, -12)
t.close(156, 3, (0, 'A3 C4 E4', 66), (1, 'A4 C5 E5 A5', 74), (2, 'A2', 80), spread=.02)
t.save('paris-cafe', 60, 'highpass=f=50,treble=g=-3:f=5000')

# ---------- town fiesta: a brass band marching past ----------
t = band(126, 65, (CLARINET, 92, 48, 40), (TRUMPET, 84, 74, 45), (TUBA, 108, 62, 25), (BRASS, 72, 88, 40), (BELLS, 58, 36, 45))
A, B = 'F F C7 C7 C7 C7 F F', 'Bb Bb F F G7 G7 C7 C7'
bars = f'F C7 F C7 {A} {B} {A} F'.split()
t.comp(2, bars, 4, '0 2 0 2', 'F2', 84, .6, root=True); t.comp(3, bars, 4, '- * - * - * - *', 'A3', 62, .25)
t.drums(0, 28, 4, kick='X.X.', snare='xxXxxxXx', open='.x.x'); t.drums(4, 5, 4, crash='X...'); t.drums(20, 21, 4, crash='X...')
T = ('C5:.5 C5:.5 F5:1 A5:1 F5:1  C6:1.5 A5:.5 F5:2  E5:.5 E5:.5 G5:1 Bb5:1 G5:1  C6:1.5 Bb5:.5 G5:2  '
     'Bb5:.5 A5:.5 G5:1 E5:1 G5:1  D6:1 C6:1 Bb5:1 G5:1  A5:1 C6:.5 A5:.5 F5:1 A5:1  F5:3 -:1  ')
M = ('D6:1.5 Bb5:.5 F5:2  Bb5:.5 C6:.5 D6:1 F6:2  C6:1.5 A5:.5 F5:2  A5:.5 Bb5:.5 C6:1 F6:2  '
     'B5:1 D6:1 G5:1 B5:1  D6:1.5 B5:.5 G5:2  C6:1 Bb5:1 G5:1 E5:1  C5:1 E5:1 G5:1 Bb5:1  ')
t.melody(1, 16, T, 82, -12); t.melody(0, 16, T, 74); t.melody(0, 48, M, 82); t.melody(1, 80, T, 88, -12); t.melody(0, 80, T, 80); t.melody(4, 80, T, 66)
t.close(112, 1.5, (0, 'A4 F5', 80), (1, 'C5 F5', 86), (2, 'F2', 92), (3, 'F3 A3 C4', 76), spread=0)
t.drums(28, 29, 4, crash='X...', kick='X...')
t.save('town-fiesta', 58, 'highpass=f=45,treble=g=-3:f=5000')

# ---------- gong festival: rows of small gongs and drums, inspired by the kulintang of the south ----------
t = band(112, 66, (STEELPAN, 96, 50, 55), (VIBES, 104, 78, 55), (TUBULAR, 70, 60, 60), (TAIKO, 96, 64, 45))
ROWS = {'a': 'D5 F5 D5 G5 F5 D5 A5 G5', 'b': 'A5 G5 F5 G5 A5 C6 A5 G5', 'c': 'D6 C6 A5 C6 D6 A5 G5 A5', 'd': 'F5 G5 A5 G5 F5 D5 C5 D5', 'e': 'D5 D5 A5 D5 G5 D5 F5 C5'}
form = 'aaeabbdaccbdeeaaccbdbbdeaa'
for i, r in enumerate(form):
    for k, x in enumerate(ROWS[r].split()):
        t.play(0, i * 4 + k / 2, .5, n(x), 80 if k % 4 == 0 else 60)
        if i >= 4: t.play(1, i * 4 + k / 2 + .25, .4, n('D5' if k % 2 else 'A4'), 46)
        if i >= 8 and k % 2 == 0: t.play(1, i * 4 + k / 2, .9, n(x) - 12, 66)
    t.play(2, i * 4, 3, n('D3'), 70); t.play(2, i * 4 + 2.5, 1.4, n('A3' if i % 2 else 'G3'), 58)
    if i >= 2:
        for at, loud in ((0, 84), (1.5, 62), (2, 74), (3, 60), (3.5, 66)): t.play(3, i * 4 + at, .6, n('D3') if at in (0, 2) else n('A3'), loud)
t.drums(8, 26, 4, conga='x..x..x.', low='..x..x.x')
t.close(104, 6, (0, 'D5 A5 D6', 74), (1, 'D4 A4', 66), (2, 'D3', 72), (3, 'D3', 84))
t.save('gong-festival', 60, 'highpass=f=45,treble=g=-3:f=5000')

# ---------- slow jam: electric piano, soft guitar and a lazy beat ----------
t = band(68, 67, (RHODES, 100, 54, 45), (JAZZ, 108, 76, 55), (FINGER_BASS, 112, 62, 5), (STRINGS, 44, 84, 70))
A = 'EbM9 Cm9 AbM7 Bb7 EbM9 Cm9 AbM7 Bb7'
bars = f'EbM9 Bb7 {A} AbM7 Gm7 Fm7 Bb7 EbM9 Cm9 Eb'.split()
t.comp(0, bars, 4, '* - - * - - * -', 'G3', 56, 1.1); t.comp(2, bars, 4, '0 - - 0 - 2 - -', 'E2', 82, .7, root=True); t.comp(3, bars, 4, '*', 'G3', 46, 3.9, 10)
t.drums(1, 16, 4, kick='X..x..X...x.....', clap='....X.......X...', hat='x.xxx.x.x.xxx.xx')
T = 'G5:1.5 F5:.5 Eb5:1 Bb4:1  D5:.5 Eb5:1.5 G4:2  '
t.melody(1, 8, T + 'C5:1 Eb5:.5 G5:1.5 F5:1  D5:3 -:1  Bb5:1.5 G5:.5 F5:1 Eb5:1  G5:1 F5:.5 Eb5:.5 C5:2  C5:1 Eb5:1 Ab5:1 G5:1  F5:4  '
               'C6:1.5 Bb5:.5 G5:2  F5:1 D5:1 Bb4:2  Ab5:1 G5:1 F5:1 C5:1  D5:4  ' + T, 78)
t.close(64, 4, (0, 'Eb3 Bb3 D4 G4', 56), (1, 'G4 Bb4', 64), (2, 'Eb2', 78), (3, 'G3 Bb3 Eb4', 42))
t.save('slow-jam', 62, 'highpass=f=40,treble=g=-3:f=5000')

# ---------- rainy day: kalimba and a soft pad ----------
t = band(96, 68, (KALIMBA, 92, 46, 55), (KALIMBA, 116, 78, 65), (WARM, 46, 64, 80), (BASS, 84, 62, 15))
A, B = 'Dm Bb F C Dm Bb F C', 'Bb C Am Dm Bb C F F'
bars = f'Dm Bb {A} {B} Dm Bb F C F'.split()
t.comp(0, bars, 4, '0 2 1 2 3 2 1 2', 'A3', 62, .6); t.comp(2, bars, 4, '*', 'A3', 48, 3.9, 6); t.comp(3, bars, 4, '0 - 0 2', 'E2', 70, .9, 2, root=True); t.drums(10, 22, 4, shaker='x.xxx.xx')
T = 'A5:1 F5:.5 A5:.5 D6:2  D6:1 C6:.5 Bb5:.5 F5:2  A5:1 G5:.5 F5:.5 C5:2  E5:1 G5:1 C6:2  '
t.melody(1, 8, T + 'A5:1 F5:.5 D5:.5 F5:2  G5:1 F5:.5 D5:.5 Bb4:2  C5:1 F5:1 A5:1 C6:1  G5:4  '
               'D6:2 Bb5:2  C6:1.5 G5:.5 E5:2  E5:1 A5:1 C6:2  A5:4  Bb5:1 D6:1 F6:2  E6:1.5 D6:.5 C6:2  A5:1 C6:1 F5:2  F5:4  ' + T, 82)
t.close(88, 5, (0, 'F3 C4 F4 A4', 60), (1, 'C5 F5 A5', 70), (2, 'F3 A3 C4', 42), (3, 'F2', 68), spread=.12)
t.save('rainy-day', 60, 'highpass=f=50')

# ---------- latin night: piano, trumpets and percussion ----------
t = band(190, 69, (PIANO, 100, 48, 30), (TRUMPET, 90, 74, 45), (FINGER_BASS, 112, 62, 5), (BRASS, 78, 88, 35))
A, B = 'Am Am Dm Dm E7 E7 Am Am', 'F F C C E7 E7 Am Am'
bars = f'Am Dm E7 Am {A} {B} {A} {B} {A} Am'.split()
for i, name in enumerate(bars[:-1]):   # the piano's two-bar rolling figure
    c = chord(name, 'A4')
    for at, k in (((0, 0), (1, 1), (1.5, 2), (2.5, 1), (3.5, 0)) if i % 2 == 0 else ((.5, 1), (1.5, 2), (2.5, 0), (3.5, 1))):
        for x in (c[k], c[k] - 12): t.play(0, i * 4 + at, .5, x, 76)
t.comp(2, bars, 4, '- - - 0 - - 2 -', 'E2', 86, .9, root=True)
t.drums(0, 44, 4, conga='x.x...xx', low='...xx...', shaker='xxxxxxxx'); t.drums(4, 44, 4, wood='x..x..x.', kick='X.......')
T = 'E5:1 A5:1.5 C6:1.5  B5:1 A5:1 E5:2  F5:1 A5:1.5 D6:1.5  C6:1 A5:1 F5:2  E5:1 G#5:1.5 B5:1.5  D6:1 B5:1 G#5:2  A5:1.5 C6:.5 B5:1 A5:1  A5:4  '
M = 'C6:2 A5:1 C6:1  F6:3 C6:1  E6:2 C6:1 G5:1  C6:4  B5:2 G#5:1 B5:1  E6:2 D6:1 B5:1  C6:1.5 B5:.5 A5:2  A5:4  '
t.melody(1, 16, T + M + T + M + T, 82, -12); t.melody(3, 48, M, 72, -12); t.melody(3, 112, M + T, 72, -12)
t.close(176, 1.2, (0, 'A3 C4 E4 A4', 86), (1, 'A4', 86), (2, 'A2', 90), (3, 'C4 E4', 82), spread=0)
t.save('latin-night', 59, 'highpass=f=45,treble=g=-2:f=5000')

# ---------- rooftop: easy house music ----------
t = band(122, 70, (16, 78, 50, 35), (VIBES, 104, 76, 70), (SYNTH_BASS, 96, 64, 0), (STRINGS, 64, 84, 75))
A = 'Am7 FM7 Dm7 Em7 Am7 FM7 Dm7 Em7'
bars = f'Am7 FM7 Dm7 Em7 {A} {A} {A} Am'.split()
t.comp(0, bars, 4, '- - * - - * - - - - * - - * - *', 'G3', 62, .22); t.comp(2, bars, 4, '- 0 - 0 - 0 0 -', 'E2', 84, .35, 4, root=True)
t.drums(0, 28, 4, kick='X.X.X.X.'); t.drums(4, 28, 4, open='.x.x.x.x', clap='..X...X.', shaker='xxxxxxxxxxxxxxxx')
T = ('E5:.75 G5:.75 A5:.5 -:2  E5:.75 C5:.75 A4:.5 -:2  F5:.75 A5:.75 C6:.5 A5:1 -:1  B5:.75 G5:.75 E5:.5 -:2  '
     'E5:.75 A5:.75 C6:.5 B5:1 A5:1  C6:.75 A5:.75 E5:.5 -:2  D5:.75 F5:.75 A5:.5 C6:1 A5:1  G5:.75 E5:.75 B4:.5 -:2  ')
t.melody(1, 16, T, 78); t.melody(1, 80, T, 82); t.melody(1, 48, T, 58); t.melody(3, 48, 'C6:4 A5:4 F5:2 A5:2 G5:4 E6:4 C6:4 D6:2 C6:2 B5:4 ' * 2, 72)
t.close(112, 3, (0, 'A3 C4 E4 G4', 62), (1, 'A4 C5 E5', 70), (2, 'A2', 80), (3, 'C5 E5', 56), spread=0)
t.save('rooftop', 58, 'highpass=f=40,treble=g=-2:f=5000')

# ---------- level up: an old video game ----------
t = band(140, 71, (SQUARE, 44, 40, 15), (SQUARE, 70, 74, 25), (SYNTH_BASS, 92, 62, 0), (SQUARE, 46, 92, 25))
A, B = 'C F G C Am F G G', 'F G Em Am F G C G'
bars = f'{A} {B} {A} {B} C'.split()
t.comp(0, bars, 4, '0 1 2 1 0 1 2 1 0 1 2 1 0 1 2 1', 'G4', 58, .15); t.comp(2, bars, 4, '0 0 2 0 0 0 2 0', 'E2', 84, .35, root=True)
t.drums(0, 32, 4, kick='X...X...', snare='..X...X.', hat='xxxxxxxx')
T = ('C5:.5 E5:.5 G5:.5 C6:1 G5:.5 E5:1  F5:.5 A5:.5 C6:.5 F6:1 C6:.5 A5:1  G5:.5 B5:.5 D6:.5 G6:1 D6:.5 B5:1  C6:.5 B5:.5 C6:.5 G5:.5 E5:2  '
     'A5:1 C6:.5 E6:1 C6:.5 A5:1  A5:1 C6:.5 F6:1 C6:.5 A5:1  B5:.5 D6:.5 G6:.5 D6:.5 B5:1 G5:1  D6:2 B5:2  ')
M = ('A5:1.5 C6:.5 A5:1 F5:1  B5:1.5 D6:.5 B5:1 G5:1  G5:1.5 B5:.5 G5:1 E5:1  A5:1.5 C6:.5 E6:2  F6:1 E6:1 C6:1 A5:1  G6:1 F6:1 D6:1 B5:1  C6:1 E6:1 G6:2  G5:1 A5:1 B5:1 D6:1  ')
t.melody(1, 0, T + M + T + M, 78, -12); t.melody(3, 64, T + M, 62)
t.close(128, 1, (0, 'C4 E4 G4', 62), (1, 'C5', 80), (2, 'C2', 86), (3, 'C6', 66), spread=.06)
t.save('level-up', 57, 'highpass=f=45,treble=g=-5:f=4000')

# ---------- parol lights: a new Christmas tune with guitar, bells and choir ----------
t = band(104, 72, (NYLON, 96, 46, 40), (BELLS, 84, 78, 60), (BASS, 100, 62, 10), (CHOIR, 92, 66, 70))
A, B = 'G D7 D7 G G C D7 G', 'C G Am D7 C G D7 G'
bars = f'G {A} {B} {A} G'.split()
t.comp(0, bars, 4, '0 * 1 * 0 * 2 *', 'G3', 58, .4); t.comp(2, bars, 4, '0 2', 'E2', 78, 1.6, root=True); t.drums(0, 25, 4, tamb='xxxxxxxx'); t.drums(9, 25, 4, kick='X...X...', tri='x.......')
T = 'D5:1 G5:1 B5:1 G5:1  A5:1.5 B5:.5 A5:2  C6:1 A5:1 F#5:1 A5:1  B5:3 -:1  D5:1 G5:1 B5:1 D6:1  E6:1.5 D6:.5 C6:2  D6:1 C6:1 A5:1 F#5:1  G5:3 -:1  '
M = 'E6:2 C6:1 E6:1  D6:2 B5:2  C6:1 B5:1 A5:1 E5:1  D5:1 F#5:1 A5:2  E5:1 G5:1 C6:2  B5:1 D6:1 G5:2  A5:1 B5:1 C6:1 A5:1  G5:4  '
t.melody(1, 4, T, 78); t.melody(3, 36, M + T, 82, -12); t.melody(1, 68, T, 74)
t.close(100, 5, (0, 'G2 D3 G3 B3 D4 G4', 64), (1, 'G5 B5 D6', 70), (2, 'G2', 76), (3, 'G4 B4 D5', 66))
t.save('parol-lights', 62, 'highpass=f=45')

# ---------- Fur Elise (Beethoven, 1810), its opening ----------
t = band(138, 73, (PIANO, 92, 50, 60), (PIANO, 108, 74, 60), (STRINGS, 40, 64, 80))
A = '- Am E Am - Am E Am '
bars = (A + A + 'C G Am E - - ' + A + 'C G Am E - - ' + A).split()
for i, name in enumerate(bars):
    if name != '-':
        low = n({'Am': 'A2', 'E': 'E2', 'C': 'C3', 'G': 'G2'}[name])
        for k, x in enumerate((low, low + 7 if name != 'E' else low + 12, low + 12 if name != 'E' else low + 16)): t.play(0, 1 + i * 3 + k / 2, 1.2, x, 56)
        if i >= 30:
            for x in chord(name, 'A3'): t.play(2, 1 + i * 3, 2.9, x, 46)
S = 'E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5  A4:1.5 C4:.5 E4:.5 A4:.5  B4:1.5 E4:.5 '
A1 = S + 'G#4:.5 B4:.5  C5:1.5 E4:.5 E5:.5 D#5:.5  ' + S + 'C5:.5 B4:.5  '
MID = 'A4:1.5 B4:.5 C5:.5 D5:.5  E5:1.5 G4:.5 F5:.5 E5:.5  D5:1.5 F4:.5 E5:.5 D5:.5  C5:1.5 E4:.5 D5:.5 C5:.5  B4:1 E4:.5 E5:.5 -:1  E5:.5 E6:.5 -:1 D#5:.5 E5:.5  -:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 D#5:.5  '
t.melody(1, 0, 'E5:.5 D#5:.5  ' + A1 + 'A4:2 E5:.5 D#5:.5  ' + A1 + MID + A1 + MID + A1 + 'A4:3', 72)
t.close(1 + len(bars) * 3, 5, (0, 'A2 E3 A3', 50), (1, 'A4', 56))
t.save('fur-elise', 66, 'highpass=f=45')

# ---------- Morning Mood (Grieg, 1875), its opening ----------
t = band(156, 74, (SLOW_STRINGS, 84, 60, 75), (FLUTE, 104, 76, 65), (OBOE, 88, 48, 65), (HARP, 84, 88, 60), (STRINGS, 96, 68, 70))
E_, G_ = 'E E C#m7 E ', 'G G Em7 G '
bars = ('E ' + E_ + E_ + G_ + G_ + E_ + E_ + 'E').split()
t.comp(0, bars, 6, '*', 'G#3', 50, 5.95); t.comp(0, bars, 6, '0', 'E2', 56, 5.95, root=True); t.comp(3, bars, 6, '0 1 2 3 2 1', 'E3', 50, 1.6, 9)
P = 'B5:1 G#5:1 F#5:1 E5:1 F#5:1 G#5:1  B5:1 G#5:1 F#5:1 E5:1 F#5:.5 G#5:.5 F#5:.5 G#5:.5  B5:1 G#5:1 B5:1 C#6:1 G#5:1 C#6:1  B5:1 G#5:1 F#5:1 E5:3  '
t.melody(1, 6, P, 72); t.melody(2, 30, P, 74, -12); t.melody(1, 54, P, 76, 3); t.melody(2, 78, P, 76, -9)
t.melody(4, 102, P + P, 84); t.melody(1, 126, P, 72); t.melody(4, 126, P, 72, -12)
t.close(150, 8, (0, 'E2 B2 E3 G#3 B3', 56), (1, 'B5', 62), (3, 'E3 B3 E4 G#4 B4 E5', 58), (4, 'E4 G#4 B4', 60), spread=.12)
t.save('morning-mood', 64, 'highpass=f=45')

# ---------- Greensleeves (English, 1500s) ----------
t = band(168, 75, (HARP, 100, 48, 60), (FLUTE, 92, 74, 65), (CELLO, 84, 60, 60), (OBOE, 74, 86, 60))
V, C = 'Am Am G G Am Am E E Am Am G G Am E Am Am ', 'C C G G Am Am E E C C G G Am E Am Am '
bars = ('Am Am ' + V + C + V + 'Am').split()
t.comp(0, bars, 3, '0 1 2 3 2 1', 'A3', 54, 1.2); t.comp(2, bars, 3, '0', 'D2', 64, 2.9, root=True)
L = 'C5:2 D5:1 E5:1.5 F5:.5 E5:1  D5:2 B4:1 G4:1.5 A4:.5 B4:1  '
K = 'G5:3 G5:1.5 F#5:.5 E5:1  D5:2 B4:1 G4:1.5 A4:.5 B4:1  '
X = 'C5:2 A4:1 A4:1.5 G#4:.5 A4:1  B4:2 G#4:1 E4:2 '
Y = 'C5:1.5 B4:.5 A4:1 G#4:1.5 F#4:.5 G#4:1  '
VERSE = L + X + 'A4:1  ' + L + Y
CHORUS = K + X + '-:1  ' + K + Y
t.melody(1, 5, 'A4:1  ' + VERSE + 'A4:6  ' + CHORUS + 'A4:5 A4:1  ' + VERSE + 'A4:6', 76)
t.melody(3, 54, CHORUS + 'A4:5 A4:1  ' + VERSE + 'A4:6', 60, -12)
t.close(150, 7, (0, 'A2 E3 A3 C4 E4 A4', 56), (1, 'A4', 66), (2, 'A2', 64), spread=.14)
t.save('greensleeves', 62, 'highpass=f=45')

# ---------- Jingle Bells (Pierpont, 1857) ----------
t = band(200, 76, (PIANO, 88, 46, 35), (BELLS, 86, 78, 50), (BASS, 108, 62, 10), (CLARINET, 86, 60, 45), (BRASS, 76, 88, 45), kit=32)
V, C = 'G G G C Am D7 D7 G G G G C Am D7 D7 G ', 'G G G G C G A7 D7 G G G G C G D7 G '
bars = ('G D7 ' + V + C + C + 'G').split()
t.comp(0, bars, 4, '- * - *', 'G3', 64, .5); t.comp(2, bars, 4, '0 - 2 -', 'E2', 84, .9, root=True); t.drums(0, 50, 4, tamb='xxxxxxxx'); t.drums(18, 50, 4, ride='x.xxx.xx', snare='..x...x.', kick='X...X...')
t.melody(3, 8, 'D4:1 B4:1 A4:1 G4:1  D4:3 D4:.5 D4:.5  D4:1 B4:1 A4:1 G4:1  E4:4  E4:1 C5:1 B4:1 A4:1  F#4:4  D5:1 D5:1 C5:1 A4:1  B4:4  '
               'D4:1 B4:1 A4:1 G4:1  D4:4  D4:1 B4:1 A4:1 G4:1  E4:3 E4:1  E4:1 C5:1 B4:1 A4:1  D5:1 D5:1 D5:1 D5:1  E5:1 D5:1 C5:1 A4:1  G4:2 D5:2', 82)
J1 = 'B4:1 B4:1 B4:2  B4:1 B4:1 B4:2  B4:1 D5:1 G4:1.5 A4:.5  B4:4  C5:1 C5:1 C5:1.5 C5:.5  C5:1 B4:1 B4:1 B4:.5 B4:.5  '
J = J1 + 'B4:1 A4:1 A4:1 B4:1  A4:2 D5:2  ' + J1 + 'D5:1 D5:1 C5:1 A4:1  G4:4  '
t.melody(1, 72, J, 80, 12); t.melody(3, 72, J, 70); t.melody(4, 136, J, 82); t.melody(1, 136, J, 78, 12)
t.close(200, 1.5, (0, 'G3 B3 D4 G4', 80), (1, 'G5 B5 D6 G6', 80), (2, 'G2', 90), (3, 'G4', 78), (4, 'B3 D4 G4', 80), spread=.02)
t.save('jingle-bells', 62, 'highpass=f=45')

# ---------- Silent Night (Gruber, 1818) ----------
t = band(80, 77, (HARP, 92, 48, 65), (CHOIR, 108, 70, 80), (CELLO, 72, 58, 65), (BOX, 78, 90, 75), (SLOW_STRINGS, 50, 64, 80))
bars = 'C C  C C C C G7 G7 C C F F C C F F C C G7 G7 C C C G7 C  C'.split()
t.comp(0, bars, 3, '0 1 2 3 2 1', 'G3', 52, 1.1); t.comp(2, bars, 3, '0', 'D2', 58, 2.9, root=True); t.comp(4, bars, 3, '*', 'G3', 46, 2.95, 10)
Q = 'G4:1.5 A4:.5 G4:1  E4:3  '
R2 = 'A4:2 A4:1  C5:1.5 B4:.5 A4:1  ' + Q
t.melody(1, 6, Q + Q + 'D5:2 D5:1  B4:3  C5:2 C5:1  G4:3  ' + R2 + R2 + 'D5:2 D5:1  F5:1.5 D5:.5 B4:1  C5:3  E5:3  C5:1 G4:1 E4:1  G4:1.5 F4:.5 D4:1  C4:3', 78)
t.melody(3, 30, R2 + R2 + 'D5:2 D5:1  F5:1.5 D5:.5 B4:1  C5:3  E5:3  C5:1 G4:1 E4:1  G4:1.5 F4:.5 D4:1  C4:3', 64, 12)
t.close(75, 5, (0, 'C3 G3 C4 E4 G4 C5', 54), (1, 'C4 E4', 62), (2, 'C2', 56), (3, 'C6', 56), spread=.14)
t.save('silent-night', 63, 'highpass=f=45')

# ---------- Auld Lang Syne (Scottish, 1700s) ----------
t = band(92, 78, (STEEL, 90, 46, 45), (VIOLIN, 78, 74, 65), (BASS, 92, 62, 15), (STRINGS, 74, 60, 65), (BRASS, 62, 88, 60))
LINE = 'F F C7 C7 F F7 Bb Bb  F F C7 C7 Bb C7 F F '
bars = ('F C7 ' + LINE + LINE + 'F F C7 C7 Bb C7 F').split()
t.comp(0, bars, 2, '0 1 2 3', 'A3', 56, .8); t.comp(2, bars, 2, '0', 'E2', 72, 1.8, root=True); t.comp(3, bars, 2, '*', 'A3', 48, 1.95, 18)
G2_ = 'G4:1.5 F4:.5 G4:1 '
END2 = 'F4:1.5 D4:.5 D4:1 C4:1  '
VER = 'F4:1.5 F4:.5 F4:1 A4:1  ' + G2_ + 'A4:1  F4:1.5 F4:.5 A4:1 C5:1  D5:3 D5:1  C5:1.5 A4:.5 A4:1 F4:1  ' + G2_ + 'A4:1  ' + END2
CHO = 'C5:1.5 A4:.5 A4:1 F4:1  ' + G2_ + 'D5:1  C5:1.5 A4:.5 A4:1 C5:1  D5:3 D5:1  C5:1.5 A4:.5 A4:1 F4:1  ' + G2_ + 'A4:1  ' + END2
LAST = 'C5:1.5 A4:.5 A4:1 F4:1  ' + G2_ + 'A4:1  ' + END2
t.melody(1, 3, 'C4:1  ' + VER + 'F4:3 D5:1  ' + CHO + 'F4:3 D5:1  ' + LAST, 78, 12)
t.melody(4, 35, 'D5:1  ' + CHO + 'F4:3 D5:1  ' + LAST, 72)
t.drums(18, 40, 2, tamb='..x.', kick='x...')
t.close(80, 5, (0, 'F3 C4 F4 A4', 62), (1, 'F5', 72), (2, 'F2', 74), (3, 'A3 C4 F4', 56), (4, 'F4 A4', 66))
t.save('auld-lang-syne', 60, 'highpass=f=45,treble=g=-2:f=5000')
