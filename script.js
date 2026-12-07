function el(tag, attrs = {}, ...filhos) {
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
  e.append(...filhos.filter(Boolean));
  return e;
}
const bloco = (titulo, conteudo) => conteudo ? [el('h4', {}, titulo), conteudo] : [];
const link = (url, texto, classe) => url ? el('a', { class: classe, href: url, target: '_blank', rel: 'noopener' }, texto) : null;

document.documentElement.classList.add('js');
const botao = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
function abrirMenu(abrir) { menu.classList.toggle('aberto', abrir); botao.setAttribute('aria-expanded', String(abrir)); }
botao.addEventListener('click', () => abrirMenu(!menu.classList.contains('aberto')));
menu.addEventListener('click', e => { if (e.target.closest('a')) abrirMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') abrirMenu(false); });

document.getElementById('lista-projetos').replaceChildren(...PROJETOS.map(p => el('article', { class: 'card projeto' },
  el('h3', {}, p.nome), el('p', {}, p.descricao),
  ...bloco('Objetivo', p.objetivo && el('p', {}, p.objetivo)),
  ...bloco('Problema que resolve', p.problema && el('p', {}, p.problema)),
  ...bloco('Funcionalidades', p.funcionalidades?.length && el('ul', { class: 'func' }, ...p.funcionalidades.map(f => el('li', {}, f)))),
  ...bloco('Tecnologias', el('ul', { class: 'tags' }, ...p.tecnologias.map(t => el('li', {}, t)))),
  ...bloco('Desafios e aprendizados', p.desafios && el('p', {}, p.desafios)),
  p.imagens?.length ? el('div', { class: 'telas' }, ...p.imagens.map(([src, nome]) => el('figure', {},
    el('img', { src, alt: `Tela ${nome} do ${p.nome}`, width: '585', height: '1170', loading: 'lazy' }), el('figcaption', {}, nome)))) : null,
  p.nota ? el('p', {}, p.nota) : null,
  el('div', { style: 'margin-top:18px' }, ...[link(p.demo, 'Acessar demonstração', 'btn p'), link(p.github, 'Código no GitHub', 'btn')].filter(Boolean))
)));

const repos = document.getElementById('repos');
fetch('https://api.github.com/users/Zennthus/repos?sort=updated&per_page=100')
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(lista => {
    const meus = lista.filter(r => !r.fork && r.name !== 'Zennthus').slice(0, 9);
    if (!meus.length) return;
    repos.replaceChildren(...meus.map(r => el('a', { class: 'card', href: r.html_url, target: '_blank', rel: 'noopener' },
      el('h3', {}, r.name), el('p', {}, r.description || r.language || 'Ver código'))));
  })
  .catch(() => {}); // mantém o link para o GitHub

// Formulário de contato: envia via FormSubmit (AJAX); se o serviço estiver fora do ar, abre o e-mail já preenchido
const form = document.getElementById('form-contato');
const status = document.getElementById('form-status');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const dados = new FormData(form);
  if (dados.get('_honey')) return;
  const btn = form.querySelector('button');
  btn.disabled = true;
  status.textContent = 'Enviando...';
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 10000);
    const r = await fetch('https://formsubmit.co/ajax/nathanssgusso@gmail.com', {
      method: 'POST', headers: { Accept: 'application/json' }, body: dados, signal: ctrl.signal
    });
    clearTimeout(t);
    const j = await r.json();
    if (!r.ok || j.success === 'false' || j.success === false) throw new Error('falha');
    location.href = 'obrigado.html';
  } catch {
    const corpo = `Nome: ${dados.get('nome')}\nE-mail: ${dados.get('email')}\n\n${dados.get('mensagem')}`;
    status.textContent = 'O envio automático está indisponível. Abrindo seu aplicativo de e-mail com a mensagem pronta...';
    location.href = 'mailto:nathanssgusso@gmail.com?subject=' + encodeURIComponent('Contato pelo portfólio') + '&body=' + encodeURIComponent(corpo);
    btn.disabled = false;
  }
});
