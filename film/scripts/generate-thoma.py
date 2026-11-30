import json,pathlib,urllib.request,time
root=pathlib.Path(__file__).resolve().parents[1]
folder=root/'out/thoma'
base='https://ai4bharat-indic-parler-tts.hf.space'
description='Thoma speaks in natural Indian English with a warm, confident, conversational delivery at a moderate pace. Very clear audio in a close recording without background noise.'
scenes=json.loads((folder/'manifest.json').read_text(encoding='utf-8'))
for scene in scenes:
 output=folder/f"scene-{scene['id']:02}-original.mp3"
 if output.exists(): continue
 payload=json.dumps({'data':[scene['text'],description]}).encode()
 request=urllib.request.Request(base+'/gradio_api/call/generate_finetuned',data=payload,headers={'Content-Type':'application/json'})
 with urllib.request.urlopen(request,timeout=30) as response: event=json.load(response)['event_id']
 (folder/f"scene-{scene['id']:02}-request.json").write_text(json.dumps({'event_id':event,'description':description,'text':scene['text']},indent=2),encoding='utf-8')
 with urllib.request.urlopen(base+'/gradio_api/call/generate_finetuned/'+event,timeout=180) as response:
  status=''
  for line in response:
   line=line.decode().strip()
   if line.startswith('event: '): status=line[7:]
   if status=='error' and line.startswith('data: '): raise RuntimeError(line)
   if status=='complete' and line.startswith('data: '):
    result=json.loads(line[6:])[0];break
  else: raise RuntimeError('No completed result')
 path=result['path']
 assert path.startswith('/tmp/gradio/') and path.endswith('/audio')
 with urllib.request.urlopen(base+'/gradio_api/file='+path,timeout=30) as response: output.write_bytes(response.read())
 assert output.stat().st_size>1000
 print(f"Scene {scene['id']} downloaded",flush=True)
