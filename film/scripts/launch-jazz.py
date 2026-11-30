"""Original swung jazz-style score. Synthesized instruments; no sampled recordings."""
from pathlib import Path
import subprocess
import wave
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
SR, SECONDS, BPM = 44100, 70, 110
beat = 60 / BPM
rng = np.random.default_rng(71)
mix = np.zeros((SR * SECONDS, 2))

def add(sound, at, gain, pan=0):
    start = round(at * SR)
    stop = min(len(mix), start+len(sound))
    if stop <= start:
        return
    assert start >= 0 and -1 <= pan <= 1
    mix[start:stop] += sound[:stop-start,None]*gain*np.sqrt(np.array([1-pan,1+pan])/2)

def tone(midi, duration, bass=False):
    t = np.arange(round(duration*SR))/SR
    hz = 440*2**((midi-69)/12)
    if bass:
        sound = sum(np.sin(2*np.pi*hz*k*t)*np.exp(-t*(2+k*.8))/k**1.6 for k in range(1,6))
        env = np.minimum(t/.012,1)*np.minimum((duration-t)/.06,1)
    else:
        # Stretched partials and individual decays give a mellow piano-like strike.
        sound = sum(np.sin(2*np.pi*hz*k*np.sqrt(1+.00012*k*k)*t)*np.exp(-t*(1.6+k*.65))/k**1.8 for k in range(1,9))
        env = np.minimum(t/.006,1)*np.minimum((duration-t)/.07,1)
    return sound*env

def brush(duration=.16):
    t=np.arange(round(duration*SR))/SR
    noise=rng.normal(0,1,len(t))
    soft=np.convolve(noise,np.ones(6)/6,mode='same')
    return soft*np.minimum(t/.012,1)*np.exp(-t*22)

def ride():
    t=np.arange(round(.23*SR))/SR
    sound=sum(np.sin(2*np.pi*hz*t) for hz in [3261,4379,5813,7481])/4
    return sound*np.exp(-t*27)*np.minimum(t/.002,1)

# ii–V–I and related extended voicings, with an original sparse lead motif.
roots=[38,43,36,45,41,47,40,45]
voicings=[[60,64,65,69],[59,64,65,69],[59,62,64,67],[55,59,60,64],
          [57,60,64,67],[57,62,65,69],[56,62,65,67],[55,59,60,64]]
motifs=[[74,72,69,67],[71,69,67,64],[67,71,74,72],[76,74,72,71]]
for bar in range(32):
    at=bar*4*beat
    idx=bar%8
    root=roots[idx]
    chord=voicings[idx]
    end=bar>=30
    rhythm=([0,1+2/3,3] if bar%2==0 else [2/3,2,3+2/3]) if not end else [0]
    for k in rhythm:
        for j,n in enumerate(chord):
            sound=tone(n,2.5)
            gain=.105*(.9+rng.random()*.15)
            add(sound,at+k*beat+j*.009,gain,-.28+j*.1)
            add(sound,at+k*beat+.075+j*.009,gain*.12,.55)
    if not end:
        next_root=roots[(idx+1)%8]
        walking=[root,root+7,root+12,next_root-1]
        for k,n in enumerate(walking):
            add(tone(n,.62,True),at+k*beat,.24,-.08)
        for k in [0,1,1+2/3,2,3,3+2/3]:
            add(ride(),at+k*beat,.032 if k%1 else .047,.45)
        for k in [1,3]:
            add(brush(),at+k*beat,.16,-.25)
        for k in [0,2]:
            t=np.arange(round(.18*SR))/SR
            add(np.sin(2*np.pi*(53*t+1.1*(1-np.exp(-t*35))))*np.exp(-t*24),at+k*beat,.09)
        if bar%4==3:
            for k in [3,3+1/3,3+2/3]:
                add(brush(.12),at+k*beat,.07,-.4)
    if 4<=bar<28 and bar%2==0:
        for j,n in enumerate(motifs[(bar//2)%4]):
            pos=[.0,2/3,1.5,2+2/3][j]
            sound=tone(n,1.8)
            add(sound,at+pos*beat,.09,.25)
            add(sound,at+pos*beat+.12,.012,-.3)

# Final major ninth resolves on the closing brand reveal.
for j,n in enumerate([48,55,59,62,64]):
    add(tone(n,4.4),65.45+j*.012,.15)
add(tone(36,3.4,True),65.45,.24)
time=np.arange(len(mix))/SR
mix*=np.minimum(time/.4,1)[:,None]*np.minimum((SECONDS-time)/1.7,1)[:,None]
assert np.isfinite(mix).all() and np.max(np.abs(mix))>.01
mix*=.87/np.max(np.abs(mix))
output=ROOT/'out/questra-launch-jazz.wav'
with wave.open(str(output),'wb') as f:
    f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR)
    f.writeframes((mix*32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg','-y','-v','error','-i',str(output),'-af','loudnorm=I=-16:TP=-1.5:LRA=8','-ar','48000','-b:a','192k',str(ROOT/'public/audio/questra-launch-jazz.mp3')],check=True)
print('70s original jazz-style instrumental: 110 BPM, swung piano, walking bass, brushes.')
