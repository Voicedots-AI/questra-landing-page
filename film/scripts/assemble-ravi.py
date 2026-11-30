import json,pathlib,subprocess
root=pathlib.Path(__file__).resolve().parents[1]
folder=root/'out/ravi'
scenes=json.loads((folder/'manifest.json').read_text(encoding='utf-8-sig'))
cues=json.loads((folder/'timing.json').read_text(encoding='utf-8-sig'))
assert len(cues)==47 and sum(s['duration'] for s in scenes)==180
run=lambda args:subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y',*map(str,args)],check=True)
for scene in scenes:
 items=[c for c in cues if c['scene']==scene['id']]
 args=[];filters=[]
 for i,c in enumerate(items):
  assert c['duration']>0 and c['at']+c['duration']<scene['duration']
  if i+1<len(items):assert c['at']+c['duration']<=items[i+1]['at']
  args+=['-i',folder/c['file']]
  filters.append(f"[{i}:a]adelay={round(c['at']*1000)}:all=1[a{i}]")
 labels=''.join(f'[a{i}]' for i in range(len(items)))
 filters.append(f"{labels}amix=inputs={len(items)}:normalize=0,apad,atrim=duration={scene['duration']},loudnorm=I=-18:TP=-2:LRA=7[out]")
 output=root/'public/audio'/f"scene-{scene['id']:02}-ravi.mp3"
 run([*args,'-filter_complex',';'.join(filters),'-map','[out]','-ar','48000','-b:a','192k',output])
 print('Prepared',output.name,flush=True)
concat=folder/'concat.txt'
concat.write_text('\n'.join("file '"+(root/'public/audio'/f"scene-{s['id']:02}-ravi.mp3").as_posix()+"'" for s in scenes),encoding='utf-8')
voice=folder/'narration.wav'
run(['-f','concat','-safe','0','-i',concat,'-ar','48000',voice])
mix=folder/'final-mix.wav'
run(['-i',voice,'-i',root/'public/audio/questra-motion-score.mp3','-filter_complex','[1:a]volume=0.28[m];[0:a][m]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-17:TP=-2:LRA=7,apad,atrim=duration=180[a]','-map','[a]','-ar','48000',mix])
output=root/'out/questra-corporate-film-indian-voice-1080p.mp4'
run(['-i',root/'out/questra-corporate-film-motion-1080p.mp4','-i',mix,'-map','0:v:0','-map','1:a:0','-map','0:s?','-c:v','copy','-c:a','aac','-b:a','192k','-c:s','copy','-t','180','-movflags','+faststart',output])
print('Exported',output,flush=True)
