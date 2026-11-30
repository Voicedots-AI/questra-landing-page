import ast
import difflib
import json
import math
from pathlib import Path
import re
import subprocess
import textwrap

film = Path(__file__).resolve().parents[1]
out = film / "out"
work = out / "sales-shubh"
source = work / "narration-original.wav"
transcript_path = work / "transcript.json"
if not transcript_path.exists():
    import torch
    import whisper

    torch.set_num_threads(4)
    print("Transcribing Shubh's narration for alignment", flush=True)
    model = whisper.load_model("base", device="cpu")
    transcript = model.transcribe(
        str(source), language="en", fp16=False, word_timestamps=True,
        condition_on_previous_text=False, initial_prompt="Questra, syllabi, Bloom's taxonomy.",
    )
    transcript_path.write_text(json.dumps(transcript, indent=2), encoding="utf-8")
else:
    transcript = json.loads(transcript_path.read_text(encoding="utf-8"))

script = (work / "script.txt").read_text(encoding="utf-8-sig").splitlines()
render_script = ast.parse((film / "scripts/render-sales-film.py").read_text(encoding="utf-8-sig"))
beats = next(ast.literal_eval(node.value) for node in render_script.body
             if isinstance(node, ast.Assign) and any(
                 isinstance(target, ast.Name) and target.id == "beats" for target in node.targets))
assert len(script) == len(beats) == 18 and beats[-1][1] == 180

def tokens(value):
    return re.findall(r"[a-z0-9]+", value.lower().replace("'", "").replace("’", ""))

expected = []
offsets = []
for line in script:
    offsets.append(len(expected))
    expected.extend(tokens(line))
offsets.append(len(expected))

heard = [(token, word) for segment in transcript["segments"] for word in segment["words"]
         for token in tokens(word["word"])]
matcher = difflib.SequenceMatcher(None, expected, [token for token, _ in heard], autojunk=False)
assert matcher.ratio() >= .90, "The downloaded narration does not match the revised sales script"
anchors = {a+i: b+i for a,b,n in matcher.get_matching_blocks() for i in range(n)}
print(f"Word alignment: {matcher.ratio():.1%}", flush=True)

def word_at(index):
    if index in anchors:
        return heard[anchors[index]][1]
    nearest = min(anchors, key=lambda k: abs(k-index))
    return heard[max(0,min(len(heard)-1,anchors[nearest]+index-nearest))][1]

def ffmpeg(*args):
    subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-y",*map(str,args)], check=True)

def timecode(seconds):
    ms = round(seconds * 1000)
    return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}"

caption_blocks = []
clips = []
for i, (at, until, *_) in enumerate(beats):
    a, b = offsets[i:i+2]
    assert sum(index in anchors for index in range(a,b)) / (b-a) >= .70, f"Check spoken beat {i+1}"
    first, last = word_at(a)["start"], word_at(b-1)["end"]
    start, end = max(0,first-.11), last+.16
    if a:
        start = max(start, min(first,(word_at(a-1)["end"]+first)/2))
    if b < len(expected):
        end = min(end, max(last,(last+word_at(b)["start"])/2))
    speed = max(.95, (end-start)/(until-at-.40))
    assert .5 < end-start and speed <= 1.25, f"Beat {i+1} needs an audio edit"
    duration = (end-start)/speed
    delay = round((at+.16)*1000)
    clip = work/f"beat-{i+1:02}.wav"
    ffmpeg("-i",source,"-af",
           f"atrim=start={start}:end={end},asetpts=PTS-STARTPTS,atempo={speed},"
           f"afade=t=in:d=0.015,afade=t=out:st={duration-.025}:d=0.025,adelay={delay}:all=1",
           "-ar","48000",clip)
    clips.append(clip)
    spoken = script[i].split()
    cursor = a
    for chunk in textwrap.wrap(script[i], width=76, break_long_words=False, break_on_hyphens=False):
        next_cursor = cursor+len(tokens(chunk))
        begin = delay/1000+max(0,word_at(cursor)["start"]-start)/speed
        finish = delay/1000+(min(end,word_at(next_cursor-1)["end"]+.14)-start)/speed
        if next_cursor < b:
            finish = min(finish, delay/1000+(word_at(next_cursor)["start"]-start)/speed)
        assert at <= begin < finish <= until, (i,chunk,begin,finish)
        chunk = chunk.replace("A I", "AI")
        caption_blocks.append(f"{len(caption_blocks)+1}\n{timecode(begin)} --> {timecode(finish)}\n{textwrap.fill(chunk,42)}")
        cursor = next_cursor
    assert cursor == b
    print(f"Beat {i+1:02} at {at:.1f}s, {duration:.2f}s narration, {speed:.2f}×",flush=True)

srt = out/"questra-premium-sales-shubh.en.srt"
srt.write_text("\n\n".join(caption_blocks)+"\n",encoding="utf-8")
args = [item for clip in clips for item in ("-i",clip)]
voice = work/"narration-aligned.wav"
labels = "".join(f"[{index}:a]" for index in range(len(clips)))
ffmpeg(*args,"-filter_complex",f"{labels}amix=inputs={len(clips)}:normalize=0,apad,atrim=duration=180[v]",
       "-map","[v]",voice)
base = out/"questra-premium-sales-film-1080p.mp4"
final = out/"questra-premium-sales-film-shubh-1080p.mp4"
ffmpeg("-i",base,"-i",voice,"-i",film/"public/audio/questra-motion-score.mp3","-i",srt,
       "-filter_complex","[1:a]loudnorm=I=-18:TP=-2:LRA=7[v];[2:a]volume=.28[m];[v][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-17:TP=-2:LRA=7,apad,atrim=duration=180[a]",
       "-map","0:v:0","-map","[a]","-map","3:s:0","-c:v","copy","-c:a","aac","-b:a","192k",
       "-ar","48000","-c:s","mov_text","-metadata:s:s:0","language=eng","-t","180","-movflags","+faststart",final)
print(final,flush=True)
