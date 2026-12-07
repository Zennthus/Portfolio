from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,Table,Image,HRFlowable
from reportlab.lib.styles import ParagraphStyle as P
from reportlab.lib.colors import HexColor
az=HexColor('#4f46e5');tx=HexColor('#111827')
n=P('n',fontName='Helvetica-Bold',fontSize=22,leading=26,textColor=az)
t=P('t',fontName='Helvetica',fontSize=10,leading=14,textColor=tx)
h=P('h',fontName='Helvetica-Bold',fontSize=12.5,leading=16,textColor=az,spaceBefore=9)
b=P('b',parent=t,leftIndent=10,bulletIndent=0)
s=[Table([[[Paragraph('Nathan Souza Gusso',n),Paragraph('Estudante de Engenharia de Software<br/>Desenvolvimento de software e suporte técnico em TI',t),Spacer(1,6),
 Paragraph('18 anos &nbsp;|&nbsp; Curitiba, PR<br/><a href="mailto:nathanssgusso@gmail.com">nathanssgusso@gmail.com</a><br/><a href="https://github.com/Zennthus">github.com/Zennthus</a><br/><a href="https://zennthus.github.io/Portfolio/">zennthus.github.io/Portfolio</a>',t)],Image('assets/img/foto-cv.jpg',85,85)]],colWidths=[400,95],style=[('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),0)])]
def sec(titulo,pars=(),itens=()):
    s.extend([Paragraph(titulo,h),HRFlowable(width='100%',color=HexColor('#e5e7eb'),spaceAfter=5)])
    s.extend(Paragraph(x,t) for x in pars);s.extend(Paragraph(x,b,bulletText='•') for x in itens)
sec('Objetivo',['Busco uma oportunidade de primeiro emprego ou estágio, onde eu possa aplicar meus conhecimentos, desenvolver habilidades profissionais e contribuir com responsabilidade, comprometimento e organização.'])
sec('Formação acadêmica',itens=['<b>Engenharia de Software</b> (ensino superior), cursando, período noturno','<b>Ensino Médio Técnico em Análise e Desenvolvimento de Sistemas</b>, Colégio Estadual Julio Szymanski. Conclusão: 2025'])
sec('Cursos e qualificações',itens=['Hardware e Robótica, Microcamp, Curitiba/PR (172 horas, 02/2021 a 02/2023)','Pacote Office (Word, Excel, PowerPoint)','Inglês básico'])
sec('Habilidades técnicas',itens=['<b>Desenvolvimento:</b> HTML, CSS, JavaScript, aplicações web instaláveis','<b>Banco de dados:</b> integração com Supabase (autenticação e armazenamento)','<b>Ferramentas:</b> GitHub, Netlify, noções de design gráfico','<b>Hardware:</b> montagem, manutenção, diagnóstico, BIOS/UEFI, compatibilidade','<b>Sistemas:</b> instalação e configuração do Windows, drivers, otimização'])
sec('Competências',['Organização e responsabilidade, facilidade de aprendizado, trabalho em equipe e boa comunicação.'])
sec('Projeto',['<b>Contei-Gastos</b> - <a href="https://contei-gastos.com.br">contei-gastos.com.br</a>','Aplicação web gratuita para organizar gastos, notas e garantias, criada individualmente com HTML, CSS, JavaScript e Supabase.'],['Gastos, entradas, recorrências e contas a vencer','Anexo de comprovantes e controle de garantias'])
sec('Experiência profissional',['Ainda sem experiência profissional, com grande interesse em aprender, crescer e contribuir com resultados.'])
sec('Informações adicionais',itens=['Disponibilidade de horário','Interesse nas áreas administrativa e de tecnologia'])
SimpleDocTemplate('curriculo-nathan-gusso.pdf',pagesize=A4,leftMargin=50,rightMargin=50,topMargin=45,bottomMargin=40,title='Currículo - Nathan Souza Gusso',author='Nathan Souza Gusso').build(s)
