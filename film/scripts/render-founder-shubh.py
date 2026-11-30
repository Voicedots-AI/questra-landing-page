import difflib
import json
from pathlib import Path
import re
import subprocess
import textwrap
import wave
import numpy as np

film = Path(__file__).resolve().parents[1]
out = film / "out"
work = out / "founder-shubh"
voice = work / "narration-original.wav"
transcript_file = work / "transcript.json"
if not transcript_file.exists():
    import torch
    import whisper
    torch.set_num_threads(4)
    print("Aligning the Shubh take", flush=True)
    transcript = whisper.load_model("base", device="cpu").transcribe(
        str(voice), language="en", fp16=False, word_timestamps=True,
        condition_on_previous_text=False, initial_prompt="Questra, Master Wizard, CO/PO, Booms distribution.")
    transcript_file.write_text(json.dumps(transcript, indent=2), encoding="utf-8")
else:
    transcript = json.loads(transcript_file.read_text(encoding="utf-8"))

copy = (work/"script.txt").read_text(encoding="utf-8-sig").strip()
intro, exam, questions, wizard, portals, alerts, promise, closing = copy.split("\n\n")
patterns, verified = exam.split(" Questions are verified", 1)
sections = [intro, patterns, "Questions are verified"+verified, questions, wizard, portals, alerts, promise, closing]
# Source in/out and screen time, in the founder's order.
shots = [(20,39.8,19),(70,84,20),(85,96,12),(60,70,23),(40,59,22),
         (135,154.8,16),(85,109.6,27),(155,169.8,10),(170,180,31)]
assert sum(d for _,_,d in shots)==180

def tokens(s):
    s = s.lower().replace("’","").replace("'","").replace("30","thirty")
    return re.findall(r"[a-z0-9]+",s)

expected, offsets = [], [0]
for section in sections:
    expected.extend(tokens(section))
    offsets.append(len(expected))
heard = [(token, word) for segment in transcript["segments"] for word in segment["words"]
         for token in tokens(word["word"])]
matcher = difflib.SequenceMatcher(None, expected, [t for t,_ in heard], autojunk=False)
assert matcher.ratio() > .89, "Check that the downloaded take matches the founder's script"
anchors = {a+i:b+i for a,b,n in matcher.get_matching_blocks() for i in range(n)}
print(f"Transcript word match: {matcher.ratio():.1%}",flush=True)

def word_at(index):
    closest = min(anchors, key=lambda k: abs(k-index))
    return heard[max(0,min(len(heard)-1,anchors[closest]+index-closest))][1]

def ffmpeg(*args):
    subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-y",*map(str,args)],check=True)

def stamp(s, ass=False):
    scale = 100 if ass else 1000
    ticks=round(s*scale)
    h,m,sec = ticks//(3600*scale),ticks//(60*scale)%60,ticks//scale%60
    return f"{h}:{m:02}:{sec:02}.{ticks%scale:02}" if ass else f"{h:02}:{m:02}:{sec:02},{ticks%scale:03}"

events, captions, audio_inputs = [], [], []
timeline = 0
for i, ((_,_,slot),section) in enumerate(zip(shots,sections)):
    a,b=offsets[i:i+2]
    assert sum(n in anchors for n in range(a,b))/(b-a) >= .70, f"Check section {i+1}"
    first,last = word_at(a)["start"],word_at(b-1)["end"]
    start,end=max(0,first-.12),last+.22
    if a:
        start=max(start,min(first,(word_at(a-1)["end"]+first)/2))
    if b<len(expected):
        end=min(end,max(last,(last+word_at(b)["start"])/2))
    speed=max(.87,(end-start)/(slot-1.2))
    assert 0 < end-start and speed <= 1.23
    start_on_screen=timeline+.55
    clip=work/f"voice-{i+1:02}.wav"
    ffmpeg("-i",voice,"-af",f"atrim=start={start}:end={end},asetpts=PTS-STARTPTS,atempo={speed},adelay={round(start_on_screen*1000)}:all=1","-ar","48000",clip)
    audio_inputs.extend(["-i",clip])
    chunks=[]
    for line in section.splitlines():
        chunks.extend(textwrap.wrap(line,width=115,break_long_words=False,break_on_hyphens=False))
    cursor=a
    for chunk in chunks:
        following=cursor+len(tokens(chunk))
        begin=start_on_screen+max(0,word_at(cursor)["start"]-start)/speed
        finish=start_on_screen+(min(end,word_at(following-1)["end"]+.20)-start)/speed
        if following<b:
            finish=min(finish,start_on_screen+(word_at(following)["start"]-start)/speed)
        assert timeline <= begin < finish <= timeline+slot,(chunk,begin,finish)
        lines=textwrap.wrap(chunk, width=64, break_long_words=False,break_on_hyphens=False)
        caption="\n".join(lines)
        captions.append(f"{len(captions)+1}\n{stamp(begin)} --> {stamp(finish)}\n{caption}")
        style="CTA" if chunk=="REQUEST A 30-MINUTE LIVE DEMO" else "Copy"
        tag=r"{\an5\pos(960,1008)\fad(90,100)}"
        events.append(f"Dialogue: 0,{stamp(begin,True)},{stamp(finish,True)},{style},,0,0,0,,{tag}"+r"\N".join(lines))
        cursor=following
    assert cursor==b
    print(f"Section {i+1}: {timeline:.1f}s, voice {(end-start)/speed:.1f}s",flush=True)
    timeline+=slot

assert " ".join(" ".join(c.splitlines()[2:]) for c in captions).split()==copy.split()
srt=out/"questra-founder-script.en.srt"
srt.write_text("\n\n".join(captions)+"\n",encoding="utf-8")
style_header=(out/"questra-sales-messages.ass").read_text(encoding="utf-8").split("[Events]")[0]
ass=work/"founder.ass"
ass.write_text(style_header+
    "Style: Copy,Segoe UI,42,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,-1,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1\n"
    "Style: CTA,Segoe UI,52,&H00CFEF6F,&H00FFFFFF,&H00000000,&H00000000,-1,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1\n"
    "[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"+
    "\n".join(events)+"\n", encoding="utf-8")

narration=work/"aligned.wav"
mix = np.zeros(180*48000,dtype=np.int32)
for path in audio_inputs[1::2]:
    with wave.open(str(path),"rb") as stream:
        assert (stream.getnchannels(),stream.getsampwidth(),stream.getframerate())==(1,2,48000)
        samples=np.frombuffer(stream.readframes(stream.getnframes()),dtype="<i2")
        assert len(samples)<=len(mix)
        mix[:len(samples)]+=samples
with wave.open(str(narration),"wb") as stream:
    stream.setparams((1,2,48000,0,"NONE","not compressed"))
    stream.writeframes(mix.clip(-32768,32767).astype("<i2").tobytes())
base=out/"questra-corporate-film-motion-1080p.mp4"
parts=[]
for i,(start,end,slot) in enumerate(shots):
    part=work/f"picture-{i+1:02}.mp4"
    if i==len(shots)-1:
        vf=f"tpad=stop_mode=clone:stop_duration={slot-(end-start)+.3},fps=30"
    else:
        vf=f"setpts={slot/(end-start)}*(PTS-STARTPTS),fps=30,tpad=stop_mode=clone:stop_duration=0.25"
    ffmpeg("-ss",start,"-t",end-start,"-i",base,"-an","-vf",vf,"-t",slot,"-c:v","libx264",
           "-preset","ultrafast","-crf","15","-pix_fmt","yuv420p",part)
    parts.append(part)
    print(f"Picture section {i+1} ready",flush=True)
concat=work/"picture-list.txt"
concat.write_text("\n".join(f"file '{p.name}'" for p in parts)+"\n",encoding="utf-8")
final=out/"questra-founder-script-shubh-1080p.mp4"
subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-y","-f","concat","-safe","0",
    "-i",concat.name,"-i",str(narration),"-i",str(film/"public/audio/questra-motion-score.mp3"),"-i",str(srt),
    "-filter_complex","[0:v]scale=1680:945:flags=lanczos,pad=1920:1080:120:0:color=0x0A192C,drawbox=x=120:y=945:w=1680:h=2:color=0x36D9AE:t=fill,ass=founder.ass[v];[1:a]loudnorm=I=-18:TP=-2:LRA=7[n];[2:a]volume=.28[m];[n][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-17:TP=-2:LRA=7[a]",
    "-map","[v]","-map","[a]","-map","3:s:0","-c:v","libx264","-preset","veryfast","-crf","18",
    "-c:a","aac","-b:a","192k","-ar","48000","-c:s","mov_text","-metadata:s:s:0","language=eng","-t","180",
    "-movflags","+faststart",str(final)],cwd=work,check=True)
print(final,flush=True)
