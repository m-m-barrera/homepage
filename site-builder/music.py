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
KINDS = {'': (0, 4, 7), 'm': (0, 3, 7), '7': (0, 4, 7, 10), 'm7': (0, 3, 7, 10), 'M7': (0, 4, 7, 11), 'm9': (0, 3, 7, 10, 14), 'M9': (0, 4, 7, 11, 14), 'sus': (0, 5, 7)}


def n(name):   # 'F#4' → 66
    return NOTE[name[0]] + ('#' in name) + 12 * (int(name[-1]) + 1)


def chord(name, low):   # 'F#m7', 'C3' → its notes from C3 up, within an octave
    size = 2 if name[1:2] == '#' else 1
    root, low = NOTE[name[0]] + size - 1, n(low)
    return sorted(low + (root + k - low) % 12 for k in KINDS[name[size:]])


def bass(name, low):
    return n(low) + (NOTE[name[0]] + (name[1:2] == '#') - n(low)) % 12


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

    def save(self, name, seconds, eq):
        if sys.argv[1:] and name not in sys.argv[1:]:
            return
        track, last = mido.MidiTrack([mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(self.bpm))]), 0
        for beat, m in sorted(self.events, key=lambda e: (e[0], e[1].type == 'note_on')):
            tick = round(beat * 480)
            track.append(m.copy(time=tick - last)); last = tick
        with tempfile.TemporaryDirectory() as t:
            mido.MidiFile(ticks_per_beat=480, tracks=[track]).save(f'{t}/a.mid')
            subprocess.run(['fluidsynth', '-ni', '-g', '.6', '-r', '44100', '-F', f'{t}/a.wav', FONT, f'{t}/a.mid'], check=True, stdout=subprocess.DEVNULL)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{t}/a.wav', '-af', f'{eq},loudnorm=I=-16:TP=-1.5:LRA=9,apad,atrim=0:{seconds},afade=t=out:st={seconds - 2.5}:d=2.5',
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
