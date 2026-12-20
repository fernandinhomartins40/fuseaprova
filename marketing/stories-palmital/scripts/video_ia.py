"""Gera vídeo por IA no OpenRouter (/api/v1/videos), espera e baixa."""
import json,sys,time,urllib.request,os
K=open(os.path.expanduser('~/.openrouter/chave.txt')).read().strip()
H={'Authorization':'Bearer '+K,'Content-Type':'application/json'}
def req(url,data=None):
    r=urllib.request.Request(url,data=json.dumps(data).encode() if data else None,headers=H,method='POST' if data else 'GET')
    return urllib.request.urlopen(r,timeout=120)
# uso: python video_ia.py <modelo> <saida.mp4> '<json extra>' '<prompt>'
# modelo aprovado pelo dono em 19/12: alibaba/wan-3.0 (720p, 5 s ~ US$ 0,30). Chave em ~/.openrouter/chave.txt, nunca no repo.
# Nome de cidade: escreva como se fala e diga a sílaba tônica (ex.: Senjés, sen-JÉS).
modelo,saida=sys.argv[1],sys.argv[2]; extra=json.loads(sys.argv[3]) if len(sys.argv)>3 else {}
PROMPT=('Vertical selfie video, a friendly Brazilian man around 30 years old, short dark hair, casual blue polo shirt, '
 'in a bright modern living room, looking straight at the camera and speaking enthusiastically in Brazilian Portuguese: '
 '"Vai fazer o concurso da Prefeitura de Senjés? Olha isso!" (the city name is pronounced \"sen-JÉS\", stress on the last syllable). Plain polo shirt with no logos. Natural lip movement matching the speech, realistic, handheld phone camera.')
PROMPT=sys.argv[4] if len(sys.argv)>4 else PROMPT
ff=extra.pop('first_frame_file',None)
if ff:  # imagem local vira o primeiro quadro (data URL em JPEG para caber no pedido)
    import base64,io
    from PIL import Image
    im=Image.open(ff).convert('RGB'); buf=io.BytesIO(); im.save(buf,'JPEG',quality=88)
    extra['frame_images']=[{'type':'image_url','image_url':{'url':'data:image/jpeg;base64,'+base64.b64encode(buf.getvalue()).decode()},'frame_type':'first_frame'}]
body={'model':modelo,'prompt':PROMPT,'aspect_ratio':'9:16','generate_audio':True}; body.update(extra)
try: j=json.load(req('https://openrouter.ai/api/v1/videos',body))
except urllib.error.HTTPError as e: print('ERRO',e.code,e.read().decode()[:800]); sys.exit(1)
print('job',j.get('id'),j.get('status'),flush=True)
url=j['polling_url']
while True:
    time.sleep(15); p=json.load(req(url))
    print(p['status'],p.get('progress',''),flush=True)
    if p['status'] in('completed','failed','cancelled','expired'): break
if p['status']!='completed': print('FALHOU',p.get('error')); sys.exit(1)
d=req(p['unsigned_urls'][0]).read(); open(saida,'wb').write(d)
print('CUSTO US$',p.get('usage',{}).get('cost'),'bytes',len(d))
