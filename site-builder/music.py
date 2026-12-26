# Two of our own tunes for the invitations: writes kit/song-acoustic.aac and kit/song-upbeat.aac. (kit/song-piano.aac is the piano from the videos.)
# The tunes are written here, note by note. The instruments are the FluidR3 sound set (MIT licence, free for commercial use).
# Needs: pip install mido, and the programs fluidsynth, ffmpeg and the fluid-soundfont-gm package.
#   python3 site-builder/music.py
import random, subprocess, tempfile
from pathlib import Path
import mido

KIT = Path(__file__).resolve().parent.parent / 'kit'
FONT = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
STEEL, NYLON, BASS, BELLS, STRINGS, MARIMBA = 25, 24, 32, 9, 48, 12


def n(name):   # 'F#4' → 66
    return NOTE[name[0]] + ('#' in name) + 12 * (int(name[-1]) + 1)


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
        track, last = mido.MidiTrack([mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(self.bpm))]), 0
        for beat, m in sorted(self.events, key=lambda e: (e[0], e[1].type == 'note_on')):
            tick = round(beat * 480)
            track.append(m.copy(time=tick - last)); last = tick
        with tempfile.TemporaryDirectory() as t:
            mido.MidiFile(ticks_per_beat=480, tracks=[track]).save(f'{t}/a.mid')
            subprocess.run(['fluidsynth', '-ni', '-g', '.6', '-r', '44100', '-F', f'{t}/a.wav', FONT, f'{t}/a.mid'], check=True, stdout=subprocess.DEVNULL)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{t}/a.wav', '-af', f'{eq},loudnorm=I=-16:TP=-1.5:LRA=9,apad,atrim=0:{seconds},afade=t=out:st={seconds - 2.5}:d=2.5',
                            '-ar', '44100', '-c:a', 'aac', '-b:a', '96k', str(KIT / name)], check=True)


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
t.save('song-acoustic.aac', 60, 'highpass=f=60,treble=g=-2:f=6000')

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
t.save('song-upbeat.aac', 62, 'highpass=f=50,treble=g=-2:f=7000')
