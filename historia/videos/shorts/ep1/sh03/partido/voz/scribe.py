import json, subprocess, sys, os, re
for f in sorted(os.listdir('.')):
  if not re.match(r'N\d_t\d\.mp3$',f): continue
  j=f.replace('.mp3','.scribe.json')
  if not os.path.exists(j):
    r=subprocess.run(['curl','-s','-X','POST','https://api.elevenlabs.io/v1/speech-to-text','-H','xi-api-key: dummy','-F','model_id=scribe_v1','-F','language_code=spa','-F','timestamps_granularity=word','-F','tag_audio_events=true','-F',f'file=@{f}'],capture_output=True,text=True)
    open(j,'w').write(r.stdout)
  d=json.load(open(j))
  ws=[w for w in d['words'] if w['type']=='word']
  ev=[w['text'] for w in d['words'] if w['type']=='audio_event']
  gaps=[(ws[i]['text'],round(ws[i+1]['start']-ws[i]['end'],2)) for i in range(len(ws)-1) if ws[i+1]['start']-ws[i]['end']>0.15]
  print(f, 'habla %.2f-%.2f'%(ws[0]['start'],ws[-1]['end']), 'ev',ev)
  print('  ',d['text'])
  print('   pausas',gaps)
