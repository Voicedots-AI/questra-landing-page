import whisper,torch,json,pathlib,time
root=pathlib.Path(__file__).resolve().parents[1]/'out/thoma'
torch.set_num_threads(4)
model=whisper.load_model('base',device='cpu')
for i in range(1,10):
 p=root/f'scene-{i:02}-original.mp3'
 deadline=time.time()+900
 while not p.exists():
  if time.time()>deadline: raise TimeoutError(str(p))
  time.sleep(2)
 time.sleep(2)
 result=model.transcribe(str(p),language='en',fp16=False,word_timestamps=True,condition_on_previous_text=False)
 (root/f'scene-{i:02}-transcript.json').write_text(json.dumps(result,indent=2),encoding='utf-8')
 print(i,result['text'],flush=True)
