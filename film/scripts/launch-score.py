"""Original 110 BPM instrumental. No recordings, samples, or third-party melodies."""
from pathlib import Path
import subprocess
import wave
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
SR, LENGTH, BPM = 44100, 70, 110
beat = 60 / BPM
rng = np.random.default_rng(42)
mix = np.zeros((SR * LENGTH, 2), dtype=np.float64)

def add(sound, at, gain=1, pan=0):
    start = round(at * SR)
    end = min(len(mix), start + len(sound))
    if start >= len(mix):
        return
    weights = np.sqrt(np.array([1-pan, 1+pan]) / 2)
    mix[start:end] += sound[:end-start, None] * weights * gain

def note(midi, seconds, kind='keys'):
    t = np.arange(round(seconds * SR)) / SR
    hz = 440 * 2 ** ((midi - 69) / 12)
    if kind == 'pad':
        s = sum(np.sin(2*np.pi*(hz+offset)*t) for offset in [-.25,0,.25])/3
        env = np.minimum(t/.6,1) * np.minimum((seconds-t)/.8,1)
        return s*env
    if kind == 'bass':
        return (np.sin(2*np.pi*hz*t)+.2*np.sin(4*np.pi*hz*t))*np.minimum(t/.015,1)*np.minimum((seconds-t)/.09,1)*np.exp(-t*1.4)
    s = np.sin(2*np.pi*hz*t + 1.5*np.sin(2*np.pi*hz*2*t)*np.exp(-t*7))
    return s*np.minimum(t/.008,1)*np.exp(-t*2.5)*np.minimum((seconds-t)/.04,1)

# Dmaj9, Aadd9, Bm7, Gmaj9. Four-bar phrases evolve over the eight shots.
chords = [[50,57,61,64,69], [45,52,59,61,64], [47,54,57,62,66], [43,50,57,59,62]]
for bar in range(32):
    chord = chords[(bar//2)%4]
    at = bar*4*beat
    for j,n in enumerate(chord[1:]):
        add(note(n,4*beat+.5,'pad'),at,.038,(j-1.5)/3)
    for k in [0,1.5,2.5]:
        for j,n in enumerate(chord[1:]):
            add(note(n+12,1.5),at+k*beat+j*.012,.055,(j-1.5)/3)
    if bar>=2 and bar<30:
        for k in [0,1.5,2,3.5]:
            add(note(chord[0]-12,.7,'bass'),at+k*beat,.18)
    if 4<=bar<30:
        for k in range(8):
            n=chord[1:][[0,2,1,3,2,1,3,2][k]]+12
            sound=note(n,.7)
            add(sound,at+k*.5*beat,.055,(-1 if k%2 else 1)*.5)
            add(sound,at+k*.5*beat+beat*.75,.017,(-1 if k%2 else 1)*-.6)
    if 2<=bar<30:
        for k in range(4):
            t=np.arange(int(SR*.32))/SR
            kick=np.sin(2*np.pi*(47*t+50*.035*(1-np.exp(-t/.035))))*np.exp(-t*16)
            add(kick,at+k*beat,.34)
        for k in [1,3]:
            t=np.arange(int(SR*.18))/SR
            noise=rng.normal(0,1,len(t)); noise=np.concatenate(([0],np.diff(noise)))*.4
            snare=noise*np.exp(-t*35)+.22*np.sin(2*np.pi*185*t)*np.exp(-t*25)
            add(snare,at+k*beat,.11,.1)
        for k in range(8):
            t=np.arange(int(SR*.07))/SR
            n=rng.normal(0,1,len(t)); n=np.concatenate(([0],np.diff(n)))
            add(n*np.exp(-t*70),at+k*.5*beat,.022 if k%2 else .013,.4)
    # Soft transition sweep on each visual chapter boundary.
    if bar%4==3 and bar<28:
        t=np.arange(int(SR*.7))/SR
        n=rng.normal(0,1,len(t)); n=np.convolve(n,np.ones(12)/12,mode='same')
        add(n*np.sin(np.pi*t/.7)**2,at+3*beat,.045,-.25)

# A final sustained resolution with a deliberate tail.
for j,n in enumerate([50,57,61,64,69]):
    add(note(n,4.5,'pad'),65.45,.06,(j-2)/3)
mix *= np.minimum(np.arange(len(mix))/SR/1.0,1)[:,None]
mix *= np.minimum((LENGTH-np.arange(len(mix))/SR)/2.0,1)[:,None]
assert np.isfinite(mix).all() and np.max(np.abs(mix))>0
mix = np.tanh(mix*1.4)
mix *= .86 / np.max(np.abs(mix))
wav = ROOT/'out/questra-launch-score.wav'
with wave.open(str(wav),'wb') as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR)
    f.writeframes((mix*32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg','-y','-v','error','-i',str(wav),'-af','loudnorm=I=-16:TP=-1.5:LRA=9','-ar','48000','-b:a','192k',str(ROOT/'public/audio/questra-launch-score.mp3')],check=True)
print('Original score: 70 seconds, 110 BPM, stereo; seed 42.')
