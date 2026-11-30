import difflib
import json
from pathlib import Path
import re
import subprocess
import textwrap

film = Path(__file__).resolve().parents[1]
out = film / 'out'
work = out / 'shubh'
scenes = json.loads((out / 'ravi/manifest.json').read_text(encoding='utf-8-sig'))
transcript = json.loads((work / 'transcript.json').read_text(encoding='utf-8'))
words = [word for segment in transcript['segments'] for word in segment['words']]

def tokens(text):
    return re.findall(r"[a-z0-9]+", text.lower().replace("'", "").replace("’", ""))

expected = []
cue_offsets = []
for scene in scenes:
    offsets = []
    for cue in scene['cues']:
        offsets.append(len(expected))
        expected.extend(tokens(cue['text']))
    cue_offsets.append(offsets)

heard = [(token, word) for word in words for token in tokens(word['word'])]
matcher = difflib.SequenceMatcher(None, expected, [token for token, _ in heard], autojunk=False)
assert matcher.ratio() > .88, 'Narration differs from the approved script'
anchors = {a+i: b+i for a,b,n in matcher.get_matching_blocks() for i in range(n)}
def word_at(index):
    if index in anchors:
        return heard[anchors[index]][1]
    nearest = min(anchors, key=lambda n: abs(n-index))
    return heard[max(0, min(len(heard)-1, anchors[nearest]+index-nearest))][1]

def ffmpeg(*args):
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y',*map(str,args)],check=True)

def timestamp(seconds):
    ms = round(seconds * 1000)
    return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'

caption_blocks = []
scene_files = []
offset = 0
for i, (scene, offsets) in enumerate(zip(scenes, cue_offsets)):
    end_token = cue_offsets[i+1][0] if i+1 < len(scenes) else len(expected)
    first = word_at(offsets[0])['start']
    last = word_at(end_token-1)['end']
    start = max(0, first - .10)
    end = last + .16
    if i+1 < len(scenes):
        end = min(end, max(last, word_at(end_token)['start'] - .04))
    delay = scene['cues'][0]['at']
    # Preserve the voice's energy while leaving room for each scene transition.
    speed = max(.88, (end-start)/(scene['duration']-delay-.40))
    assert speed < 1.35 and end > start
    scene_file = work / f"scene-{scene['id']:02}.wav"
    ffmpeg('-i',work/'narration-original.wav','-af',
           f'atrim=start={start}:end={end},asetpts=PTS-STARTPTS,atempo={speed},adelay={round(delay*1000)}:all=1,apad,atrim=duration={scene["duration"]}',
           '-ar','48000',scene_file)
    scene_files.append(scene_file)
    for j, cue in enumerate(scene['cues']):
        cue_start = word_at(offsets[j])['start']
        next_token = offsets[j+1] if j+1 < len(offsets) else end_token
        cue_end = word_at(next_token-1)['end']+.22
        if j+1 < len(offsets):
            cue_end = min(cue_end,word_at(next_token)['start'])
        begin = offset+delay+max(0,cue_start-start)/speed
        finish = min(offset+scene['duration'],offset+delay+(cue_end-start)/speed)
        assert finish > begin, cue['text']
        caption_blocks.append(f"{len(caption_blocks)+1}\n{timestamp(begin)} --> {timestamp(finish)}\n{textwrap.fill(cue['text'], 47)}")
    print(f'Scene {i+1} source {start:.2f}–{end:.2f}s, speed {speed:.3f}', flush=True)
    offset += scene['duration']

assert offset == 180 and len(caption_blocks) == 47
srt = out/'questra-corporate-film-shubh.en.srt'
srt.write_text('\n\n'.join(caption_blocks)+'\n',encoding='utf-8')
concat = work/'concat.txt'
concat.write_text('\n'.join(f"file '{path.name}'" for path in scene_files),encoding='utf-8')
narration = work/'narration-aligned.wav'
ffmpeg('-f','concat','-safe','0','-i',concat,'-c:a','pcm_s16le',narration)
mix = work/'mix.wav'
ffmpeg('-i',narration,'-i',film/'public/audio/questra-motion-score.mp3','-filter_complex',
       '[0:a]loudnorm=I=-18:TP=-2:LRA=7[v];[1:a]volume=0.28[m];[v][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-17:TP=-2:LRA=7,apad,atrim=duration=180[a]',
       '-map','[a]','-ar','48000',mix)
ffmpeg('-i',out/'questra-corporate-film-motion-1080p.mp4','-i',mix,'-i',srt,
       '-map','0:v:0','-map','1:a:0','-map','2:s:0','-c:v','copy','-c:a','aac','-b:a','192k',
       '-c:s','mov_text','-metadata:s:s:0','language=eng','-t','180','-movflags','+faststart',
       out/'questra-corporate-film-shubh-1080p.mp4')
