import sys,json,subprocess,pathlib
sys.stdout.reconfigure(encoding='utf-8'); sys.path.insert(0,'C:/FuseDev/fuseaprova/tmp')
from zap import call,k
from PIL import Image
R=pathlib.Path('C:/FuseDev/fuseaprova/tmp/fcig'); OUT=pathlib.Path('C:/FuseDev/fuseaprova/marketing/stories-palmital/out'); E=pathlib.Path('C:/Users/fusea/Downloads/Redes das startups/Fuse Concursos/Posts 30-12 a 04-01'); E.mkdir(parents=True,exist_ok=True)
S='\n\n🔔 Siga o @fuseconcursos para ver o próximo a tempo.'
C='\n📄 Confira os requisitos no edital oficial antes de se inscrever.'
B='\n🔗 Cargos e datas no link da bio.'
P=[ # (quando, arquivo, legenda)
('2026-12-30 09:00','1-apresentacao','Saiu concurso? Você fica sabendo aqui. 📢\n\nTodo dia: vagas, salário e prazo de inscrição, sem enrolação.\n\n👇 Comente a sua cidade ou o seu estado. É daí que saem os próximos posts.\n\nEste é um perfil de notícias da equipe do @fuseaprova, sem vínculo com órgãos públicos ou bancas.\n\n🔔 Siga para não perder prazo.\n\n#concursopublico #concursos #concurseiros #editalaberto'),
('2026-12-30 12:00','2-bacen','Banco Central com vaga de nível médio e salário de R$ 8.300. 👀\n\n💼 50 vagas de Técnico, mais cadastro de reserva\n🎓 Nível médio completo\n💰 R$ 8.300 por mês, 40 horas semanais\n🧾 Taxa de R$ 70\n🗓️ Inscrição de 4/1, às 16h, até 4/2, às 18h\n📝 Prova prevista para 11/4\n🏛️ Banca: FGV\n\nQuem pede isenção da taxa tem só de 4 a 6 de janeiro.\n\n📲 Mande para quem tem nível médio e está procurando concurso.\n🔗 Edital: conhecimento.fgv.br/concursos/bcb26'+S+'\n\n#bancocentral #concursobacen #nivelmedio #concursopublico #concursos2027'),
('2026-12-30 19:00','m1-prefeituras','3.764 vagas em 5 prefeituras, todas com inscrição aberta agora. 📌\n\n1.380 em Jandira-SP, até 4/1\n1.005 em Campina Grande-PB, até 20/1\n532 em Sena Madureira-AC, até 13/1\n454 em Santa Luzia-MG, até 15/1\n393 em Barra do Garças-MT, até 7/1\n\n💾 Salve a lista e mande para quem mora perto.'+B+C+S+'\n\n#concursopublico #concursoprefeitura #concursosabertos #concurseiros'),
('2026-12-31 11:00','3-angra','200 vagas para guarda municipal em Angra dos Reis-RJ, e o prazo está acabando. ⏰\n\n💰 R$ 3.872,27 por mês, 35 horas semanais\n🎓 Nível médio, CNH AB, a partir de 18 anos e altura mínima (1,60 m homens, 1,55 m mulheres)\n🧾 Taxa de R$ 133\n🗓️ Inscrição até 5/1\n📝 Prova em 31/1\n🏛️ Banca: IDIB\n\n👇 Marque quem sempre quis ser guarda.'+B+C+S+'\n\n#guardamunicipal #angradosreis #concursorj #concursopublico #gcm'),
('2027-01-01 10:00','4-2027','Feliz ano novo! 💙\n\nMarque aqui quem vai passar em 2027. Pode marcar você também.\n\nE conta pra gente: qual concurso é o seu este ano?\n\n#concurseiros #concursos2027 #anonovo #concursopublico #aprovacao'),
('2027-01-01 19:00','m2-guardas','Três concursos de guarda municipal, 390 vagas, nível médio. 👮\n\n📍 Angra dos Reis-RJ: 200 vagas, R$ 3.872, inscrição até 5/1\n📍 Campinas-SP: 100 vagas, R$ 3.796 + R$ 2.150 de vale-alimentação, até 8/1\n📍 Balneário Camboriú-SC: 90 vagas, R$ 3.768, inscrição de 5/1 a 3/2\n\n👇 Qual dos três você faria?\n\n⚠️ Os três pedem CNH e altura mínima. Campinas e Balneário Camboriú também têm idade máxima. Confira cada edital.'+B+S+'\n\n#guardamunicipal #gcm #concursopublico #campinas #balneariocamboriu #angradosreis'),
('2027-01-02 12:00','5-jandira','1.380 vagas em Jandira-SP, e a inscrição fecha na segunda, 4/1. ⏰\n\nTem vaga do fundamental ao superior:\n👩‍🏫 200 de monitor de educação básica, nível médio, R$ 1.621\n🗂️ 125 de auxiliar administrativo, nível médio, R$ 1.793,60\n🍽️ 42 de merendeira, fundamental incompleto, R$ 1.621 + insalubridade\n📚 175 de professor PEB I, superior, R$ 3.847,93\n\n🏛️ Banca: Vunesp\n📲 Mande para quem mora na Grande São Paulo.'+B+C+S+'\n\n#jandira #concursosp #vunesp #concursopublico #concursoprefeitura'),
('2027-01-02 19:00','6-receita','Receita Federal com 146 vagas e salário de até R$ 22.921. 💼\n\n👉 116 para Analista-Tributário: R$ 12.735,99, taxa de R$ 130\n👉 30 para Auditor-Fiscal: R$ 22.921,71, taxa de R$ 230\n\n🎓 Nível superior\n🗓️ Inscrição até 4/2, às 16h\n🏛️ Banca: FGV\n\n👇 Analista ou auditor: qual você escolheria?\n🔗 Edital: conhecimento.fgv.br/concursos/rfb26'+S+'\n\n#receitafederal #concursoreceitafederal #auditorfiscal #concursopublico #concursos2027'),
('2027-01-03 12:00','7-campinas','Guarda municipal em Campinas-SP: R$ 3.796,61 + R$ 2.150,12 de auxílio-alimentação. 👮\n\n💼 100 vagas, mais cadastro de reserva\n🎓 Nível médio, CNH B, de 18 a 35 anos e altura mínima (1,60 m homens, 1,55 m mulheres)\n🧾 Taxa de R$ 67,90\n🗓️ Inscrição até 8/1\n📝 Prova em 21/3\n🏛️ Banca: Vunesp\n\n👇 Marque quem deveria fazer essa prova.'+B+C+S+'\n\n#campinas #guardamunicipal #gcm #concursosp #vunesp #concursopublico'),
('2027-01-03 19:00','8-campina-grande','1.005 vagas em Campina Grande-PB, com inscrição até 20/1. 📌\n\n🗂️ 80 de agente administrativo: nível médio, R$ 1.621, 30 horas\n📚 200 de professor de séries iniciais: R$ 4.272,07\n🧒 200 de professor de educação infantil: R$ 5.130,63\n🩺 50 de técnico de enfermagem: R$ 2.267,05\n\n🏛️ Banca: Idecan\nAs inscrições foram reabertas em 22/12.\n\n📲 Mande para quem é da Paraíba.'+B+C+S+'\n\n#campinagrande #concursopb #paraiba #idecan #concursopublico'),
('2027-01-04 12:00','m3-banco-central','Abre hoje, às 16h: Banco Central, nível médio, R$ 8.300. 🚨\n\n💼 50 vagas de Técnico, mais cadastro de reserva\n🧾 Taxa de R$ 70\n🗓️ Inscrição até 4/2, às 18h\n📝 Prova prevista para 11/4\n\n⚠️ O pedido de isenção da taxa vai só até 6/1.\n\n📲 Mande agora para quem tem nível médio.\n🔗 Inscrição: conhecimento.fgv.br/concursos/bcb26'+S+'\n\n#bancocentral #concursobacen #nivelmedio #fgv #concursopublico'),
('2027-01-04 19:00','9-anpd','R$ 17.726 por mês numa agência federal nova. 🔐\n\nÉ a ANPD, a agência de proteção de dados.\n\n💼 50 vagas, mais cadastro de reserva\n🎓 Nível superior, com opção para qualquer área de formação\n🧾 Taxa de R$ 160\n🗓️ Inscrição até 25/1, às 18h\n🏛️ Banca: Cebraspe\n\n📲 Mande para quem é formado e não sabe por onde começar.\n🔗 Edital: cebraspe.org.br/concursos/anpd_26'+S+'\n\n#anpd #cebraspe #concursofederal #nivelsuperior #concursopublico'),
]
def sobe(f):
    r=subprocess.run(['curl','-sS','-f','-H','@-','-F',f'files=@{f.name}','https://painel.fuseagencia.com.br/campanhas/api/media'],cwd=f.parent,input='Authorization: Bearer '+k,capture_output=True,text=True,encoding='utf-8')
    if r.returncode: sys.exit('upload '+f.name+' '+r.stderr)
    return '#'+str(json.loads(r.stdout)['media'][0]['id'])
ids=json.loads((R/'ids.json').read_text()) if (R/'ids.json').exists() else {}
env=[]
for q,a,t in P:
    if a[0]=='m': f=OUT/f'fuseconcursos-{a}.mp4'
    else:
        f=E/f'fuseconcursos-{a}.jpg'
        i=Image.open(R/'art'/a/'arte.png').convert('RGB'); w,h=i.size; n=min(w,round(h*.8)); m=min(h,round(w/.8)); i.crop(((w-n)//2,(h-m)//2,(w-n)//2+n,(h-m)//2+m)).resize((1080,1350),Image.LANCZOS).save(f,quality=94)
    if a not in ids and '--subir' in sys.argv: ids[a]=sobe(f); (R/'ids.json').write_text(json.dumps(ids))
    if a not in ids: continue
    env.append({'quando':q,'rede':'instagram','conta':'@fuseconcursos','texto':t,'midias':[ids[a]]})
    env.append({'quando':q,'rede':'facebook','conta':'Fuse Concursos','texto':t,'midias':[ids[a]]})
    if a[0]=='m': env.append({'quando':q[:-2]+'10','rede':'instagram','conta':'@fuseconcursos','formato':'story','midias':[ids[a]]})
print(len(P),max(len(t) for _,_,t in P),len(env))
if '--subir' in sys.argv: print(call('mover_midias',{'midias':list(ids.values()),'pasta':'Fuse Concursos - Posts'})[:200])
if env: print(call('agendar_lote',{'lote':'Fuse Concursos - lançamento (30/12 a 04/01)','envios':env,'simular':'--valer' not in sys.argv})[:3000])
